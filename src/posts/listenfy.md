---
title: 'Listenfy'
description: A Discord bot that I made to track listening stats on Spotify.
date: '2026-02-26'
categories:
  - career
published: true
---

## Backstory

I was added to a Discord server sometime earlier this year by a couple of friends who are also software engineers. On Jan 22 2026, I saw this conversation in the #musics channel:
![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772097462/someone_should_make_a_bot_hxao4m.webp "Ferb, I know what we're gonna do today!")

I thought, _"Why the hell not? I should make a Discord bot for this."_ The core functionality was simple:

- Allow users to connect their Spotify accounts using OAuth.
- Poll Spotify's ['Get Recently Played'](https://developer.spotify.com/documentation/web-api/reference/get-recently-played) endpoint to get their recently played songs and store them.
- Process the stored data to present a nice summary of what they've been listening to.
- Send a weekly summary showing the top tracks and artists for the server.

I did some planning and spec'd out the application. I decided to use C# (my favorite language), .NET 10, and [NetCord](https://netcord.dev/), a modern library for working with the Discord API. I got to work, created a Discord app, and implemented shells for the basic commands just to test and get familiar with the library:

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772098294/ping-pong_k8rsgr.webp 'Ping! Pong!')

Next, I had to implement `/connect` and `/disconnect`, the authentication commands. Here, I hit my first roadblock:

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772098139/no-spotify-apps_jxmcao.webp 'I was unable to create a Spotify application')

Spotify had blocked users from creating new [applications](https://www.reddit.com/r/truespotify/comments/1q4sbi3/new_developer_apps_silently_disabled_integrations/) a few weeks before I started building this. It seemed the project was dead on arrival. But, thankfully, one of the server members (DR DOOM!) had an unused application lying in wait. He shared the keys, and I got back in my chair.

I ran into a few more issues along the way.

## The Issues

### The 'Get Recently Played' endpoint

This endpoint accepts three query parameters, but we only care about two: `before` and `after` . Both are a unix timestamp in milliseconds. `before` returns all items before, but not including that timestamp. `after` returns all items after.

The response includes an array of items (named `items`), where each object within contains `played_at`: the exact date and time the track was played.

I assumed you could use this to recursively fetch a user's listening history — like fetching all the tracks they had listened to during a week. By taking the earliest song in the items array, converting its timestamp to milliseconds, and passing it as `before`, I expected to get the next 50 songs played *before* that track.

Instead, I received an empty array. It turns out, Spotify **only shows the last 50 songs a user listened to**. If you need more historical data than that? Well, sorry man.

### Integer Cast & Overflow

Speaking of polling the 'Get Recently Played' endpoint, my background job had a bug where it would consistently fetch the same 50 songs regardless of whether we had already stored them or not.

Here was the code used to call Spotify:

```cs
// metadata to track when last we called, so we use that as the timestamp on the next run
var metadata = user.SpotifyFetchMetadata;
if (metadata is null)
{
    metadata = new SpotifyFetchMetadata
    {
        SpotifyUserId = user.Id,
        LastFetchedAt = timeProvider.GetUtcNow().UtcDateTime,
        TracksFetchedInLastRun = 0,
    };

    dbContext.SpotifyFetchMetadata.Add(metadata);
    await dbContext.SaveChangesAsync();
    logger.LogInformation("Created new SpotifyFetchMetadata for user {SpotifyUserId}", user.SpotifyUserId);
}

// Calculate the 'after' timestamp (in Unix milliseconds) using LastFetchedAt
var afterTimestampMilliseconds = new DateTimeOffset(metadata.LastFetchedAt).ToUnixTimeMilliseconds();

// Spotify's API documentation says it accepts epoch time in milliseconds as an integer
// HERE IS THE BUG !!!
int? afterParam = (int)afterTimestampMilliseconds;

logger.LogDebug("Fetching tracks for user {SpotifyUserId} after timestamp {After}", user.SpotifyUserId, afterParam);

var result = await spotifyService.GetRecentlyPlayedTracks(user, afterParam);
if (result.IsFailure)
{
    logger.LogError(
        "Failed to fetch recently played tracks for user {SpotifyUserId}. Error: {Error}",
        user.SpotifyUserId,
        result.Error.Description
    );
    return;
}
```

The documentation for the endpoint mentioned `after` and `before` are integers:

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772109191/get-recently-played_vf7chv.webp "A snippet from the endpoint's documentation")

Thus, after converting the [DateTime](https://learn.microsoft.com/en-us/dotnet/api/system.datetime?view=net-10.0) to milliseconds (which is stored as a 64-bit `long` in C#), I attempted to cast the value to a 32-bit `int`. This cast was shaving off the upper bits, resulting in a wildly incorrect date. For example, it would turn _1770642736974_ (Monday, 9 February 2026) into _1116211022_ (Monday, 16 May 2005).

Because I was passing a date from 2005 as the `after` parameter, Spotify would just resend the most recent songs we'd already stored.

To fix this, I simply removed the cast and passed the `long` directly:

```cs
var afterTimestampMilliseconds = new DateTimeOffset(metadata.LastFetchedAt).ToUnixTimeMilliseconds();
logger.LogDebug("Fetching tracks for user {SpotifyUserId} after timestamp {After}", user.SpotifyUserId, afterTimestampMilliseconds);

var result = await spotifyService.GetRecentlyPlayedTracks(user, afterTimestampMilliseconds);
```

### The Authentication Pivot

Initially, the application used Spotify's standard [authorization code flow](https://developer.spotify.com/documentation/web-api/tutorials/code-flow). The application generated an auth URL, and the user simply had to click "Agree". 

Then, Spotify released a devastating update to their developer portal. 

Spotify limited developer applications to **five users**. FIVE. To get an extended quota, you had to be a registered organization with a minimum of 250k monthly active users. You can read more on the updates [here](https://developer.spotify.com/blog/2026-02-06-update-on-developer-access-and-platform-security).

Since my primary audience was a group of developers in a Discord server, I decided to pivot. Using the [Authorization Code + PKCE flow](https://developer.spotify.com/documentation/web-api/tutorials/code-pkce-flow), users could create *their own* Spotify Developer applications and authorize using their own Client IDs.

I built a simple frontend (using Svelte!) to make the onboarding process as painless as possible:

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772107946/connect-pkce_l0u7gl.webp 'Bring your own keys, man')

Now, users call the `/connect` command, receive a link to the web app, and follow a quick guide to complete authentication with their own credentials. While it adds a bit of friction, it allows anyone savvy enough to clone the application to bypass Spotify's draconian API limits entirely.

### Artist Name Tracking

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772108256/comma-separated-artists_lzxioy.webp "Hmm, something's not right")

Ignore my music taste for a sec and take a look at the 'Top Artists' section. We've got:

1. Tyler
2. The Creator

If you're familiar with the artist known as "Tyler, The Creator", you should be able to guess the issue here. When you call the 'Get Recently Played' endpoint, each track contains an array of artists. Each artist has a name. In the polling job, we'd concatenate the names of all artists into a single string - separated by commas.

```cs
var listeningHistories = items.Select(item => new ListeningHistory
{
    // ...
    ArtistName = string.Join(", ", item.Track.Artists.Select(a => a.Name)),
    // ...
});
```

Then, when a user calls `/personalstats`, the application would parse the data and calculate which artists featured the most for the 'Top Artists' section.

```cs
// Compute top artists - split comma-separated artists and count unique plays
var topArtists = listeningHistory
    .SelectMany(lh => lh.ArtistName.Split(", ").Select(artist => artist.Trim()))
    .GroupBy(artist => artist)
    // ...
```

The problem was the `.Split(", ")` call, which assumed artists were always separated by a comma—a fatal flaw when dealing with "Tyler, The Creator". The solution was to properly store artists as an array of JSON objects in PostgreSQL, mirroring Spotify's structure.

```cs
var listeningHistories = items.Select(item => new ListeningHistory
{
    // ...
    Artists = item.Track.Artists.Select(a => new Artist { Id = a.Id, Name = a.Name }).ToList(),
    // ...
}).ToList();
```

Which makes querying for top artists much cleaner (and accurate):

```cs
var topArtists = listeningHistory
    .SelectMany(lh => lh.Artists)
    .GroupBy(artist => new { artist.Id, artist.Name })
    .Select(g => new TopArtist
    {
        Id = g.Key.Id,
        Name = g.Key.Name,
        PlayCount = g.Count(),
    })
    // ...
```

## Now

![](https://res.cloudinary.com/dit0zbles/image/upload/t_to_webp/v1772097484/bot_at_work_u8hpdl.webp 'Bot at work.')

The bot has been running for almost two weeks now. It does its job, sends the weekly stats and doesn't miss a beat. It was a fun project, and I learned a lot about Discord bots and the quirks of the Spotify API.

If you want to self-host Listenfy for your own Discord server, the code is fully open-source. You can also add the bot from my [website](https://listenfy.henryihenacho.com).

**Check out the repos here:** 

- [Listenfy](https://github.com/henrychris/listenfy)
- [Listenfy Web](https://github.com/henrychris/listenfy-web)

On to the next project.