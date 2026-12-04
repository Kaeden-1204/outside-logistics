# How to run this

1. Unzip this folder somewhere on your computer, for example `~/outside-logistics-handoff`.
2. Open a terminal in that folder.
3. Start Claude Code so it does not ask for permissions:

```
claude --dangerously-skip-permissions
```

4. Paste this as your first message:

```
Read CLAUDE_CODE_PROMPT.md fully, then read every file in reference/source and look at the images in reference/visuals. Then build the whole website exactly as the prompt says, without asking me anything, until the production build passes and every page matches the reference.
```

Run it only in this folder, because that flag lets Claude Code run commands and edit files without asking you first. The finished project is created in `outside-logistics-site` next to the prompt file.
