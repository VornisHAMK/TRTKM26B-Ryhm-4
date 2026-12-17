# TRTKM26B-Ryhm-4 – Pyöräpiste

Pyöräpiste on ryhmätyönä toteutettu kuvitteellisen
polkupyöräliikkeen responsiivinen verkkosivusto.

## Sivuston sisältö

- Etusivu
- Tuotteet
- Yritys
- Yhteystiedot

## Käytetyt tekniikat

- HTML5
- CSS
- Bootstrap 6.0.0-alpha.2
- JavaScript
- Git ja GitHub
- GitHub Pages
- Figma
- Visual Studio Code

## Tekninen toteutus

Sivustolla hyödynnetään Bootstrapin responsiivista
ruudukkojärjestelmää, korttikomponentteja ja apuluokkia.
Ulkoasua täydennetään omilla CSS-tiedostoilla.

CSS-tiedostot on jaettu sivukohtaisiin ja yhteisiin
tyylitiedostoihin koodin luettavuuden ja ylläpidettävyyden
parantamiseksi.

Navigaatio ja footer ovat yhteisiä HTML-komponentteja,
jotka ladataan sivuille JavaScriptin avulla. Näin niiden
sisältöä voidaan päivittää keskitetysti.

## Tiedostorakenne

```
TRTKM26B-Ryhm-4/
├── css/
│   ├── styles.css
│   ├── nav.css
│   ├── footer.css
│   ├── etusivu.css
│   ├── tuotteet.css
│   ├── yritys.css
│   └── yhteystiedot.css
├── images/
├── index.html
├── tuotteet.html
├── yritys.html
├── yhteystiedot.html
├── nav.html
├── footer.html
├── script.js
└── README.md
```

## Responsiivisuus

Sivuston toteutuksessa on huomioitu tietokoneet,
tabletit ja mobiililaitteet.

Responsiivisuus toteutetaan Bootstrapin avulla sekä
tarvittaessa CSS:n media query -määrityksillä.

## Sivuston käyttäminen

Sivusto voidaan avata paikallisesti Visual Studio Coden
Live Server -laajennuksella.

Julkaistu verkkosivusto:

[Pyöräpiste](https://vornishamk.github.io/TRTKM26B-Ryhm-4/)

## Projektityöskentely

Sivuston ulkoasu on suunniteltu Figmassa.
Ryhmätyöskentelyssä ja versionhallinnassa hyödynnetään
Gitiä ja GitHubia.

## Projektin tarkoitus

Sivusto on staattinen käyttöliittymätoteutus, jota voidaan
hyödyntää myöhemmin Web-ohjelmointi-opintojaksolla
dynaamisen verkkosivuston pohjana.

Tässä projektissa ei toteuteta tietokantaa,
tietokantayhteyttä eikä verkkokaupan varsinaisia
ostotoiminnallisuuksia.