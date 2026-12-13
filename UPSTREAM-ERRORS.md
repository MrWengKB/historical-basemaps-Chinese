# Possible labeling errors in historical-basemaps

Found while building Chinese–English place names for every map in
[aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps)
(checked against the files as of commit `2bc211e`). Only `NAME` / `SUBJECTO` / `PARTOF`
labels were reviewed, not border accuracy in general.

**Coverage:** East, Southeast, South and Central Asia were checked map by map. The rest of
the world got one pass over every label and the years it appears in, looking for
anachronisms and misspellings. Native American and Aboriginal Australian group names
(mostly from Native Land) were checked for spelling only.

Years are map years: `world_bc400.geojson` = -400, `world_1279.geojson` = 1279, and so on.

---

## 1. Wrong polity for the year or place (label contradicts the geometry or the date)

| Map | Label (NAME) | Problem | Suggested label |
|---|---|---|---|
| -400 | `Proto-Thai cultures` | Polygon covers North China (lon 103–127, lat 34–44), overlapping the Zhou states. Tai cultures were in South China / SE Asia. | Northern Zhou states (Yan, Zhao) / Donghu, or move the polygon south |
| 500 | `Jin Empire` | The Jin dynasty ended in 420. The southern Chinese polygon in 500 is Southern Qi. | `Southern Qi` |
| 700 | `Sui Empire` | Sui ended in 618. All of China in 700 is Tang. | `Tang Empire` |
| 700 | `Paekche`, `Koguryo` | Baekje fell in 660 and Goguryeo in 668. In 700 the peninsula is Unified Silla, and the north is Balhae (from 698). | `Silla`, `Balhae` (geometry also needs updating) |
| 900 | `Tibetan Empire` | The Tibetan Empire collapsed c. 842. | `Tibet` / Tibetan principalities |
| 1000, 1100 | `Korea` | Goryeo period (918–1392). | `Goryeo` |
| 1000–1200 | `Nan Chao` | Nanzhao ended in 902. This is the Dali Kingdom (937–1253). | `Dali Kingdom` |
| 1100 | `Kingdom of Sukhotai` | Sukhothai was founded c. 1238. | Khmer Empire / Lavo, or Mon states |
| 1200 | `Liao` | Liao fell in 1125. North China in 1200 is the Jurchen Jin dynasty. | `Jin (Jurchen)` |
| 1200 | `Imperial Japan (Fujiwara)` | The Kamakura shogunate began in 1185/1192. | `Japan (Kamakura)` |
| 1200 | `Buyid dynasty`, `Buwayhid Emirates` | The Buyids ended in 1062. | Ghurids / Khwarazmians / Abbasids as applicable |
| 1279, 1300 | `Great Khanate` | Conventionally the Yuan dynasty (1271–1368). | `Yuan dynasty` |
| 1279–1400 | `Kediri` | Kediri ended in 1222. Java is Singhasari, then Majapahit (1293–). | `Singhasari` (1279), `Majapahit` (1300, 1400) |
| 1300, 1400 | `Chola Empire` | The Chola dynasty ended in 1279. | Pandya / Vijayanagara / Delhi Sultanate as applicable |
| 1400 | `Great Khanate` (SUBJECTO `Mongol Empire`) | Covers all of China (lon 81–141), but the Yuan fell in 1368. China in 1400 is Ming. Mongolia is the Northern Yuan. | `Ming Empire` for China, `Northern Yuan` for Mongolia |
| 1400 | `Shogun Japan (Kamakura)` | Kamakura ended in 1333. | `Japan (Muromachi)` |
| 1400 | `Pagan` | Pagan fell in 1297. | `Ava` / Burmese kingdoms |
| 1400 | `Srivijaya Empire` | Srivijaya had collapsed by the late 13th–14th century. | `Majapahit` / Malay sultanates |
| 1492, 1500 | `Chagatai Khanate` | The polygon spans Central Asia to lon 141 and its centroid is in Mongolia. Mongolia is the Northern Yuan. | Split: `Northern Yuan` and `Moghulistan` (Eastern Chagatai) |
| 1650, 1700 | `central Asian khanates` | Centroid is in Mongolia (≈117°E, 50°N). | `Mongol khanates (Khalkha)` |
| 1700 | `Post-Ming Warlords` | The Southern Ming and the Three Feudatories were gone by 1681–1683. | `Qing Empire` |
| 1700 | `Dutch Formosa` | Dutch rule ended in 1662, and Taiwan was Qing from 1683. | `Qing Empire` |
| 1914 | `Manchu Empire` | The Qing ended in 1912. | `Republic of China` |
| 1930 | `White Russia` | The polygon covers the whole USSR (lon 26–180). | `USSR` |
| 1930 | `Far Eastern SSR` | Merged into Soviet Russia in 1922. | `USSR` |
| 1920 | `USSR` | The USSR was founded in December 1922. | `Soviet Russia (RSFSR)` |
| -1500, -700 | `Kingdom of David and Solomon` | The united monarchy is c. 1000–930 BCE. | -1500: Canaanite city-states. -700: `Kingdom of Judah` (Israel fell in 722). |
| -700 | `Hittites` | The Hittite Empire collapsed c. 1180 BCE. | Neo-Hittite states / Assyria / Phrygia |
| -5000 | `Elam` | Elam is attested from c. 3200 BCE. | Susiana / pre-Elamite cultures |
| -300 | `Italy` | | `Roman Republic` |
| -100 | `Mauryan Empire` | Ended c. 185 BCE. | `Shunga Empire` / Indo-Greeks |
| -100 | `Kushan Empire` | Founded c. 30 CE. | Indo-Scythians / Yuezhi |
| 300, 400 | `Satavahanihara` | The Satavahanas ended c. 220 CE (and the name is misspelled, see section 3). | Vakatakas / Abhiras etc. |
| 500 | `Western Roman Empire` | Ended in 476. | `Odoacer's / Ostrogothic Kingdom` |
| 700 | `Sasanian Empire`, `Sasanian dependencies` | The Sasanians fell in 651. Persia is Umayyad in 700. | `Umayyad Caliphate` |
| 700 | `Teotihuacan` | Teotihuacan collapsed c. 550. | — |
| 1200 | `Fatimid Caliphate` | Ended in 1171. | `Ayyubid Sultanate` |
| 1279–1400 | `Bulgar Khanate` (Volga) | Volga Bulgaria was conquered by the Mongols in 1236. | `Golden Horde` |
| 1279–1400 | `Seljuk Caliphate` | The Seljuks were never a caliphate, and the Sultanate of Rum ended c. 1308. | `Sultanate of Rum` (1279, 1300). For 1400: Ottoman / Anatolian beyliks |
| 1650–1800 | `Songhai` | The Songhai Empire fell in 1591. | `Pashalik of Timbuktu (Arma)` / Dendi |
| 1650–1783 | `Austrian Empire` | Proclaimed in 1804. | `Habsburg Monarchy` |
| 1800 | `Austrian Netherlands` | Annexed by France in 1795. | `France` |
| 1000 | `Denmark-Norway` | The union dates from 1380/1524. | `Denmark`, `Norway` |
| 1871–1880 | `Kingdom of Brazil` | | `Empire of Brazil` |
| 1492 | `Kō Hawaiʻi Paeʻāina (Hawaiian Kingdom)` | The kingdom was unified in 1795. | Hawaiian chiefdoms |
| 1492 | `Seminole Tribe of Florida (… Reservation)` ×5 | Modern reservations shown on the 1492 map. | Calusa / Tequesta / Ais etc. |

## 2. Modern country names used for colonial-era maps

| Map | Label | Suggested label |
|---|---|---|
| 1920, 1930 | `Ghana` | `Gold Coast` |
| 1920, 1930 | `Zambia` | `Northern Rhodesia` |
| 1920, 1930 | `Zimbabwe` | `Southern Rhodesia` |
| 1914–1938 | `Malawi` | `Nyasaland` |
| 1914–1960 | `Botswana` | `Bechuanaland` |
| 1914–1960 | `Lesotho` | `Basutoland` |
| 1920–1960 | `Tanzania, United Republic of` | `Tanganyika` |
| 1945, 1960 | `Burkina Faso` | `Upper Volta` |
| 1945, 1960 | `Benin` | `Dahomey` |
| 1945, 1960 | `Namibia` | `South West Africa` |
| 1945 | `Mali` | `French Sudan` |
| 1920–1938, 1960 | `Guinea-Bissau` | `Portuguese Guinea` |
| 1920–1945 | `Sudan` | `Anglo-Egyptian Sudan` |
| 1945, 1960, 1994 | `Zaire` | 1945: `Belgian Congo`. 1960: `Congo (Léopoldville)`. 1994 is correct, but 2000+ should be `DR Congo`. |
| 1920, 1930 | `Zaire (Belgium)` | `Belgian Congo` |
| 1815 | `Somalia` | Somali sultanates |
| 1938, 1945 | `Israel` | `Mandatory Palestine` |
| 1945 | `Jordan` | `Transjordan` |
| 1945, 1960 | `United Arab Emirates` | `Trucial States` |
| 1920, 1930 | `Iran` | `Persia` (renamed 1935) |
| 1920–1945 | `Malaysia` | `British Malaya` |
| 1492–1880 | `Papua New Guinea` | New Guinea peoples / colonial names |
| 1650–1945 | `Belize` | `British Honduras` (1650: Maya / Spanish claim) |
| 1914–1960 | `Guyana` | `British Guiana` |
| 1715–1800 | `United Kingdom` | `Kingdom of Great Britain` (UK from 1801) |
| 1930 | `United Kingdom of Great Britain and Ireland` | `… and Northern Ireland` (from 1922) |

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

- 700: Baekje and Goguryeo polygons still drawn after 660/668. The peninsula should be Unified Silla plus Balhae.
- 1400: the whole Yuan extent is still drawn as one Mongol polygon over China.
- 1492/1500: Mongolia is merged into the Chagatai Khanate polygon.
- 1650/1700: South China is still split off as "Post-Ming Warlords" in 1700.
- 1914: China is still the Qing ("Manchu Empire") outline. Mongolia and Tibet are shown separately, which is fine for 1914.
- 1930: the Far Eastern SSR polygon still exists.

## 5. Index file

`index.json` does not list `world_1871`, `world_1872`, `world_1873`, `world_1879` or `world_2012`, although those files exist in `geojson/`.
