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
