# Pripojenie domény eltik.sk – návod pre IT

Web ELTIK beží na **GitHub Pages** z repozitára `jpochybova/Eltik.sk` (vetva `main`).
V repozitári je už súbor `CNAME` s doménou `eltik.sk`. Stačí nastaviť DNS u registrátora domény.

## 1. DNS záznamy (u registrátora / v DNS zóne eltik.sk)

Najprv **zmazať** existujúce A / AAAA / CNAME záznamy pre `@` a `www`, ktoré smerujú inam
(napr. na parkovaciu stránku registrátora). MX a TXT záznamy pre e-mail **nemeniť**.

| Typ   | Názov (host) | Hodnota                | TTL  |
|-------|--------------|------------------------|------|
| A     | @            | 185.199.108.153        | 3600 |
| A     | @            | 185.199.109.153        | 3600 |
| A     | @            | 185.199.110.153        | 3600 |
| A     | @            | 185.199.111.153        | 3600 |
| AAAA  | @            | 2606:50c0:8000::153    | 3600 |
| AAAA  | @            | 2606:50c0:8001::153    | 3600 |
| AAAA  | @            | 2606:50c0:8002::153    | 3600 |
| AAAA  | @            | 2606:50c0:8003::153    | 3600 |
| CNAME | www          | jpochybova.github.io.  | 3600 |

AAAA záznamy (IPv6) sú odporúčané, nie povinné.
`www.eltik.sk` sa automaticky presmeruje na `eltik.sk`.

## 2. Nastavenie na GitHube (robí majiteľ účtu jpochybova)

1. https://github.com/jpochybova/Eltik.sk/settings/pages
2. Source: *Deploy from a branch* → Branch `main`, priečinok `/ (root)` → **Save**
3. Custom domain: `eltik.sk` (malo by sa doplniť samo zo súboru CNAME) → **Save**
4. Počkať na zelené „DNS check successful“ (pár minút až 24 h podľa TTL)
5. Zaškrtnúť **Enforce HTTPS** (dostupné až po vydaní certifikátu, zvyčajne do 1 h)

### Odporúčané: overenie domény (ochrana pred zneužitím)
GitHub → profil → Settings → Pages → *Add a domain* → `eltik.sk`.
GitHub zobrazí TXT záznam (`_github-pages-challenge-jpochybova` + kód) – IT ho pridá do DNS a potom sa klikne *Verify*.

## 3. Kontrola

```bash
dig eltik.sk +short          # má vrátiť 185.199.108–111.153
dig www.eltik.sk +short      # jpochybova.github.io. + IP adresy
```
Online: https://dnschecker.org/#A/eltik.sk

Výsledok: https://eltik.sk aj https://www.eltik.sk zobrazia web ELTIK so zámkom (HTTPS).

## Časté problémy
- **„Domain's DNS record could not be retrieved“** – DNS sa ešte nepropagovalo, počkať.
- **Enforce HTTPS sa nedá zaškrtnúť** – certifikát sa vydáva; skúsiť znova o hodinu (prípadne Custom domain vymazať a znova uložiť).
- **Zostal starý A záznam** inej IP → web sa načítava náhodne; všetky staré A záznamy pre `@` odstrániť.
- **CAA záznam** v zóne: ak existuje, musí povoliť `letsencrypt.org`.
