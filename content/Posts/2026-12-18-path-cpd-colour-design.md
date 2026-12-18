---
title: Rebuilding Path CPD's colour design from photographs of a coastline
type: post
description: Path's colours had been added one at a time and some had become hard to tell apart. I rebuilt the Path CPD colour design from photographs of the Otter Trail, using a method published by Moss & Fog, and this post covers the reasoning and the steps.
meta-description: How the Path CPD colour design was rebuilt from photographs of a coastline, using a published method for turning photos into a palette.
keyphrase: "Path CPD colour design"
author: "[[Michael Rowe]]"
date: 2026-12-18
updated: 2026-12-18
tags:
  - accessibility
category: [Technology]
related:
  - "[[Posts/2026-07-18-introducing-path-cpd-portfolio-app]]"
draft: false
subtype: ""
enableToc: true
linkedin:
---

> [!info] Path's colours had drifted, so I rebuilt them from one source
> Path's colours were added one at a time, and some had become hard to tell apart. Using a method from *Moss & Fog*, I rebuilt the palette from photographs of the Otter Trail in South Africa, so each colour now has one source and one use.

For a while now I'd been noticing that Path's colour design had a problem, but I hadn't found a way to fix it. Colours in *Path*, the [[Posts/2026-07-18-introducing-path-cpd-portfolio-app|CPD portfolio app]] I'm building, were added one at a time, as each new kind of record or part of the navigation was built. Each was checked for accessibility contrast thresholds, but they didn't belong to a shared palette, and by this month there were more than a hundred colour values in use.

Some had ended up too close together, and light and dark mode looked like two unrelated designs. I could fix each case as it came up, but I had no rule for choosing a new colour or deciding what it should mean.

## Drawing inspiration from nature

Then I came across this post on *Moss & Fog*: [colour palettes for every US national park](https://mossandfog.com/national-park-color-palettes/). They grouped the pixels in photographs of each park by colour and kept the largest groups, which gives a short strip of colours for each park.

Applied to *Path*, that gave me a simple rule: a colour belongs in the palette if it comes from a single place. I used the Otter Trail, on the Tsitsikamma coast of South Africa's Garden Route, because I know it well and have a lot of photographs from it. It's also one of my favourite places in the world.

Here are some of the photos, with their colour swatches in each.

![[path-otter-trail-1.jpg|Orange lichen on grey rock, with a strip beneath of near-black, grey, two oranges, a blue-grey and white]]

![[path-otter-trail-2.jpg|A river running between steep forested cliffs in the gorge, with a strip beneath of near-black, dark green-greys and the pale sky]]

![[path-otter-trail-3.jpg|A still tidal pool among dark rocks, reflecting a pale blue sky, with a strip beneath running from dark rock through slate to sky blue]]

![[path-otter-trail-4.jpg|A small pool in green grass beside layered grey rock, with the sea in the distance, and a strip beneath of greens, greys and the pool's reflected sky]]

## The technical steps behind Path CPD's colour design

1. I chose ~30 of my own photographs from the trail, covering rock, lichen, ferns, the river gorges, tidal pools, surf, an evening sky and flowers.
2. I converted the pixels to OKLab[^oklab], grouped them by colour and kept the largest groups. Most of the result was neutral (dark rock, shade, spray and grey sky), and these became the backgrounds, text and lines in Path.
3. I repeated the grouping using only the strongly coloured pixels. These fell into earth colours, fynbos and fern greens, and sea and sky blues, which became the colours for areas of the app such as Home, Goals and Tasks.
4. The flowers are too small a share of each photograph to show up in the groups, so I picked out their colours by hand and gave one to each kind of record.
5. Dark mode uses the same hues on a dark navy background, where I tried to think of light and dark modes as day and night views of the landscape.

## The result

Each colour now comes from one source and has one use throughout the app. Any new colour has to come from the same colour palette and be checked against the existing set. The aim is for *Path* to feel coherent, consistent and calm.

I really enjoyed the process of bringing a place I care about into *Path*, and I'd like to find more ways to do that.

The full details, including which flower went with which kind of record, are on the *Path* blog: [Path now has a consistent colour palette, drawn from the Otter Trail](https://pathcpd.com/blog/consistent-colour-palette).


[^oklab]: **OKLab** is a way of describing colours so that equal numerical distances look like roughly equal differences to the human eye, which makes it suitable for grouping colours the way people see them. See [Oklab colour space](https://en.wikipedia.org/wiki/Oklab_color_space).
