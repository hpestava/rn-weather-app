# Notes for the article

Working title: "Turn your web app into React Native app with Claude Code"

## What worked well

- Creating the Expo app: Claude knew that `create-expo-app` refuses a non-empty folder, so it created the app
  in a temp folder and copied the files in. Our CLAUDE.md, README and notes stayed untouched.
- Claude looked at unexpected template files before copying them, instead of copying everything blindly.
- One command, `npx expo start --android`, installed Expo Go on the emulator and opened the app. No manual APK install.
- The whole chain (Node, Expo, Android emulator) was checked on an empty app before writing any real code.
- The Expo SDK 58 template includes `AGENTS.md`, rules for AI assistants from the Expo team. Claude Code reads
  only CLAUDE.md, so Claude suggested moving the useful rules (check the docs for your SDK version, run
  `npx expo-doctor`, Expo Go limits) into CLAUDE.md. All rules stay in one file, and Claude really follows them.

## What did not work / what to watch out for

- The Expo template changes between SDK versions, and the AI's knowledge can be behind. The plan said screens
  go in `app/`; in Expo SDK 58 they are in `src/app/`. Check the real template, do not trust the plan blindly.
- `npm run reset-project` (removes the demo screens) also deletes its own script, so the `reset-project` line
  in `package.json` has to be removed by hand.

## Useful prompts

- Turn on plan mode (Shift+Tab), then: "Let's continue the work. Write a plan for step 1."
  In plan mode Claude can only read files and answer; it cannot change anything until you approve the plan.
  A short prompt is enough when CLAUDE.md already describes the project, the stack, the way of work and
  the step plan: Claude takes the step from the Plan and shows a short plan.
- Still in plan mode: "Explain why your plan creates the app in a separate folder and then moves it here.
  What is it for?"
  Before approving a plan, ask Claude about any step you do not understand: why it is needed, what you get
  at the end, why it is done this way. Plan mode guarantees that Claude only explains and waits
  (here: `create-expo-app` refuses a folder that already has files, so the app is created in an empty
  temp folder and the files are moved in once). If the explanation does not convince you or you find
  a mistake, you change the plan before any work is done; Claude starts only after your OK.
