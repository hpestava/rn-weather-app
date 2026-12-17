# Notes for the article

Working title: "Turn your web app into React Native app with Claude Code"

## What worked well

### Step 1

- Creating the Expo app: Claude knew that `create-expo-app` refuses a non-empty folder, so it created the app
  in a temp folder and copied the files in. Our CLAUDE.md, README and notes stayed untouched.
- One command, `npx expo start --android`, installed Expo Go on the emulator and opened the app. No manual APK install.
- The whole chain (Node, Expo, Android emulator) was checked on an empty app before writing any real code.
- The Expo SDK 58 template includes `AGENTS.md`, rules for AI assistants from the Expo team. Claude Code reads
  only CLAUDE.md, so Claude suggested moving the useful rules (check the docs for your SDK version, run
  `npx expo-doctor`, Expo Go limits) into CLAUDE.md. All rules stay in one file, and Claude really follows them.

### Step 2

- The CLAUDE.md rule "check the docs for our SDK version" changed the plan. The approved plan used
  `@expo/vector-icons`; before installing it, Claude read the current Expo docs, found that this package will be
  deprecated, and offered alternatives. We took `expo-symbols`, which was already in the template and works
  in Expo Go. Nothing had to be redone.
- The API code lives in `src/api/` and is tested with Jest without the network (`fetch` is replaced by a fake).
  Claude also made one real request to Open-Meteo to check that the real answer has the same shape as the fake one.
- Claude checked the screen on the emulator by itself with `adb`: it took screenshots, and to see the error screen
  it turned off Wi-Fi and mobile data on the emulator (`adb shell svc wifi disable`, `adb shell svc data disable`).
  The app still loaded from the dev server through `adb reverse tcp:8081 tcp:8081`, which does not need internet.
- Before planning, Claude asked short questions with ready options: which city by default, how the screen should
  look, which language the app texts use.

### Step 3

- Claude read the Expo Router docs before planning the navigation and found a trap: `router.navigate` opens
  a second weather screen on top, while `router.dismissTo` goes back to the one that is already open.
  The docs had no example of `dismissTo` with params, so the plan named it as a risk with a fallback (React Context).
  The emulator check closed the question: after choosing a city, the Android back button closes the app,
  so there is no second weather screen in the stack.
- A real request to the geocoding API answered what the docs did not say: when nothing is found,
  the `results` field is missing, not empty. The tests cover this case.

### Step 4

- Claude checked saving the right way. Expo Go keeps the app in memory, so "go back and open it again" proves
  nothing. Claude fully stopped Expo Go (`adb shell am force-stop host.exp.exponent`) and opened the app again:
  the city and the units were still there.

## What did not work / what to watch out for

### Step 1

- The Expo template changes between SDK versions, and the AI's knowledge can be behind. The plan said screens
  go in `app/`; in Expo SDK 58 they are in `src/app/`. Check the real template, do not trust the plan blindly.
- `npm run reset-project` (removes the demo screens) also deletes its own script, so the `reset-project` line
  in `package.json` has to be removed by hand.

### Step 2

- The install command from the Expo Jest guide, `npx expo install jest-expo jest @types/jest "--" --dev`, put the
  packages into `dependencies` instead of `devDependencies`: npm 11 no longer knows `--dev`. The lines were moved
  by hand. Look at `package.json` after every install.
- All tests passed, but the type check (`npx tsc --noEmit`) failed on the test file. Jest and TypeScript catch
  different things: run both.

### Step 3

- Watch out if you come from web development: new React lint rules (`eslint-plugin-react-hooks` 7, on by default
  in Expo SDK 58) forbid calling `setState` directly inside `useEffect`. A common web pattern, "city changed →
  set loading in the effect", fails `npm run lint`. Claude knew this rule and used a `key` instead: when the city
  changes, React creates the weather part again, starting from "loading".

## Useful tips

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
- Write exactly what you want, even when you answer Claude's own suggestion. Claude noticed that the app showed
  a sun at night and suggested night icons as a separate small task. The answer was: "Let's add night mode."
  It was meant as "yes, do what you suggested", but "night mode" can also mean a dark theme, so Claude asked
  which one before writing the plan. Claude does not guess, it asks, but a clear prompt saves this round:
  "Let's add the night icons you suggested: a moon instead of the sun at night."
- After a task, before the commit: "Explain each point in more detail so that I understand it."
  Claude's report is short and uses its own terms (`dismissTo`, `key`, `setState` in `useEffect`). If you come
  from web development, ask for a plain explanation of every point: Claude explains with simple examples
  (screens as a stack of sheets, `key` as a passport of a screen part). You approve only what you understand.
- Write postponed decisions into the step text in CLAUDE.md: Claude plans from it. In step 3 we decided
  "the chosen city is not saved yet, saving comes in step 4", but the step 4 text said only "°C or °F, saved
  on the phone", and Claude's plan followed that text. Two questions during the plan review brought the missing
  parts back: "Only degrees, or wind speed too?" and "What happens with the default city?". Read the plan
  and ask about anything that seems to be missing.
