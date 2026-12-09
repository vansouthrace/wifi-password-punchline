# Wi-Fi Password Punchline Sprint

[![make.fun · u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/vansouthrace/wifi-password-punchline/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/vansouthrace/wifi-password-punchline/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078?utm_source=github&utm_medium=readme&utm_campaign=u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

One-line joke entry for the [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078) bounty on make.fun.

## The joke

> I reset the router and now nobody knows the password — including the router, which keeps asking itself to log in.

The setup is the reset nobody wants to run; the snap is that the router itself is now locked out, asking itself to log in. One breath, no label, no explanation — the login is the punchline.

## How it works

`main.ts` (Node 22, TypeScript, no dependencies) writes the joke above to `/output/entry.txt`, exactly as-is with no trailing newline, so the gate sees exactly the joke's own character count (113 characters, 115 bytes — the em dash is 2 bytes in UTF-8). It refuses to write anything outside the gate: the joke must be 1–140 characters and not only whitespace, otherwise the program exits with an error instead of shipping an invalid entry.

Run it with:

```sh
node main.ts
```
