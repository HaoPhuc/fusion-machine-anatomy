# Working on this machine

- Write only in the slots: `config.js`, `data.js`, `machine.js`, `machine.css`, `checks/machine.js` and the two `SLOT` marks in `index.html`.
- Never edit `frame/`, the shared checks or `hub/render.mjs`. A fault there exists in every machine: fix it in the
  `fusion-machine-anatomy` skill, seal a new version, then bring it here with `checks/frame.mjs --update`.
- No invented data. Every value has a source id, `measured`, `photo`, `std`, `derived`, `assumed` or `awaiting`. `verify` marks a draft and fails `--release`.
- Commit, push and publish only when the user asks.
- After any change: run the checks in `README.md`, repack the offline copy, and look at the page on a desktop and a phone size.
