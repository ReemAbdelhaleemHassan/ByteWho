# ByteWho

An offline, Egyptian Arabic prototype for exploring household internet usage. Four fictional devices illustrate how a family can name devices, group them by person and understand gaps in a usage history.

**This is a simulator.** It does not connect to routers, measure real traffic, sign in to an ISP, or publish support tickets. Provider names are choices for future compatibility requests. They do not imply endorsement or tested support.

## Try it

1. Download the repository as a ZIP, extract it and open index.html in a modern browser. No server, account or installation is required.
2. Select two devices, give them different names and assign the same owner. Their combined usage appears below the device list.
3. Advance one reading. Switch to the interval view to see the 47 MiB increase.
4. Simulate a TV counter reset. The warning explains why the running total may now be a lower bound.
5. Open the second tab to describe a router model. The downloaded JSON stays on your device. Inspect every field before sharing it.

## How the numbers work

The demo interprets K, M and G as powers of 1024 and rounds only for display. A real adapter must confirm its units and distinguish local traffic from billable internet traffic.

If a meter rises from 100 to 125, the interval adds 25. If it falls from 125 to 3, only 3 units can be observed after the apparent reset. Traffic before the reset may be missing. A reset followed by rapid use can go undetected. Packet counts and instantaneous rates cannot establish a historical byte total. A difference from an ISP bill alone does not establish overcharging.

## Privacy

The page stores device nicknames and owner labels in browser storage under bytewho.demo.names. Anyone sharing the browser profile may see them. Use fictional names. Clear the page's local storage to remove labels. Reloading resets simulated counters. Browser storage availability for local files varies.

The page has no analytics, remote dependencies or network requests. The exported file contains only the schema version, untested status, manufacturer, model, provider, version, menu path and counter type. Free text may contain whatever you type. Never enter credentials, addresses, serial numbers or personal identifiers.

## Project files

- index.html contains the interface, CSS, synthetic readings and local export logic. English comments explain the state transitions.
- test.cjs runs the browser checks described below.
- CONTRIBUTING.md describes the evidence needed for a compatibility request.

## Run the checks

Use a development machine with Node.js, Microsoft Edge and Playwright available. In a local copy, install the test dependency with npm install --no-save --package-lock=false playwright and run node test.cjs. The demo itself requires none of these tools.

Tests cover widths of 375, 768 and 1366 pixels, label persistence, grouping, interval totals, resets, unit parsing, layout overflow and exported fields. These checks do not establish support for a physical router.
