# Architecture

GitHub Pages → public practice instructions → new ChatGPT conversation → student activates voice → role-play → formative report.

The static page fetches only its own prompt text, copies it on a user click and opens ChatGPT. It does not send messages automatically, activate voice, require an API key or grant access to the private plugin. Manual copying is a fallback. The public prompt is the single source for the launch and is inspectable. The private Agent Skill is not included.

The separate account-free rules engine remains at local-practice.html, with optional local speech and indicative feedback. It is not an LLM. No public client-side implementation can provide absolute confidentiality.
