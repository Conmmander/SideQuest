# SideQuest

## Description

SideQuest is an in-development mental health and social media app designed to push its users outside of their comfort zones while inspiring fun adventures.

## Installation

Ensure you have PNPM, an add on to NPM that is faster. It can be installed with
`npm -g pnpm`

Once you have PNPM, install dependencies with `pnpm install`.
If you have dependency version mismatch errors, run `npx expo install`

## Running

A .env file is necessary, contact Zack for this file.

Because auth is implemented, you must use a development build, not Expo Go.
To create a development build, run `npx expo run:android --device` or `npx expo run:ios --device`

After a development build has been created once, you can use `npx expo start`, however ensure it is using a development build and not Expo Go.

You only need to rebuild if packages are changed with PNPM.

## Running

**Step 1:** Clone the repository [https://github.com/conmmander/sidequest](https://github.com/conmmander/sidequest)

**Step 2:** Download the .env file (ensure it is named ".env" with the . ) and place it in the root of the project folder

**Step 3:** Install pnpm [https://pnpm.io/installation](https://pnpm.io/installation)

**Step 4:** Install JDK 21 LTS [https://www.oracle.com/java/technologies/downloads/#jdk21-windows](https://www.oracle.com/java/technologies/downloads/#jdk21-windows)

**Step 5:** Ensure pnpm and JDK are installed properly.

Run `java -version` and `pnpm -v`, you should see version numbers for both (21.0.2 and 10.6.5 or similar, respectively).

If this doesn't work, you likely need to update your PATH variables. Before doing that, quit your terminal and open a new one, that may fix it automatically. Otherwise, you may need to restart.

**Step 6:** In a terminal, in the root of the project folder, run:

```
pnpm install
```

**Step 7:** In a terminal, in the root of the project folder, run:

```
npx expo install --check
```

**Step 8:** Confirm project dependencies are installed properly. In a terminal, in the root of the project folder, run:

```
npx expo-doctor
```

It should pass 14/15 checks. If not, try Step 7 again.

**Step 9:** Follow this guide to set up your simulator.

- If on Windows, select the option "Android Emulator" and "Development Build".
- **IMPORTANT:** Disable the section "Build with Expo Application Services (EAS), we are building LOCALLY."
- If you have an Android phone, you can use that at your discretion.
- If on MacOS, you can do whatever your heart desires.

Guide: [https://docs.expo.dev/get-started/set-up-your-environment/](https://docs.expo.dev/get-started/set-up-your-environment/)

**Step 10:** Build the app. In a terminal, in the root of the project directory, run:

```
npx expo run:android
```

This will take a while on the first build.

You only need to create new builds when you add or remove packages using pnpm. If you have not modified the packages since the last build, you can simply use:

```
npx expo start
```

This is a lot quicker, but you need to make sure it is using a development build. In the terminal, it should say:

```
Using development build
```


