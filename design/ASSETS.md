# ASSETS — origin and licence of every asset

## Logo and icons
| File | Origin | Licence |
|---|---|---|
| src/assets/logo.svg | own work, generated with Gemini (P0-D) | own work |
| src/assets/icons/favicon.svg | own work, generated with Gemini (P0-D) | own work |

## Photos
Originals in `design/source/photos/`. Website versions in `src/assets/img/<name>-240|480|720|960|1440.webp`
were created with `scripts/make-images.py`: cropped to 3:2, resized, converted to WebP, metadata removed.
For CC BY-SA photos our modified versions are shared under the same licence.

| Name | Source (URL) | Author | Licence |
|---|---|---|---|
| mill-colonnade | https://commons.wikimedia.org/wiki/File:Karlovy_Vary_Mlynsk%C3%A1_Kolonada_Neoclassicism_I.jpg | Txllxt TxllxT | CC BY-SA 4.0, via Wikimedia Commons |
| market-colonnade | https://commons.wikimedia.org/wiki/File:Colonnade_in_Karlovy_Vary.jpg | Olga1969 | CC BY 4.0, via Wikimedia Commons |
| hot-spring | https://commons.wikimedia.org/wiki/File:Karlovy_Vary_V%C5%99%C3%ADdeln%C3%AD_kolon%C3%A1da_duben_2019_(2).jpg | Lubor Ferenc | CC BY-SA 4.0, via Wikimedia Commons |
| park-colonnade | https://commons.wikimedia.org/wiki/File:%D0%9A%D0%B0%D1%80%D0%BB%D0%BE%D0%B2%D1%96_%D0%92%D0%B0%D1%80%D0%B8._%D0%9F%D0%B0%D1%80%D0%BA%D0%BE%D0%B2%D0%B0_%D0%BA%D0%BE%D0%BB%D0%BE%D0%BD%D0%B0%D0%B4%D0%B0.jpg | СЕРП75ДНІПРО, CC BY-SA 4.0 | via Wikimedia Commons |
| diana-lookout | https://commons.wikimedia.org/wiki/File:Hotel_Imperial_08.jpg | Dobroš | CC BY-SA 4.0, via Wikimedia Commons |
| deer-jump | https://commons.wikimedia.org/wiki/File:Petersh%C3%B6he_Karlsbad_(42900314145).jpg | Rolf Dietrich Brecher from Germany | CC BY 2.0, via Wikimedia Commons |
| becher-museum | https://commons.wikimedia.org/wiki/File:Jan_Becher_Muzeum.jpg | Karlovarská Becherovka | CC BY-SA 3.0, via Wikimedia Commons |
| moser-glass | https://commons.wikimedia.org/wiki/File:Karlovy_Vary,_Moser,_28.jpg | Honza Groh (Jagro) | CC BY-SA 3.0, via Wikimedia Commons |
| old-town | https://commons.wikimedia.org/wiki/File:Karlovy_Vary_%C5%99eka_Tepl%C3%A1_%C4%8Dervenec_2026.jpg | Lubor Ferenc | CC BY 4.0, via Wikimedia Commons |
| concert-hall | https://commons.wikimedia.org/wiki/File:Karlsbad,_Theater_IMG_6454.JPG | Hedwig Storch | CC BY-SA 3.0, via Wikimedia Commons |
| spa-hotel | https://commons.wikimedia.org/wiki/File:Karlovy_Vary_Grandhotel_Pupp_prosinec_2019_(1).jpg | Lubor Ferenc | CC BY-SA 4.0, via Wikimedia Commons |
| forest-trail | https://commons.wikimedia.org/wiki/File:Karlovy_Vary_p%C5%99%C3%ADst%C5%99e%C5%A1ek_U_Libosadu_(04).jpg | Zorka Sojka | CC BY-SA 4.0, via Wikimedia Commons |

## Texts and data sources
- All texts in `src/data/*.json` were written in our own words with the help of AI (see AI-LOG.md, P0-C); no text was copied from other websites.
- Facts about sights (names, locations) were checked against the official website of the city: STATUTÁRNÍ MĚSTO KARLOVY VARY. Oficiální stránky města Karlovy Vary [online]. Available from: https://www.karlovyvary.cz [cit. 2026-12-06].
- Coordinates were checked on Google Maps.
- News and events are invented sample content for teaching purposes.
- Contacts of the info points: placeholders (+420 000 000 000, info@example.com).
- Key numbers on the home page:
  - 1370 — year Emperor Charles IV granted Karlovy Vary its town privileges. STATUTÁRNÍ MĚSTO KARLOVY VARY. [online]. Available from: https://www.karlovyvary.cz/en/history-of-karlovy-vary [cit. 2026-12-07].
  - 15 — healing mineral springs in the historic colonnades. STATUTÁRNÍ MĚSTO KARLOVY VARY. [online]. Available from: https://www.karlovyvary.cz/en/colonnades-and-springs [cit. 2026-12-07].
  - 73.4 °C — temperature of the hottest spring, the Vřídlo (Hot Spring) geyser. STATUTÁRNÍ MĚSTO KARLOVY VARY. [online]. Available from: https://www.karlovyvary.cz/en/hot-spring-vridlo [cit. 2026-12-07].
  - 2021 — year Karlovy Vary was inscribed on the UNESCO World Heritage List as one of the Great Spa Towns of Europe. STATUTÁRNÍ MĚSTO KARLOVY VARY. [online]. Available from: https://www.karlovyvary.cz/en/karlovy-vary-in-unesco [cit. 2026-12-07].

### Getting here page (P11)
All texts on `src/getting-here.html` are written in our own words. Facts were checked in these sources (ČSN ISO 690):

- STATUTORY CITY OF KARLOVY VARY. *Traffic in Karlovy Vary* [online]. Karlovy Vary: Statutární město Karlovy Vary [cit. 2026-12-06]. Available from: https://www.karlovyvary.cz/en/doprava — spa zone access for hotel guests, paid parking zones, EasyPark app.
- FROMMER'S. *Getting There — Karlovy Vary* [online]. [cit. 2026-12-06]. Available from: https://www.frommers.com/destinations/karlovy-vary/planning-a-trip — bus from Prague Florenc (about 2¼ h) to Dolní nádraží, slow train route from Prague, drive time.
- WIKIPEDIA CONTRIBUTORS. *D6 motorway (Czech Republic)* [online]. Wikipedia [cit. 2026-12-06]. Available from: https://en.wikipedia.org/wiki/D6_motorway_(Czech_Republic) — road route Prague – Karlovy Vary.


## Map
| File | Source | Author | Licence |
|---|---|---|---|
| src/assets/map/kv-centre-800.webp, kv-centre-1600.webp (original design/source/map/kv-centre-osm.png) | https://www.openstreetmap.org — export of the Karlovy Vary city centre (N 50.2340, S 50.2125, W 12.8340, E 12.9070), 2026-12-09 | © OpenStreetMap contributors | map data ODbL 1.0; map image CC BY-SA 2.0 |