# Changelog

## [Unreleased]

- **Maestro GO per M/E** (needs HotPunch protocol level 3, two-column Maestro): actions GO M/E 1 / GO M/E 2 (`/hotpunch/cue/next/me1`, `/hotpunch/cue/next/me2`), feedbacks "Maestro GO unavailable" / "GO M/E 1 unavailable" / "GO M/E 2 unavailable" (from `/hotpunch/state/avail/next`, `next_me1`, `next_me2`), presets GO M/E 1 / GO M/E 2 in the Maestro category. Older HotPunch ignores the two commands. OSC tables regenerated from HotPunch's schema.

## 1.3.0 - 2026-10-26

Placeholder buttons for the switcher pages HotPunch's Companion mixer protocol presses, and the first packaged build.

- **Manifest**: `manufacturer` field (required by `companion-module-build`; the package could not be built without it).
- **Switcher page placeholders**: labelled buttons (PVW CAM 17-20, PVW WHITE, PVW MP1, PVW MP2, for M/E 1 and M/E 2) at the positions HotPunch's Companion mixer protocol presses. They carry no actions: add your switcher module's action. The README has the page layout, generated from HotPunch's contract.
- **Development**: lint skips `pkg/`, the bundle written by `npm run build`.
- **CI**: GitHub actions on Node 24 (checkout v7, setup-node v7).
- **README**: the feedback table has a Meaning column, generated from HotPunch's OSC schema like the rest of the OSC reference.

## 1.2.0 - 2026-10-17

On/Off are always sent when HotPunch announces protocol level 2 (`/hotpunch/state/proto`, HotPunch with F5e): the mirror-state guard now applies only to older HotPunch. The announced level counts only while it keeps being heard (within 5 s), so an older HotPunch replacing a newer one on the same host gets the guard back.

## 1.1.0 - 2026-10-17

The On/Off modes and the per-port unsubscribe need a HotPunch newer than 0.5.0. With HotPunch 0.5.0 and earlier, On/Off rely on the live feedback (they are skipped when the state already is the requested one); see "Compatibility" in the README.

- **Mode On/Off** on Breakaway ALL / M/E 1 / M/E 2, Sync and Follow: On and Off set the state (sending it twice changes nothing), Toggle (the default, and what existing buttons keep doing) flips it.
- **Unsubscribe by port**: disabling one of two module instances on the same machine no longer stops the other's feedback. Changing the connection settings now unsubscribes the old port and IP, and the unsubscribe is really delivered before the socket closes (it used to be lost).
- **Colours** from HotPunch's palette: break is red (was orange), standby amber (was blue), playing / sync / follow green with dark text, as in the app.
- **README**: the OSC tables are generated from HotPunch's OSC schema.
- **Development**: lockfile, lint, tests, CI (policy documented in the README).

## 1.0.0

- First version: OSC remote control of HotPunch (transport, GO LIVE, END LIVE, breakaway, sync, cue next/previous, follow), boolean feedbacks, variables and presets.
