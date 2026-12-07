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

On eligible non-touch desktop browsers only, the main GitHub Pages interface opens ChatGPT with an experimental prefilled public practice prompt and copies it as a fallback. The learner reviews and sends it (pasting only if necessary), enables Voice if available, and chooses a scenario. No plugin installation or API key is needed. A ChatGPT account and applicable usage limits may apply. The private Agent Skill remains a separate advanced prototype.

Mobile, touch and unidentified devices instead use an experimental account-free rules-based version without fetching or transferring the prompt from the launcher. It remains available at [local practice](local-practice.html).

## Access and status

**Educational prototype — pilot phase.** [Student website](https://theaibreakfastclub.github.io/bts-ci-phone-coach/) requires Pages deployment. Classroom access, voice reliability and institutional approval remain to be verified.

[Teacher guide](docs/TEACHER_GUIDE.md) · [Validation plan](docs/VALIDATION.md) · [Privacy and limitations](docs/PRIVACY.md)

## Repository

The public practice prompt is intentionally published for formative testing; students can inspect or modify it. Refusal to disclose or reverse-engineer operating instructions within the simulation is behavioural, not a security boundary. The private skill and its supporting resources remain separate. This is not a secure assessment tool.

## Authorship

S. Massol · Business English · BTS International Trade

Hosted under TheAIbreakfastclub. No open-source licence has been granted at this stage.
