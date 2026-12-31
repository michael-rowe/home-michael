---
title: Eight months of building a professional development app
type: post
description: Path started as a set of templates for two applications I never submitted, and it's now a professional development app that other people use. This post describes how it got from one to the other, how much more is involved in making something that other people can rely on, and what comes next, including a month of daily posts on LinkedIn that each show one part of Path.
meta-description: What building a professional development app with Claude has looked like, from templates for my own work to something that other people rely on.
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
linkedin: 2026-12-31
---

> [!info] Making a prototype is the easy part of making an app
> The first version of *Path* took me two weekends. Eight months later it's an app that other people use, and most of the effort since then has gone into making it fit together and making it reliable enough for people to depend on.

I've spent the last eight months building a professional development app called *[[Projects/path|Path]]*, and it began with two applications that I was working towards. One was for promotion, and the other was to become a [Principal Fellow of Advance HE](https://www.advance-he.ac.uk/fellowship/principal-fellowship). Both ask you to make a case for yourself across years of work, and I wanted some structure to help me do that, so I made a set of templates.

Neither application happened. The promotion round never opened, and I ran out of time for the fellowship because I was spending all of it on the templates, which had started to become *Path*. I'm not a developer, and I've built it with Claude, Anthropic's AI.

## Templates for my own work

The first version ran on my own computer, inside a note-taking tool. There were templates for recording what I'd done, for reflecting on it, and for writing claims, which are short arguments that you meet a particular criterion. I called each application a path, because it was something I was working towards. I described that version in [[Posts/2026-06-08-building-cpd-app|a post in June]].

One of the templates was for a claim about the future. It asked what I intended to do over the next few years, why those plans were credible, and how I'd know whether they'd worked. I still think of this as the beginning of the idea behind *Path*. I wanted help with deciding where to go next, and the record of what I'd already done was there to support that.

![[path-history-may-menu.png|The first version of Path with its Capture menu open, offering a CPD activity, a reflection, a claim, a future-claim described as forward-looking aspirations, and evidence|580]]

## Adding things

Nobody else was likely to install something like that, so in the summer I started again on the web. Having a working version took less than a day, and after that I added features almost as they occurred to me. I [[Posts/2026-07-18-introducing-path-cpd-portfolio-app|introduced Path here in July]], and by the end of the summer it could do a lot, but I hadn't given much thought to how the parts fitted together.

![[path-history-june-14.png|Path's first home page on the web, with a five-item menu, one path with a progress bar, a to-do list, and a list of recent work|580]]

*Path's first home page on the web. I ran the original code again in December, with invented entries, to take this picture.*

In the autumn I stopped for a while, because I needed a clear answer about the intellectual property in *Path* before I took it any further. When I came back to it I knew that it was mine, and from then on I was all in.

The tools had improved while I was away, and so had my sense of how to use them. I became clearer about my own part, which is to decide what *Path* should do and check that it does it, while Claude makes the technical decisions.

## Working out how it fits together

Since then, more and more of my time has gone into understanding how all of these features relate to each other. It began with how you add something. You used to have to decide what it was and then fill in a form. Now you can open a blank page, write, and decide later whether it's an activity, a reflection, or just a note.

That led to a simpler idea of what *Path* is made of. Everything you put into it is a record, records can be linked to each other, and each one can have a history, so a talk you gave in the spring can also hold the invitation that came out of it in the autumn. Several pages that I'd built over the summer were no longer needed, because most of what they did could be done with records and the links between them. *Path* can do more than it could in the summer, and I think there's less of it to learn.

![[path-history-december-27.png|The home page in December in pale blue, opening on the date, then pinned records, then the question What will you work on next?|580]]

The home page now opens on the date, the things you've chosen to keep in view, and a question about what you'll work on next. That's close to what I was asking of the templates at the start.

## Building a professional development app for other people

It's now relatively easy to make a prototype. You can describe what you want to Claude and have something working in an evening. The first version of *Path* was one of these, and if the only person who needs it is you, that may be all you ever have to do.

Compared with what a commercial product needs, though, a prototype barely scratches the surface. Once you start making something for other people, you're responsible for what they put into it. It has to be secure and to keep working when you change it, and someone who navigates with a keyboard or a screen reader has to be able to use it. You need backups, and you need to have practised restoring them. Each of these turned out to be a continuing part of the work, because every new feature has to meet the same requirements.

And none of this includes the work that happens outside the code, most of which you have to do by hand. There are suppliers to choose and agreements to make with them about personal data, and there's a privacy policy and terms of use that have to stay accurate as *Path* changes. Claude helped me to prepare a lot of this, but the decisions, and the responsibility for them, are mine.

## From alpha to beta

*Path* is changing less from week to week than it used to. The main parts are in place, and most of what I'm doing now is refining them, usually with small changes that come from thinking about how people develop at work. At the end of January it moves from alpha to beta[^beta].

I think it's already a really good CPD portfolio, and if that's all you want from it, I think it'll serve you well. It's also the version I want to build on, because I have plenty of ideas about how *Path* could do more to support people as they develop.

From 1 January I'll be posting about *Path* on LinkedIn every day for a month. Each post will show one thing you can do in *Path* and explain why it works the way it does. I'll keep an index of the posts on the [Path blog](https://pathcpd.com/blog).

I'll also be inviting more people to sign up during January, and if you'd like to be one of them you can [join the waiting list](https://pathcpd.com/waitlist). In February I'll open sign-up to everyone, with a limit on the number of places. Until then you can look around [the demo](https://pathcpd.com/demo) without an account.

[^beta]: **Alpha** and **beta** are stages in testing software. An alpha is an early version that a small group of people try while it's still changing a lot. A beta is closer to being finished, and more people can use it. See [software release life cycle](https://en.wikipedia.org/wiki/Software_release_life_cycle) on Wikipedia.
