# Architecture

The same local rules-based simulator serves desktop and mobile browsers. The page loads its own static assets and JavaScript. No device-based routing, ChatGPT redirect, prompt URL or clipboard transfer is used. Practice state remains in memory; the report is generated as a local download. Local speech is optional and requires browser-reported support for local English recognition and synthesis. No remote speech fallback is provided.

The independent ChatGPT Sites project and the private Agent Skill are outside this repository's execution path. The earlier public launcher and its prompt are removed from the current revision, not the Git history. This does not constitute a confidentiality guarantee for previously published content.
