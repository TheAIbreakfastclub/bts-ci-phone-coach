![BTS CI Phone Coach](assets/banner.svg)

# BTS CI Phone Coach

**Practise. Communicate. Connect.**

A professional telephone practice simulator for first-year French BTS International Trade students (B1–B2).

[Français](README.fr.md) · [Pedagogical framework](docs/PEDAGOGY.md) · [Architecture](docs/ARCHITECTURE.md) · [Student guide](docs/STUDENT_GUIDE.md)

## Educational context

Students preparing for a nine to ten-week international work placement practise authentic telephone interactions, rather than memorising fixed dialogues. The design combines task-based language learning, the CROC framework, role boundaries and individual formative feedback.

## Two situations

| First call | Follow-up call |
| --- | --- |
| Identify the appropriate contact and obtain usable contact details. | Enquire about an application and negotiate a meaningful next step. |

Either situation may lead to a conversation with a sales manager. Students lead the interaction and respond independently to professional constraints.

## How it works

The public GitHub Pages site runs a standalone browser-based rules engine on computers, tablets and phones. No ChatGPT redirection, account, API key, prompt transfer or clipboard operation is required. Optional speech recognition and synthesis are restricted to browser-reported local capabilities; the text interface remains the fallback. It is not a language model.

The AI conversational coach is a separate project, tested independently in ChatGPT Sites. The private Agent Skill also remains separate. Neither is required to use this repository's website.

## Access and status

**Educational prototype — pilot phase.** [Student website](https://theaibreakfastclub.github.io/bts-ci-phone-coach/). Actual deployment and device behaviour require verification.

[Teacher guide](docs/TEACHER_GUIDE.md) · [Validation plan](docs/VALIDATION.md) · [Privacy and limitations](docs/PRIVACY.md)

## Repository

The current student interface does not load, copy or transmit the conversational prompt. The formerly published public practice prompt has been removed from the current revision, not from Git history. Public local engine rules remain inspectable. The private skill and its supporting resources are not included. This is formative practice, not a secure assessment tool.

## Authorship

S. Massol · Business English · BTS International Trade

Hosted under TheAIbreakfastclub. No open-source licence has been granted at this stage.
