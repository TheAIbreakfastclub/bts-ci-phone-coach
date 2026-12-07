# Architecture

Public GitHub Pages loads a standalone JavaScript rules engine. State is held in memory; the report is generated as a local download. No external API or account is required. Recognition is optional and fails closed unless the browser explicitly reports an available local English pack and accepts processLocally. Synthesis selects only local English voices. Browser/device validation is pending.

A separate private ChatGPT Agent Skill offers advanced AI role-play for authorised users. The public website does not unlock it. The public rules engine is not an LLM and does not implement the private skill or the previous TypeScript harness verbatim. It recognises common patterns and may misunderstand free-form utterances. Public rules are inspectable. Do not publish private cases or prompts.
