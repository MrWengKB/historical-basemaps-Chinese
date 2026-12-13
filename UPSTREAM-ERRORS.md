# Possible labeling errors in historical-basemaps

Found while building Chinese–English place names for every map in
[aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps)
(checked against the files as of commit `2bc211e`). Only `NAME` / `SUBJECTO` / `PARTOF`
labels were reviewed, not border accuracy in general.

**Coverage:** East, Southeast, South and Central Asia were checked map by map. The rest of
the world got one pass over every label and the years it appears in, looking for
anachronisms and misspellings. Native American and Aboriginal Australian group names
(mostly from Native Land) were checked for spelling only.

The fork [MrWengKB/historical-basemaps-Chinese](https://github.com/MrWengKB/historical-basemaps-Chinese) has already relabeled the confirmed cases (no coordinates changed). See its `CHANGES.md` for the exact list.

Sections 1 and 2 were checked against English Wikipedia on 2026-12-13.

Years are map years: `world_bc400.geojson` = -400, `world_1279.geojson` = 1279, and so on.

---

## 1. Wrong polity for the year (confirmed)

Each entry rests on a well-established date given in the linked English Wikipedia article.

| Map | Label (NAME) | Problem | Suggested label | Reference |
|---|---|---|---|---|
| -400 | `Proto-Thai cultures` | The polygon is in North China (lon 103–127, lat 34–44), north of Yan and Zhao. Proto-Tai peoples lived in South China (Lingnan / Southwest). c. 400 BCE this steppe belt was held by the Linhu and Loufan (Ordos, northern Shanxi) and the Donghu (north of Yan). The Xiongnu are first recorded in 318 BCE. The polygon's southern part also overlaps the Zhou states (see section 4). | `Northern Rong-Di tribes (Linhu, Loufan, Donghu)` | [Linhu](https://en.wikipedia.org/wiki/Linhu), [Loufan](https://en.wikipedia.org/wiki/Loufan), [Donghu people](https://en.wikipedia.org/wiki/Donghu_people), [Tai peoples](https://en.wikipedia.org/wiki/Tai_peoples) |
| -400 | `Xiongnu` | The Xiongnu are first recorded in 318 BCE and became a power under Modu Chanyu (r. 209–174 BCE). The same area is `Proto-Altaic pastoralists` on the -500 map and unlabeled on -323 and -300, so -400 is inconsistent. (Archaeologically this is the Slab Grave culture.) | `Proto-Altaic pastoralists` | [Xiongnu](https://en.wikipedia.org/wiki/Xiongnu), [Slab Grave culture](https://en.wikipedia.org/wiki/Slab-grave_culture) |
| 500 | `Jin Empire` | The Jin dynasty ended in 420. The southern Chinese polygon in 500 is Southern Qi (479–502). | `Southern Qi` | [Jin dynasty (266–420)](https://en.wikipedia.org/wiki/Jin_dynasty_(266%E2%80%93420)), [Southern Qi](https://en.wikipedia.org/wiki/Southern_Qi) |
| 700 | `Sui Empire` | The Sui ended in 618. China in 700 is Tang. | `Tang Empire` | [Sui dynasty](https://en.wikipedia.org/wiki/Sui_dynasty) |
| 700 | `Paekche` | Baekje fell in 660. Its former territory is Silla's. | `Silla` | [Baekje](https://en.wikipedia.org/wiki/Baekje) |
| 700 | `Koguryo` | Goguryeo fell in 668. | Balhae (from 698) or Tang; see section 4 | [Goguryeo](https://en.wikipedia.org/wiki/Goguryeo) |
| 900 | `Tibetan Empire` | The Tibetan Empire collapsed in 842 (Era of Fragmentation). | `Tibet` | [Tibetan Empire](https://en.wikipedia.org/wiki/Tibetan_Empire) |
| 1000, 1100 | `Korea` | Goryeo period (918–1392). The upstream data already uses `Goryeo` in 1200. | `Goryeo` | [Goryeo](https://en.wikipedia.org/wiki/Goryeo) |
| 1000–1200 | `Nan Chao` | Nanzhao ended in 902. This is the Dali Kingdom (937–1253). | `Dali Kingdom` | [Nanzhao](https://en.wikipedia.org/wiki/Nanzhao), [Dali Kingdom](https://en.wikipedia.org/wiki/Dali_Kingdom) |
| 1200 | `Liao` | The Liao fell in 1125. North China in 1200 is the Jurchen Jin dynasty (1115–1234). This polygon is in North China (centroid ≈122°E, 41°N). A Central Asian one would instead be the Qara Khitai (Western Liao, to 1218). | `Jin (Jurchen)` | [Liao dynasty](https://en.wikipedia.org/wiki/Liao_dynasty), [Jin dynasty (1115–1234)](https://en.wikipedia.org/wiki/Jin_dynasty_(1115%E2%80%931234)) |
| 1200 | `Imperial Japan (Fujiwara)` | The Kamakura shogunate began in 1185. | `Japan (Kamakura)` | [Kamakura shogunate](https://en.wikipedia.org/wiki/Kamakura_shogunate) |
| 1279, 1300 | `Kediri` | Kediri ended in 1222. East Java is Singhasari (1222–1292), then Majapahit (1293–). | 1279: `Singhasari`. 1300: `Majapahit`. | [Kediri Kingdom](https://en.wikipedia.org/wiki/Kediri_Kingdom), [Majapahit](https://en.wikipedia.org/wiki/Majapahit) |
| 1400 | `Kediri` | As above. | `Majapahit` | same |
| 1400 | `Great Khanate` (SUBJECTO `Mongol Empire`) | Covers all of China (lon 81–141), but the Yuan was driven from China in 1368. | Ming for China, Northern Yuan for Mongolia (needs a split) | [Yuan dynasty](https://en.wikipedia.org/wiki/Yuan_dynasty), [Northern Yuan](https://en.wikipedia.org/wiki/Northern_Yuan) |
| 1400 | `Shogun Japan (Kamakura)` | The Kamakura shogunate ended in 1333. Muromachi (Ashikaga) shogunate from 1336. | `Japan (Muromachi)` | [Kamakura shogunate](https://en.wikipedia.org/wiki/Kamakura_shogunate) |
| 1400 | `Pagan` | The Pagan Kingdom fell in 1287 (Mongol invasion; the last king, Kyawswa, was deposed in 1297). | Ava / Burmese kingdoms | [Pagan Kingdom](https://en.wikipedia.org/wiki/Pagan_Kingdom) |
| 1700 | `Post-Ming Warlords` | The Southern Ming ended in 1662 and the Revolt of the Three Feudatories in 1681. | Qing (`Manchu Empire`) | [Southern Ming](https://en.wikipedia.org/wiki/Southern_Ming), [Revolt of the Three Feudatories](https://en.wikipedia.org/wiki/Revolt_of_the_Three_Feudatories) |
| 1700 | `Dutch Formosa` | Dutch rule ended in 1662, and Taiwan was annexed by the Qing in 1683. | Qing (`Manchu Empire`) | [Dutch Formosa](https://en.wikipedia.org/wiki/Dutch_Formosa) |
| 1914 | `Manchu Empire` | The Qing ended in February 1912. | `Republic of China` | [Qing dynasty](https://en.wikipedia.org/wiki/Qing_dynasty) |
| 1920 | `USSR` | The USSR was founded on 30 December 1922. | `Soviet Russia (RSFSR)` | [Soviet Union](https://en.wikipedia.org/wiki/Soviet_Union) |
| 1930 | `White Russia` | The polygon covers the whole USSR (lon 26–180 plus the Arctic, lat 35–78), and the 1930 map has no other `USSR` feature. | `USSR` | geometry of world_1930.geojson |
| 1930 | `Far Eastern SSR` | The Far Eastern Republic merged into Soviet Russia in November 1922. | `USSR` | [Far Eastern Republic](https://en.wikipedia.org/wiki/Far_Eastern_Republic) |
| -700 | `Kingdom of David and Solomon` | The united monarchy is dated c. 1047–930 BCE. | Kingdoms of Israel and Judah (Israel fell to Assyria in 722 BCE) | [Kingdom of Israel (united monarchy)](https://en.wikipedia.org/wiki/Kingdom_of_Israel_(united_monarchy)) |
| -700 | `Hittites` | The Hittite Empire collapsed c. 1180 BCE. | Neo-Hittite states, though most were absorbed by Assyria in 722–705 BCE, so `Assyria` may fit better | [Hittites](https://en.wikipedia.org/wiki/Hittites) |
| 700 | `Sasanian Empire`, `Sasanian dependencies` | The Sasanian Empire fell in 651. | `Umayyad Caliphate` | [Sasanian Empire](https://en.wikipedia.org/wiki/Sasanian_Empire) |
| 1200 | `Fatimid Caliphate` | Ended in 1171. Egypt in 1200 is Ayyubid. | `Ayyubid Sultanate` | [Fatimid Caliphate](https://en.wikipedia.org/wiki/Fatimid_Caliphate) |
| 1200 | `Buyid dynasty`, `Buwayhid Emirates` | The Buyids ended in 1062. | (successor varies by area) | [Buyid dynasty](https://en.wikipedia.org/wiki/Buyid_dynasty) |
| 1279–1400 | `Bulgar Khanate` (Volga) | Volga Bulgaria was conquered by the Mongols in 1236. | `Golden Horde` | [Volga Bulgaria](https://en.wikipedia.org/wiki/Volga_Bulgaria) |
| 1279, 1300 | `Seljuk Caliphate` | The Seljuks were sultans, never caliphs. In Anatolia this is the Sultanate of Rum (to 1308). | `Sultanate of Rum` | [Sultanate of Rum](https://en.wikipedia.org/wiki/Sultanate_of_Rum) |
| 1650–1783 | `Austrian Empire` | The Austrian Empire was proclaimed in 1804. | `Habsburg Monarchy` | [Austrian Empire](https://en.wikipedia.org/wiki/Austrian_Empire) |
| 1800 | `Austrian Netherlands` | Annexed by France in 1795. | `France` | [Austrian Netherlands](https://en.wikipedia.org/wiki/Austrian_Netherlands) |
| 1871–1880 | `Kingdom of Brazil` | Empire of Brazil, 1822–1889. | `Empire of Brazil` | [Empire of Brazil](https://en.wikipedia.org/wiki/Empire_of_Brazil) |
| 1492 | `Kō Hawaiʻi Paeʻāina (Hawaiian Kingdom)` | The kingdom was unified in 1795. | Hawaiian chiefdoms | [Hawaiian Kingdom](https://en.wikipedia.org/wiki/Hawaiian_Kingdom) |
| 1492 | `Seminole Tribe of Florida (… Reservation)` ×5 | Modern reservations (20th century) on the 1492 map. The Seminole formed in the 18th century. | Remove, or use pre-contact peoples | [Seminole](https://en.wikipedia.org/wiki/Seminole) |
| 1300, 1400 | `Chola Empire` | The Chola dynasty ended in 1279. | (see section 1b) | [Chola dynasty](https://en.wikipedia.org/wiki/Chola_dynasty) |
| -100 | `Mauryan Empire` | Ended c. 185 BCE. | (see section 1b) | [Maurya Empire](https://en.wikipedia.org/wiki/Maurya_Empire) |
| -100 | `Kushan Empire` | The Kushan Empire dates from c. 30 CE. | (see section 1b) | [Kushan Empire](https://en.wikipedia.org/wiki/Kushan_Empire) |
| 300, 400 | `Satavahanihara` | The Satavahanas ended in the early 3rd century. | (see section 1b) | [Satavahana dynasty](https://en.wikipedia.org/wiki/Satavahana_dynasty) |
| 1100 | `Kingdom of Sukhotai` | The Sukhothai Kingdom was founded c. 1238. | (see section 1b) | [Sukhothai Kingdom](https://en.wikipedia.org/wiki/Sukhothai_Kingdom) |

### 1b. Needs verification

The date problem is likely, but the right replacement, or whether the label is wrong at all, needs a closer look.

| Map | Label | Concern |
|---|---|---|
| 1279, 1300 | `Great Khanate` | Conventionally the Yuan dynasty (from 1271). This is a naming convention, not an error. |
| 1492, 1500 | `Chagatai Khanate` | The polygon spans lon 65–141 and its centroid is in Mongolia (Northern Yuan territory). It probably needs a split. |
| 1650, 1700 | `central Asian khanates` | The centroid is in Mongolia (≈117°E, 50°N). Khalkha Mongols? |
| 1400 | `Srivijaya Empire` | Srivijaya had declined by the 13th–14th century. Its successor in 1400 varies by area. |
| 1300, 1400 | `Chola Empire`, -100 `Mauryan Empire` / `Kushan Empire`, 300/400 `Satavahanihara`, 1100 `Kingdom of Sukhotai` | The dates are confirmed (see above), but the correct replacement label depends on the area the polygon covers. |
| 700 | `Teotihuacan` | The city was sacked c. 550 and abandoned c. 750, so the label is borderline for 700. |
| 1650–1800 | `Songhai` | The Songhai Empire fell in 1591, but the Dendi rump kingdom (in present-day Niger) lasted to 1901. The label is fine if the polygon is Dendi. |
| -300 | `Italy` | Anachronistic, but Rome did not yet control all of Italy, so `Roman Republic` is not a clean replacement either. Rome and its allies? |
| 1650–1800 | `Belize` | British Honduras only from 1862. Earlier: the British Bay of Honduras settlement / Spanish claim. |
| 1945 | `Burkina Faso` | Modern name (1984), but French Upper Volta was dissolved from 5 Sep 1932 to 4 Sep 1947 (split among Ivory Coast, French Sudan and Niger). In 1945 this area should be part of those colonies. |
| 500 | `Western Roman Empire` | The WRE ended in 476, but the 500 polygon lies in south-west Britain (lon −5.8 to −2), so it may be meant as sub-Roman Britain. |
| 1400 | `Seljuk Caliphate` | The Sultanate of Rum was gone by 1308. The successor depends on the polygon (Ottoman? Karamanids?). |
| 1000 | `Denmark-Norway` | The union dates from 1380 (personal union) / 1524. Check whether the polygon should be split. |
| -1500 | `Kingdom of David and Solomon` | Too early (c. 1047–930 BCE). Canaanite city-states? |
| -5000 | `Elam` | Elam is usually dated from c. 3200 BCE. Earlier Susiana cultures? |
| 1492–1880 | `Papua New Guinea` | A modern name (1975), and there were no colonies before 1884. Suggest "New Guinea peoples". |
| 1815 | `Somalia` | A modern name. Somali sultanates? |

## 2. Modern country names used for colonial-era maps (confirmed)

Renaming dates are on each country's English Wikipedia page.

| Map | Label | Suggested label |
|---|---|---|
| 1920, 1930 | `Ghana` | `Gold Coast` |
| 1920, 1930 | `Zambia` | `Northern Rhodesia` |
| 1920, 1930 | `Zimbabwe` | `Southern Rhodesia` |
| 1914–1938 | `Malawi` | `Nyasaland` |
| 1914–1960 | `Botswana` | `Bechuanaland` |
| 1914–1960 | `Lesotho` | `Basutoland` |
| 1920–1960 | `Tanzania, United Republic of` | `Tanganyika` |
| 1960 | `Burkina Faso` | `Upper Volta` (1945: see section 1b) |
| 1945, 1960 | `Benin` | `Dahomey` |
| 1945, 1960 | `Namibia` | `South West Africa` |
| 1945 | `Mali` | `French Sudan` |
| 1920–1938, 1960 | `Guinea-Bissau` | `Portuguese Guinea` |
| 1920–1945 | `Sudan` | `Anglo-Egyptian Sudan` |
| 1945, 1960, 2000–2012 | `Zaire` | 1945: `Belgian Congo`. 1960: `Congo (Léopoldville)`. 2000+: `DR Congo` (renamed 1997). 1994 is correct. |
| 1920, 1930 | `Zaire (Belgium)` | `Belgian Congo` |
| 1938, 1945 | `Israel` | `Mandatory Palestine` |
| 1945 | `Jordan` | `Transjordan` |
| 1945, 1960 | `United Arab Emirates` | `Trucial States` |
| 1920, 1930 | `Iran` | `Persia` (renamed 1935) |
| 1920–1945 | `Malaysia` | `British Malaya`. The polygon also includes northern Borneo, which should be `Sarawak` / `British North Borneo`. |
| 1871–1945 | `Belize` | `British Honduras` (from 1862; for 1650–1800 see section 1b) |
| 1914–1960 | `Guyana` | `British Guiana` |
| 1715, 1783, 1800 | `United Kingdom` | `Kingdom of Great Britain` (UK from 1 January 1801) |
| 1930 | `United Kingdom of Great Britain and Ireland` | `… and Northern Ireland` (name from the Royal and Parliamentary Titles Act 1927) |

## 3. Misspellings, encoding errors and junk values

| Label as in data | Map(s) | Should be |
|---|---|---|
| `Arag�n` | — | `Aragón` (broken encoding) |
| `Monte Alb?n`, `Monte Alb�n`, `Monte Albàn` | several | `Monte Albán` |
| `Teotihuac�n`, `Teotihuacàn` | several | `Teotihuacán` |
| `M?ori` | 1871–1878 | `Māori` |
| `Scottalnd`, `Scottland` | | `Scotland` |
| `Anglo-Egyption Sudan` | | `Anglo-Egyptian Sudan` |
| `Danemark` | | `Denmark` |
| `Neterlands` | | `Netherlands` |
| `Burgandy` | 1000–1200 | `Burgundy` |
| `Britany` | 800–1530 | `Brittany` |
| `Nothumbria` | | `Northumbria` |
| `Dutchy of Benevento` | | `Duchy of Benevento` |
| `Sultinate of Zanzibar` | 1871–1878 | `Sultanate of Zanzibar` |
| `Celltic Hallsatt culture` | | `Celtic Hallstatt culture` |
| `Cyraneica (UK Lybia)`, `Tripolitana (UK Lybia)`, `Fezzan (Frech Lybia)` | 1945 | `Cyrenaica (UK Libya)`, `Tripolitania (UK Libya)`, `Fezzan (French Libya)` |
| `Ethiopian HIghland Peoples`, `HIghland Mesolithic Hunter-Foragers` | | fix capitalisation |
| `Prot-Altaic Proto-Altaic pastoralists` | | `Proto-Altaic pastoralists` |
| `Zhoa`, `Zhow states` | -1500…-700, -323/-300 | `Zhou`, `Zhou states` |
| `Silia` | 800 | `Silla` |
| `Dakapeng culture` | -5000…-2000 | `Dapenkeng culture` |
| `Harapunchai` | 1200 | `Haripunchai` (also spelled `Haripunjaya` elsewhere) |
| `Kingdom of Sukhotai` | 1100 | `Sukhothai` |
| `Satavahanihara` | -1…400 | `Satavahana Empire` |
| `Klachuris` | 1100 | `Kalachuris` |
| `Peshemegs` | 1000 | `Pechenegs` |
| `Bukara Khanate`, `Bokhara Khanate` | 1530, 1878–1880 | `Bukhara Khanate` |
| `Quazaq Khanate` | 1530–1715 | `Kazakh Khanate` |
| `Kwarezm` | 700 | `Khwarezm` |
| `Mascat`, `Maskat` | -1, 1100 | `Muscat` |
| `Rajastan` | | `Rajasthan` |
| `Byelarus` | 1994+ | `Belarus` |
| `Cimerians` | | `Cimmerians` |
| `Turcik tribes` | | `Turkic tribes` |
| `Turingians` | 500 | `Thuringians` |
| `Plateau fichers and hunter gatherers` | | `Plateau fishers and hunter-gatherers` |
| `Volga-Kamm` | -5000 | `Volga-Kama` |
| `Walbis Bay` | 1938 | `Walvis Bay` |
| `Austria Hungary` | 1871–1900 | `Austria-Hungary` |
| `Boethuk` | 1000–1200 | `Beothuk` |
| `Cherookee`, `Illinnois`, `Hopie`, `Winebago`, `Tlinoit`, `Luisiana` | | `Cherokee`, `Illinois`, `Hopi`, `Winnebago`, `Tlingit`, `Louisiana` |
| `[Gáuigú (Kiowa)` | | stray `[` |
| French or Spanish forms mixed into English labels: `Abdelouadides`, `Merinides` (1279), `Bantou`, `Sarmates` (-100), `Samoyèdes` (700), `Irlanda`, `Castilla` / `Castille`, `Etrurians` (-500, -400) | | `Zayyanids`, `Marinids`, `Bantu`, `Sarmatians`, `Samoyeds`, `Ireland`, `Castile`, `Etruscans` |
| Duplicates that differ only in case or spelling: `Hindu Kingdoms` / `Hindu kingdoms`, `Chinese Warlords` / `Chinese warlords`, `Nan Chao` / `Nan-Zhao`, `Golconda` / `Golkonda`, `Bosporan` / `Bosporian Kingdom`, `Sami` / `Sámi` / `Saami` / `Samis` | | pick one |
| Wrong titles: `Hafsid Caliphate`, `Zayyanid Caliphate`, `Wattasid Caliphate`, `Idrisid Caliphate` | | These were sultanates / emirates / dynasties, not caliphates. |
| Junk values: NAME `?` (-200); SUBJECTO `1` (100), `3` (1783); PARTOF `true` (100); whitespace-only NAME (-5000, 700, 1815); empty NAME (1994–2012) | | fill in or remove |

## 4. Stale borders (label is right but the geometry is not updated)

- -400: the `Proto-Thai cultures` polygon extends south to lat 34 and overlaps the Zhou states.
- 700: Baekje and Goguryeo polygons still drawn after 660/668. The peninsula should be Unified Silla plus Balhae.
- 1400: the whole Yuan extent is still drawn as one Mongol polygon over China.
- 1492/1500: Mongolia is merged into the Chagatai Khanate polygon.
- 1650/1700: South China is still split off as "Post-Ming Warlords" in 1700.
- 1914: China is still the Qing ("Manchu Empire") outline.
- 1930: the Far Eastern SSR polygon still exists.

## 5. Index file

`index.json` does not list `world_1871`, `world_1872`, `world_1873`, `world_1879` or `world_2012`, although those files exist in `geojson/`.
