---
title: Eight months of building a professional development app
type: post
description: Path started in May as a set of templates for two applications I never submitted. This post follows it from those templates to the app it is now, with pictures from each stage, and describes what changed along the way. It also covers how much more is involved in making something that other people can rely on, and announces a month of daily posts on LinkedIn, each showing one part of Path.
meta-description: What eight months of building a professional development app with Claude has looked like, with pictures of Path at each stage.
keyphrase: building a professional development app
author: "[[Michael Rowe]]"
date: 2026-12-31
updated: 2026-12-31
tags:
  - professional-development
  - ai-integration
  - agent
  - user-interface
category:
  - Technology
  - Professional development
related:
  - "[[Posts/2026-06-08-building-cpd-app]]"
  - "[[Posts/2026-07-18-introducing-path-cpd-portfolio-app]]"
draft: false
reviewed:
  - blog_writer
  - writing_style
  - SEO_optimiser
  - copy_editor
subtype: ""
enableToc: true
linkedin:
---

> [!info] Making a prototype is the easy part of making an app
> The first version of *Path*, in May, took me two weekends. Eight months after I started, it's an app that other people use, and most of the effort since that first version has gone into making it fit together and making it reliable enough for people to depend on.

I've spent the last eight months building a professional development app called *[[Projects/path|Path]]*, and it began with two applications that I was working towards in May 2026. One was for promotion, and the other was to become a [Principal Fellow of Advance HE](https://www.advance-he.ac.uk/fellowship/principal-fellowship). Both ask you to make a case for yourself across years of work, and I wanted some structure to help me do that, so I made a set of templates.

Neither application happened. The promotion round never opened, and I ran out of time for the fellowship because I was spending all of it on the templates, which had started to become *Path*. I'm not a developer, and I've built it with Claude, Anthropic's AI.

## May: templates for my own work

The first version ran on my own computer, inside a note-taking tool called [SilverBullet](https://silverbullet.md). There were templates for logging continuing professional development (CPD), for reflecting, for recording credentials, and for writing claims, which are short arguments that you meet a particular criterion. I called each application a path, because it was something I was working towards. I described that version in [[Posts/2026-06-08-building-cpd-app|a post in June]].

One of the templates was for a claim about the future. It asked what I intended to do over the next three to five years, why those plans were credible, and how I'd know whether they'd worked. I still think of this as the beginning of the idea behind *Path*. I wanted help with deciding where to go next, and the record of what I'd already done was there to support that.

![[path-history-may-menu.png|The May version of Path with its Capture menu open, offering a CPD activity, a reflection, a claim, a future-claim described as forward-looking aspirations, and evidence|580]]

## June to August: adding things

The May version was difficult to install, and nobody else was likely to use it. On 14 June, a Sunday, I started again on the web. The first commit[^commit] was at quarter past five in the afternoon, and by quarter past ten that evening you could sign in, log your CPD, write reflections, attach evidence, and export the whole thing to Word.

![[path-history-june-14.png|Path's first home page on the web, with a five-item menu, one path with a progress bar, a to-do list, and a list of recent work|580]]

*Home as it was on 14 June. I ran the original code again in December, with invented entries, to take this picture and the next one.*

Two weeks later the menu had grown from five items to twelve. I'd added a career page, credentials, case studies, statements, a professional network, an inbox for quick notes, and a set of pages for organisations.

![[path-history-june-30.png|The home page on 30 June, with a twelve-item menu, a daily quote, active paths, a to-do list, and recent activity|580]]

July and August went the same way. I [[Posts/2026-07-18-introducing-path-cpd-portfolio-app|introduced Path here in July]], and over the summer it got its own framework for health professions educators, a way to ask someone to observe your practice, a CV import, a checklist for new people, and a bin for things you'd deleted. I was adding features almost as they occurred to me, without giving much thought to how they fitted together.

![[path-history-august-15.png|The home page on 15 August, led by a getting-started checklist with six of seven steps ticked|580]]

## September: whose is it?

In the first week of September I stopped, because I needed a clear answer about the intellectual property in *Path* before I took it any further. It took about a month to get one.

## October: all in

I started again on 7 October, knowing that *Path* was mine, and from then on I was all in. There had been about 750 commits from June to September. There were 577 in October, 1,424 in November, and 2,881 in December, up to the morning of the 31st. The number of commits says nothing about whether the work was any good, but it does show how the pace changed.

![[path-history-commits.png|A calendar heatmap of commits to Path each day. October has 577, on 21 days. November has 1,424 and December 2,881, with commits every day. The darkest days are all in December.|580]]

Some of that increase came from better tools. Claude Opus 5.5 was released while I was away from the project, and the difference in the quality of the code was obvious when I came back.

I was also learning how to work with [[Notes/Claude Code|Claude Code]], the version of Claude that writes and runs software. My first job in October was a review of everything we'd already built, followed by several days of fixing what it found. After that I started running separate pieces of work side by side, each in its own copy of the code.

I wrote down the rules I wanted Claude to follow, and I've revised them about 90 times since June. Over time I also became clearer about my own part, which is to decide what *Path* should do and check that it does it, while Claude makes the technical decisions.

I was still adding features too, and by the end of October a mentor and mentee could keep a shared record of their sessions, you could arrange your record in the shape of a CPD profile for the Health and Care Professions Council, and you could connect the AI you already use and let it read your portfolio.

![[path-history-october-23.png|The home page on 23 October, with the checklist, active goals, a to-do list, recent activity, and drafts in separate panels, and Mentoring added to the menu|580]]

## November and December: how does it all fit together?

In November I added a way to collect [[Posts/2026-12-12-closing-feedback-loop-professional-practice|anonymous feedback from the people in a room]], and a way to build a path from a job description. But more and more of my time was going into trying to understand how all of these features related to each other.

![[path-history-november-11.png|A path's page on 11 November, with a progress bar across six criteria and three suggestions for where to start|580]]

It began with how you add something. Until then you'd usually had to decide what it was and then fill in a form. Now you could open a blank note, write, and decide later whether it was an activity, a reflection, or just a note. You could also link one to another, so that a reflection stayed connected to whatever had prompted it.

On 6 December I took that further, and everything you put into *Path* became a record: a note, an activity, a reflection, a credential, or something you made. Each one can have a history, so a talk you gave in March can also hold the invitation that came out of it in September. Case studies, observations, and several other pages were removed that week, because most of what they did could be done with records and the links between them. The [[Posts/2026-12-18-path-cpd-colour-design|new colours]] came shortly after that.

![[path-history-december-27.png|The home page on 27 December in pale blue, opening on the date, then pinned records, then the question What will you work on next?|580]]

The home page now opens on the date, the things you've chosen to keep in view, and a question about what you'll work on next. That's close to what I was asking of the templates in May.

## Late December: several things at once

Claude Opus 5.6 was released on 22 December, in the week of Christmas, and it was another big step in the quality of the code. Two days later I moved the work into Claude Code's projects, where one Claude coordinates several others, each working on its own part of *Path*. I finished nearly 200 items on the list of things to fix or build in the first week, compared with 113 in the week before. The two changes came so close together that I can't say how much each of them contributed.

## Building a professional development app for other people

It's now relatively easy to make a prototype. You can describe what you want to Claude and have something working in an evening, either on your own computer or as a Claude artefact that you can share with a link. The May version of *Path* was one of these, and so, more or less, was the version I had at the end of that first day in June. If the only person who needs it is you, that may be all you ever have to do.

Compared with what a commercial product needs, though, a prototype barely scratches the surface. Once you start making something for other people, you're responsible for what they put into it. It has to be secure and to keep working when you change it, and someone who navigates with a keyboard or a screen reader has to be able to use it. Each of these turned out to be a continuing part of the work, because every new feature has to meet the same requirements.

Then there's the question of scale. Most of the services that an app like *Path* depends on have a free tier, meant for hobby projects, and you can get a long way on them. But *Path*'s free database plan had no backups that I could restore, and I didn't want to go on like that with other people's work in it. I moved to a paid plan at the end of October, and then practised restoring from a backup to make sure that it worked. By then *Path*'s hosting had also reached the storage limit of its free plan.

And none of this includes the work that happens outside the code, most of which you have to do by hand. I've had to set up accounts with separate companies for hosting, the database, email, support requests, and error reports, and then connect them to each other. I've registered with the Information Commissioner's Office, agreed terms with suppliers about how they handle personal data, and written a privacy policy and terms of use that have to stay accurate as *Path* changes. Claude helped me to prepare a lot of this, but the decisions about privacy and suppliers, and the responsibility for them, are mine.

## Next: from alpha to beta

Much of December has been about getting *Path* ready to move from alpha to beta[^beta] at the end of January. That has meant working on security and accessibility, rehearsing what happens when someone deletes their account, and rewriting what people read when they first arrive.

## A post a day in January

From 1 January I'll be posting about *Path* on LinkedIn every day for a month. Each post will show one thing you can do in *Path* and explain why it works the way it does. The first is about the Composer, which is the part of *Path* you write in. Writing is what you'll do most often, so I wanted it to be easy to start and pleasant to use. After that I'll go through the different kinds of record, then paths and claims, and later in the month mentoring, feedback, and connecting your own AI. I'll keep an index of the posts on the [Path blog](https://pathcpd.com/blog).

I'll also be inviting more people to sign up during January, and if you'd like to be one of them you can [join the waiting list](https://pathcpd.com/waitlist). In February I'll open sign-up to everyone, with a limit on the number of places. Until then you can look around [the demo](https://pathcpd.com/explore) without an account.

[^commit]: A **commit** is a saved change to the code, with a note of what changed and when. See [commit (version control)](https://en.wikipedia.org/wiki/Commit_(version_control)) on Wikipedia.

[^beta]: **Alpha** and **beta** are stages in testing software. An alpha is an early version that a small group of people try while it's still changing a lot. A beta is closer to being finished, and more people can use it. See [software release life cycle](https://en.wikipedia.org/wiki/Software_release_life_cycle) on Wikipedia.
