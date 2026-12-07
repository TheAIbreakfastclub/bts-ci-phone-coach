# Architecture

GitHub Pages → public practice instructions → new ChatGPT conversation → student activates voice → role-play → formative report.

The static page fetches only its own prompt text, copies it on a user click and opens ChatGPT with the public prompt in the encoded q URL parameter. Prefilling is experimental and may fail, notably after sign-in or on some mobile clients. It does not send messages automatically, activate voice, require an API key or grant access to the private plugin. Manual copying is a fallback. The public prompt is the single source for the launch and is inspectable. The private Agent Skill is not included.

The separate account-free rules engine remains at local-practice.html, with optional local speech and indicative feedback. It is not an LLM. No public client-side implementation can provide absolute confidentiality.

Device routing is conservative: the ChatGPT launcher is enabled only on recognised non-touch desktops with a fine pointer and hover. Other devices default to the local simulator. The desktop panel and manual prompt link are hidden by default. Eligibility is checked before fetching the public prompt and again before launch. This avoids accidental prompt display on detected mobile devices, not deliberate access to public source files. ChatGPT Sites is separate and is not linked here.
