---
type: presentation
title: "Making sense of AI in clinical practice: ISCP CPMT webinar"
description: "An invited evening webinar for the Chartered Physiotherapists in Musculoskeletal Therapy, a clinical interest group of the Irish Society of Chartered Physiotherapists, in its series on technology in rehabilitation. It looks at what AI can now do with real patients, why people using AI often get worse answers than the AI gives on its own, and what physiotherapists bring that AI systems don't have. The second half turns to patients who arrive having already asked their AI, and how we can help them ask it better."
meta-description: "ISCP CPMT webinar on AI in musculoskeletal physiotherapy: clinical AI evidence, context sovereignty, and helping patients use their own AI well."
author:
  - "[[Michael Rowe]]"
date: 2026-12-02
event: CPMT autumn evening speaker series
host: Chartered Physiotherapists in Musculoskeletal Therapy (Irish Society of Chartered Physiotherapists)
location: Online
presentation_type: invited
credential: ""
tags:
  - generative-ai
  - ai-literacy
  - ai-integration
  - context-engineering
  - agent
category:
  - Professional development
  - Technology
related:
  - "[[Presentations/2026-09-24-atocp-making-sense-of-ai]]"
  - "[[Presentations/2026-05-13-macp-making-sense-of-ai]]"
  - "[[Presentations/2026-10-30-sidra-working-with-ai-agents]]"
draft: false
linkedin:
---

**CPMT autumn evening speaker series** · Chartered Physiotherapists in Musculoskeletal Therapy, Irish Society of Chartered Physiotherapists · Online · 2 December 2026

*Invited presentation*

## Overview

The CPMT invited me to speak in its evening series on technology in rehabilitation, which comes at a time when Ireland is joining up the technology used across its public and private services. The organisers had been at the [webinar I gave for MACP members](../Presentations/2026-05-13-macp-making-sense-of-ai) in May, and asked for something close to it.

The talk starts with what AI can do now. In 2023 and 2024 the striking results came from written cases and simulations. The evidence has since moved to real patients: second opinions in emergency departments, AI taking histories before primary care appointments, and allied health clinicians in private practice spending less time on notes after three months with an AI scribe. Bean and colleagues' Oxford study complicates the picture in a useful way. The AI on its own named the right condition 95% of the time, but members of the public using the same AI managed under 35%, mostly because they left out details that mattered and asked closed questions. Taking a history is still a clinical skill, whoever is asking the questions.

From there I look at four common responses to AI, which I call sanctuary strategies: denial, retreat, restriction and resignation. Each of them leaves the clinician watching something happen to them. What I'd offer instead is that physiotherapists bring something AI systems don't have. The models have no memory of you between sessions and no idea who your patients are, so the context a clinician brings is what makes their output useful in a clinic: your specialism, your patient population, how you reason and what you've seen.

The second half turns to patients, who already use AI to research their symptoms and prepare questions before they arrive. I'd treat that as patients exercising agency over their own health, and the talk looks at how physiotherapists can help them use it well: asking open questions, giving their AI useful context, being careful about what they share, and bringing what it said back to the appointment. It closes with what changes in the therapeutic relationship, and in the MDT, when everyone brings their own AI with their own context into the room.

## Handout

The one-page handout covers the main parts of the talk, three concepts it depends on, the things to try next, and where to read more. It's written for any physiotherapist, so you don't need to have been at the webinar to use it.

[Download the handout (PDF)](/static/presentations/2026-cpmt-making-sense-of-ai-handout.pdf)

## Further reading

This is the latest version of a talk I've given to [MACP members](../Presentations/2026-05-13-macp-making-sense-of-ai) and in the [ATOCP session at the BOA Congress](../Presentations/2026-09-24-atocp-making-sense-of-ai). [Context sovereignty for AI-supported learning](../Essays/context-sovereignty) develops the idea of context sovereignty at more length, and [We're comparing AI chatbot health advice to the wrong thing](../Posts/2026-05-15-ai-chatbot-health-advice) takes up the argument about patients' own use of AI and the standards we hold it to.

## Slides

<iframe
  src="https://michael-rowe.github.io/home-michael/static/presentations/2026-cpmt-making-sense-of-ai.html"
  width="100%"
  height="600px"
  style="border: 1px solid #e5e7eb; border-radius: 8px;"
  title="Making sense of AI in clinical practice"
  allowfullscreen
></iframe>

*Use arrow keys or click to navigate slides. [Open slides in full screen](https://michael-rowe.github.io/home-michael/static/presentations/2026-cpmt-making-sense-of-ai.html)*

## Notes on the talk

These notes follow the slides in order and fill in what I said around them, so you can read them with the deck open beside you. The references are on the last four slides.

### What the tools can do

The opening slide makes a point about timing. The head-to-head results on it, where AI out-diagnosed doctors, gave better moral advice than an expert ethicist and wrote patient replies that clinicians rated as more empathetic, were published in 2023 and 2024, which means the work behind them was done a year or two earlier with models that are now several generations old. A lot of people tried AI a year ago, weren't impressed, and haven't looked since. I wanted to start by showing where the cutting edge is now.

The stethoscope quote is a reminder that clinicians have resisted technology placed between them and the patient before. The reasons given for its slow adoption (no formal training, hesitancy from patient and clinician, little continuing education after qualifying) are much the same reasons I hear for keeping AI at a distance. I should say that I'm fairly positive about AI, and that colours how I talk about it. The ethics, bias, hallucination and environmental costs are real, and I left them out of this talk to make room for other things.

The capabilities slide is a quick tour. The **context window** is everything the AI can attend to during a conversation: your prompt, the papers you upload, and its own replies. A paid Claude account now holds about a million tokens, roughly the length of all seven Harry Potter books, so you could give it a shelf of physiotherapy textbooks, papers and notes and reason across all of them. The models are **multimodal**: they read figures, images, audio and video, and convert between them. Most of the large platforms have a **deep research** mode that searches many sources and writes up a synthesis. **Tool use** is where most of the practical value is. The model on its own is raw reasoning with no access to anything, and the products we use (ChatGPT, Claude, Gemini) wrap it in a harness that gives it tools: search, code, reading PDFs, browsing, and building prototypes. That last one is underused. If you've ever thought *I wish I had a tool that did this*, and the tool would be software, you can ask AI to build a working prototype for you.

The free versions of these tools are often more limited than what I'm describing, so if your experience doesn't match these slides, that may be why.

The METR slides show how long AI can now work on a task unsupervised, measured as the length of a human task it completes successfully half the time. That was about seven minutes in May 2024 and about seventeen hours by April 2026, doubling roughly every four months. METR is running out of tasks long enough to test the newest models, and there are very few human tasks of that length to compare against.

### The evidence in clinical practice

Most of the studies on the following slides used general models (ChatGPT and Claude, less often Gemini) rather than specialised medical AI. The details matter less than the breadth: AI is performing well across diagnosis, triage, documentation and communication, and that makes "my profession is safe" a risky position to hold.

The finding about **expert-novice gaps** is the one I find most interesting. Novices who use AI well close the gap with experts quickly. Experts gain less in their own narrow area, because they're already working at its edge, but they improve in neighbouring areas outside it. The point about **complementary errors** is that AI gets things wrong in different ways from people, which is a good reason to work with it, since the two sets of errors can partly cancel out.

On **empathy**, I'm making a claim about what the patient experiences. You can argue about whether a model understands empathy, but I have no direct evidence that any person I talk to understands it either. I know what it feels like to be on the receiving end, and patients report a similar feeling with some models.

The two AMIE slides come from Google's diagnostic model. On the first, clinicians worked through around 300 complex published cases unassisted, with search, and with AMIE, and AMIE on its own outperformed all three. Adding the doctor made the result worse. On the second, from simulated consultations, the left-hand panel shows specialist ratings (AMIE ahead on diagnostic accuracy and management, closer on escalation) and the right-hand panel shows ratings from trained patient actors, the kind used in OSCEs, where the gap in perceived empathy is very large. Google's general model Gemini, which anyone can use for free, has since overtaken the specialised one.

The **real patients** slide moves from simulations to practice: emergency departments, primary care, nursing surveillance across 74 hospital units, and allied health private practice. The **physiotherapy** slide adds clinical reasoning, gait analysis from phone video, AI scribing (which is spreading quickly in UK general practice, with more patient-facing time and shorter appointments), personalised exercise programmes, and remote services. Flok Health in the UK runs physiotherapy pathways managed by an AI from first contact to discharge, escalating to a human physiotherapist when a patient presents in certain ways. It began with low back pain and has since extended to other musculoskeletal pathways. On reasoning in general, I keep meeting the assumption that it is a distinctly human capacity, and the evidence doesn't support it.

### Why people with the AI did worse

Bean and colleagues' study is the turning point of the first section. On its own the AI named the right condition 95% of the time, and members of the public using the same AI managed under 35%. I'd have expected people with AI to do at least as well as the AI alone. The slide lists the reasons they didn't:

- **They left out details that mattered.** The AI can only reason from what it's told.
- **They asked closed questions**, treating the AI as an answer machine. "Could this be stress?" invites "yes, it could be", while an open question lets the AI explore the whole problem.
- **The AI often suggested the right answer and people didn't choose it.** It offered a short differential, and choosing between options takes clinical knowledge.
- **Small wording changes have large effects.** Two people describing the same brain bleed got opposite advice because only one mentioned that the headache came on suddenly. In workshops I show prompts where changing a single word, without changing the meaning, reverses the answer.

### Sanctuary strategies

When people see this evidence building up, they look for somewhere safe to stand. I call these **sanctuary strategies**:

- **Denial**: "AI can't replicate the therapeutic relationship." Each person finds a different protected area, and the research shows AI touching all of them.
- **Retreat**: "Focus on what only humans can do." This treats the change as a zero-sum game, so the space left for you shrinks with every new model. I find it more useful to think of AI as a platform you stand on, so that you can reach further as it improves.
- **Restriction**: "Don't let clinicians use it." Every clinician I talk to in the UK, across nursing, general practice, physiotherapy and OT, already uses AI in their work, sometimes quietly because it's frowned on.
- **Resignation**: "Our roles will inevitably shrink."

All four leave you as a spectator of something happening to you.

The **better than us, or better with us** slide questions the framing of most of the research, which compares AI with the best clinicians. Most people in the world don't have access to any clinician. I'm from South Africa, and most people across Africa live their whole lives without seeing a doctor. An AI that is 60% as good as a panel of experts is already better than the care most people can get. You're unlikely to be replaced by an AI that is better than you. The risk is an AI that is cheaper than the average version of you.

When a colleague is better than us at something, we want to learn from them, yet we tend to treat AI as a threat to our expertise, status and autonomy. In a 2019 survey I ran, physiotherapists were positive about AI until it came close to their relationship with the patient. The question I'd put instead is what you and AI can reach together that neither reaches alone.

### What you bring

Language models are **stateless**: they remember nothing between conversations. The history you see in the sidebar is stored by the product around the model, and the model has to reread it to "remember". They are **static**: their knowledge stops when training ends, which is why the products send them to search the web for anything more recent. And they are **contextless**: they know nothing about your expertise, your patients, your values or how you reason. Raw intelligence is close to a commodity now, with the leading models similar on most benchmarks, so the context you bring is the bottleneck.

**Context sovereignty** is the idea that you control that context and use it to steer AI towards outcomes that matter to you. In practice:

- **Structure your context.** Your specialism, clinical interests, CPD, values and preferences, written so that an AI can use them. ChatGPT calls the place for this *custom instructions*, and Claude and Gemini have equivalents, which the AI reads at the start of every conversation.
- **Let it accumulate.** Imagine giving the AI the last five years of your practice to read before every conversation.
- **Keep it portable.** Your context should work with any provider. I use Claude most of the time, and when I hit its limits I switch to ChatGPT and carry my context across.

**Agents** add what language models lack: memory, planning, action and reflection. The reflection is a loop. The agent produces something, checks it against a standard you've given it or one it knows, and revises until the result meets the standard. You can give an agent a problem and let it work on it over hours.

The quotation from *How to replace a physiotherapist* (Rowe, Nicholls & Shaw, 2022) is from a paper in which we took the activities usually considered core to physiotherapy and tracked AI's progress on each. The conclusion holds up: knowing about conditions will matter less than knowing when to trust the outputs of AI systems.

### Agency on both sides

Context sovereignty applies to patients too. Patients have been arriving with "I read it on Google" for twenty years, and now it's "ChatGPT told me". Lily's parents asked ChatGPT about her symptoms and it suggested a syndrome her doctors had considered too rare to be likely. Tests confirmed it. Not every patient conversation with AI ends that well, and a stress test of ChatGPT Health found it recognised obvious emergencies but under-triaged about half of the less obvious ones. Still, OpenAI reports 230 million people asking ChatGPT health questions every week. Anthropic's analysis of personal guidance conversations with Claude puts health and wellness at the top, at 27%.

I'd treat this as patients exercising agency over their own health. If they were having long, detailed conversations about their condition with family members, we'd encourage it. Telling them not to trust AI ignores the value they're getting from it, and some patients already say they trust AI more than clinicians. I'd rather we made ourselves available for the conversations they're already having, and helped them have better ones. That's a kind of health literacy, and it supports active patients rather than compliant ones (a word I dislike, though we use it all the time).

You can help patients:

- **Ask open questions**: "What else could explain this?"
- **Give useful context**: age, diagnosis, medicines, what has been tried.
- **Share carefully**: leave out names, dates of birth and anything else identifying.
- **Bring it back**: show you the conversation, including what they asked.

When students tell me what AI said, I ask for their prompt first, because the question tells me more than the answer does. The same works with patients.

**Patient context sovereignty.** While you build a professional setup that includes AI, patients are building relationships with their own AI, and you can't assume they'll share it with you. Their agents will hold health history, symptoms, concerns and goals, and a patient may soon arrive with more information about their health than the hospital holds.

**Multi-stakeholder relationships.** The MDT already negotiates between different kinds of expertise. Add agents for the hospital, the physiotherapy department, the clinician, the patient and the family, each acting for its principal, and we have no shared vocabulary yet for how those negotiations should work. The therapeutic relationship can stay at the centre, but who and what it includes will change a great deal.

### Putting it into practice

The closing slide has three things to do now:

1. **Write down your professional context**: your values and preferences, who you work with, your CPD priorities, your long-term goals, what you find difficult, and how you work through hard problems.
2. **Give patients structured prompts** that you've tried yourself, to use before their next appointment.
3. **Bring judgement to AI outputs**: engage with them, test them against what you know about the patient, and decide.

How much context you share with AI, and how much personal information, is your decision. The more you provide, the better the interaction.

### Questions

**If AI takes over most administration, triage and basic exercise prescription, what is the core human value of the outpatient MSK physiotherapist?** I don't know, and I'm wary of anyone who claims to know what this will look like in twelve months. Robotics is moving quickly too: robot hands can carry more fingers, more dexterity, and sensors such as diagnostic ultrasound that see the tissue directly. What I do know is that every profession should be in this conversation and steering it, or the decisions will be made for us. In the UK the CSP is engaging with AI and writing guidance for members on practice where AI is deeply integrated, which I think is the right response.

**What's one low-risk, high-value habit for a newly qualified physiotherapist?** Use AI for everything, as a conversation partner rather than an answer machine. A prompt I use constantly is *tell me why I'm wrong*: give it an assumption or a position you hold and ask it to argue against it. Ask how a piece of your writing reads to someone very different from you. Whether the AI is right matters less than the way it pushes you to rethink positions you're committed to. People worry about outsourcing thinking, and I've never felt as intellectually engaged in my field as I have over the last two years.

**In research, how far can you go before the work is no longer yours?** There's no sharp line, with one exception: if you ask the AI to design and run a project for you, none of it is yours. I think we confuse generating the words with doing the thinking behind them. When I write with AI, the thinking happens across many hours of conversation, with dead ends, reframings, editing and argument, and I can stand behind every claim in the result. All our work has always combined conversations, reading and other people's ideas, and AI is another voice in that. Many people disagree with me on this. I've written more about it in a book on AI in doctoral research, due out next year.

**Is the key skill prompting?** Six months ago I'd have said yes. The models now infer intent much better, and I spend less effort on any single prompt because I don't treat the first reply as the answer. I iterate. The skill is taking part well in the interaction. Think of an ICU team working at its best, where the outcome comes from the whole system working together rather than from any one person. AI is part of that system now, and what will be judged is what the system produces.

**What about research behind paywalls, expert textbooks, and AI presenting old findings as new?** Much of it depends on the context and questions you give it. Generic prompts tend to get generic answers, while another person with the same model gets far better results. Free tools vary a lot. With a good model, if the output is weak, tell it so: "That's not good enough, try again." It will spend more effort checking and improving its answer, and that small step often makes a large difference.
