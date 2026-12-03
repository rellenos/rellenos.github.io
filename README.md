# deiyx.cat

Portada del domini: llista de projectes, cadascun al seu subdomini.

- Es publica amb GitHub Pages des de la branca `main` (arrel). El fitxer `CNAME` diu el domini: `deiyx.cat`.
- DNS (Dinahosting): `deiyx.cat` amb registres A a 185.199.108.153, 185.199.109.153, 185.199.110.153 i
  185.199.111.153; `www` CNAME a `rellenos.github.io`; cada projecte, un CNAME propi (p. ex. `xarxa`).
- Per afegir un projecte: una targeta `.card` més a `index.html`.

## RulePanel

- `rulepanel/`: pàgina del joc; `rulepanel/descarrega/`: descàrrega directa dels APK, alternativa a itch.io i sense pagaments.
- Els APK són a `rulepanel/descarrega/<versió>/` (els de `D:\rp\itch\<versió>\apk`). Per publicar-ne una de nova: copia'ls en
  una carpeta nova i canvia a `rulepanel/descarrega/index.html` els enllaços, les mides, els SHA-256 (`sha256sum *.apk`),
  la versió i les novetats; i la versió a `rulepanel/index.html` i a la targeta de la portada. Cada fitxer ha de fer
  menys de 100 MB (límit de GitHub).
- Captures: `D:\rp\itch\<versió>\capturas\{dark,light}`, a `rulepanel/img/` amb el sufix del tema.

## Recursos i galeria (de l'antic deiyx, repo `rellenos/deiyx`)

- `recursos/`: la llista d'enllaços de l'antiga «weboteca», revisada (sense duplicats ni enllaços caiguts).
- `galeria/`: les imatges de l'antiga galeria en WebP (la secció SEAT 75 està amagada: les imatges són a `galeria/img/seat/`, fora de `data.js`) (màx. 1800 px, miniatures de 640 px a `t/`). Les dades i els
  títols són a `galeria/data.js`; per afegir una imatge, posa-la a `galeria/img/<secció>/` i a `t/`, i afegeix-la a
  `data.js` amb la mida. El pixel art porta `px: true` (es mostra amb píxels quadrats).
- `img/projectes/`: logos dels projectes de la secció Feina.
- `assets/site.css`: estil comú de les pàgines interiors.

## Camins de ferro (`ferrocarril/`)

Història del ferrocarril a Catalunya amb un control lliscant d'anys (1848–2026 i els projectes amb data prevista): cada tram, del color de la companyia
que n'era propietària aquell any: les primeres companyies, RENFE (1941), FGC (1979), Adif (2005). Més endavant, al seu subdomini.
On diverses línies comparteixen un tram es dibuixen en paral·lel. Els projectes (`planned: true`, amb `status`) surten en ratllat.

- `data.js`: companyies, estacions (WGS84), trams (obertura, tancament, electrificació, propietaris successius, font) i
  fites. Recopilat de fonts públiques (Viquipèdia, Trenscat, cronologies de la FCMAF); cada tram en porta la URL.
- Estacions d'avui (`halts` a cada tram): totes les de Rodalies, Renfe i FGC, tretes de l'índex GTFS de Xarxa i assignades al
  tram més proper; surten quan el tram és obert. L'interruptor «Totes les estacions» les amaga i deixa només les ciutats
  principals i els finals de línia (es recorda al dispositiu). Els noms es col·loquen on caben (dreta, esquerra, dalt, baix) per ordre
  d'importància; al mòbil, només les ciutats principals.
- `base.js`: el contorn de Catalunya projectat (generat a partir de `catalunya.geojson` de Xarxa).
- `schema.js`: el plànol esquemàtic: amplia les zones denses (sobretot Barcelona); cada línia passa per les estacions
  d'enllaç i per les que calen per seguir el recorregut real, amb trams a 0°/45°/90°; la resta d'estacions, al punt de la
  línia més proper. Catalunya és una silueta dibuixada a mà amb uns quants punts clau (Aran, Andorra, Cap de Creus, golf de Roses, deltes
  del Llobregat i de l'Ebre, frontera de Ponent), amb costats a 0°/45°/90°; la costa s'aparta mar endins fins que totes les
  estacions queden a terra. Fronteres terrestres en ratllat, mar en blau, territoris veïns en gris.
- `ferrocarril.js`: el visor (SVG, zoom i arrossegament, línia de temps, llegenda amb km per companyia, fitxa del tram).

## Barberà vota (`barbera-vota/`)

Totes les eleccions a Barberà del Vallès des del 1976 (municipals, Parlament, Congrés, Senat, europees i referèndums amb
el sí i el no, dataset dbhr-spf3), i les de la
Segona República amb vots per a Santa Maria de Barberà (Corts 1931 i 1936, Parlament 1932; dataset x8yr-e7bz i 782f-b47q): evolució
del vot per famílies de partits, detall de cada elecció (candidatures, regidors electes, alcaldes), participació.
Dades: Dades Obertes Catalunya («Processos electorals» tgns-3xuy, ntc4-rnwr, irrv-2mfc, xnfg-weec i l'historial
d'alcaldes 2v2p-vu4h), convertides a `data.js` amb un script (famílies de partits per sigles).

Cada elecció té la seva pàgina, `eleccio.html?id=M20231`. Hi ha la taula de resultats amb la variació respecte de
l'anterior i l'hemicicle dels escons (o un semicercle de vot quan no n'hi ha). També hi ha els regidors i alcaldes del
mandat, la comparació per famílies i els resultats per secció censal (`seccions.js`, del vot per seccions de ntc4-rnwr).
Des del 2015 hi ha un mapa de les 23 seccions amb el guanyador o el vot de cada candidatura. Els contorns surten de la
capa de seccions del Cens 2023 de l'INE (servei ArcGIS de ine.es) i són a `seccions-geo.js`, ja en camins SVG.
