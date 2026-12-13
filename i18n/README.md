# Place-name translations / 地名中英对照

`place-names.json` and `place-names.csv` cover every polity/place name used in the
`NAME`, `SUBJECTO` and `PARTOF` properties of all `geojson/world_*.geojson` files
(3,066 distinct names).

- **key**: the name exactly as it appears in the GeoJSON (trim whitespace before lookup).
- **zh**: Chinese name, following zh.wikipedia conventions for historical polities
  (e.g. `Abbasid Caliphate` → 阿拔斯王朝, `Tufan Empire` → 吐蕃); peoples are
  rendered as transliteration + 人.
- **en**: display English. Usually identical to the key; obvious typos and broken
  encodings in the source data are corrected here (e.g. `Arag�n` → Aragón,
  `Scottalnd` → Scotland).

Usage (JS):

```js
const names = await (await fetch('i18n/place-names.json')).json();
const label = (raw, lang) => (names[raw?.trim()] || {})[lang] || raw;
```

`geojson/places.geojson` (archaeological sites) is not included yet.
