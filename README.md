![BTS CI Phone Coach](assets/banner.svg)

# BTS CI Phone Coach

**Practise. Communicate. Connect.**

An AI-assisted professional telephone simulator for first-year French BTS International Trade students (B1–B2).

[Français](README.fr.md) · [Pedagogical framework](docs/PEDAGOGY.md) · [Architecture](docs/ARCHITECTURE.md) · [Student guide](docs/STUDENT_GUIDE.md)

## Educational context

Students preparing for a nine to ten-week international work placement practise authentic telephone interactions, rather than memorising fixed dialogues. The design combines task-based language learning, the CROC framework, role boundaries and individual formative feedback.

## Two situations

| First call | Follow-up call |
| --- | --- |
| Identify the appropriate contact and obtain usable contact details. | Enquire about an application and negotiate a meaningful next step. |

Either situation may lead to a conversation with a sales manager. Students lead the interaction and respond independently to professional constraints.

## How it works

The public website includes an independent browser-based rules engine for free practice. It is not a language model. Optional speech recognition is enabled only when the browser reports an installed local English pack; optional synthesis selects local English voices. The conversational prototype is implemented as a private ChatGPT Agent Skill packaged as a plugin. Its role management is instruction-based, not a deterministic execution harness.

## Access and status

**Educational prototype — pilot phase.** Browser practice requires no account. The separate AI plugin is currently private. External student access, free-account voice availability and institutional approval remain to be verified. The website does not unlock private plugin permissions.

- [Student website (planned GitHub Pages deployment)](https://theaibreakfastclub.github.io/bts-ci-phone-coach/)
- [Teacher guide](docs/TEACHER_GUIDE.md)
- [Validation plan](docs/VALIDATION.md)
- [Privacy and limitations](docs/PRIVACY.md)

## Repository

This repository contains the public interface, a separate rules-based practice engine, visual identity and public documentation. The public practice rules are inspectable and are not an examination answer key. Internal simulation instructions, detailed cases and objection banks are not distributed here.

## Authorship

S. Massol · Business English · BTS International Trade

Hosted under TheAIbreakfastclub. No open-source licence has been granted at this stage.
