# ELTIK – web

Jednostránkový web firmy ELTIK (verejné osvetlenie, inteligentné prechody, káble a prípojky). Statický HTML/CSS/JS, hostovaný cez GitHub Pages.

## Štruktúra
```
index.html   – celá stránka (Domov, Služby, O nás, Realizácie, Kontakt)
style.css    – vzhľad (farba loga: #4169E1)
script.js    – mobilné menu, zvýraznenie aktívnej sekcie, animácie
img/         – logo a fotky (WebP)
```

## Zverejnenie (GitHub Pages)
Settings → Pages → Source: *Deploy from a branch* → Branch: `main`, priečinok `/ (root)` → Save.

## Treba doplniť
- [ ] E-mail v sekcii Kontakt (`index.html`, hľadať `TODO`)
- [ ] Reálne fotky do Fotogalérie v sekcii Realizácie
- [ ] Formulár: zaregistrovať na https://formspree.io a nahradiť `VAS_FORM_ID`
- [x] Vlastná doména: súbor `CNAME` (`eltik.sk`) pridaný
- [ ] DNS u registrátora nastaviť podľa [DOMENA.md](DOMENA.md)
