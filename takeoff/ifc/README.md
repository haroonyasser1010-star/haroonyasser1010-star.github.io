# web-ifc (unmodified)

`web-ifc-api.js` and `web-ifc.wasm` are the unmodified files from the npm package `web-ifc` 0.0.81,
by That Open Company, licensed under the Mozilla Public License 2.0 (see `LICENSE-web-ifc.md`).
Source: https://github.com/ThatOpen/engine_web-ifc

Hasr loads them only when the user taps Upload IFC. The IFC file is read in the browser and is not uploaded.
The Hasr code that calls them is in `app-ifc.html` (search for `hasrReadIfcWalls`).
