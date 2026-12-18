---
type: rapport-seo
site: "allianceconsultants.net"
nom: "Alliance Consultants"
date: 2026-12-18
source: audit-chantier
auteur: "Claude (Sonnet) — recherche référencement IA du 2026-12-18"
recommandations: 13
priorite_haute: 4
priorite_moyenne: 7
priorite_basse: 2
---

# Rapport SEO · allianceconsultants.net · 18 décembre 2026

> Audit de l'identité de l'éditeur et de sa visibilité dans les moteurs et les IA, fait le 18 décembre 2026 à partir du code du dépôt (`origin/main`), de trois contrôles `curl` sur les sites produits et d'un relevé externe (recherches web faites depuis les États-Unis, non recoupées). Rapport figé.

## Sommaire

1. Synthèse
2. Chiffres clés
3. Plan d'action
4. Analyse page par page
5. Site entier
6. Concurrence et objectifs
7. Mots-clés proposés
8. Annexes
9. Méthode et limites

## 1. Synthèse

Le site est techniquement sain : robots IA autorisés, texte présent sans JavaScript, plan de site aux dates réelles (code, vérifié). Le problème n'est pas sur le site. Une IA décide surtout d'après ce que d'autres sites disent de la marque, et là Alliance est absente (relevé externe).

Cette pull request corrige ce qui relevait du code : un lien vers ImmoTopia qui passait par une redirection, l'absence de raison sociale dans les données structurées, et l'absence du lien éditeur vers ses trois produits. Les données structurées ont peu d'effet mesuré sur les IA : ces corrections servent la cohérence, surtout pour Bing et la recherche classique, pas une promesse de citation.

Les trois actions les plus rentables restent à la main du propriétaire : corriger « fondée en 2024 » sur les fiches tierces, obtenir de vrais avis clients, et décider ce qui est vrai entre le RCCM « 2014 » et la création en 2003.

## 2. Chiffres clés

Pas de données Search Console utilisées dans cet audit. Constats :

| Constat | Valeur | Origine |
|---|---|---|
| Lien d'ImmoTopia avec redirection 301 (www vers sans www) | 3 occurrences dans 1 fichier | code, vérifié |
| `legalName` dans les données structurées de l'éditeur | absent avant, présent après | code, vérifié |
| `subOrganization` vers les produits | absent avant, 3 entrées après | code, vérifié |
| `@id` émis par les 3 sites produits | identiques à la liste ci-dessus (contrôle `curl` du 2026-12-18) | en ligne, vérifié |
| Raison sociale affichée sur `/a-propos` | absente avant, ajoutée | code, vérifié |
| « 2003 » sur `/mentions-legales` | absent | code, vérifié |
| Présence sur les recherches d'acheteurs testées | aucune | relevé externe |

## 3. Plan d'action

| N° | Priorité | Action | Recommandation | Page | Effort | Section |
|---|---|---|---|---|---|---|
| R5 | Haute | Trancher RCCM 2014 / création 2003 | Technique | `/mentions-legales`, `/a-propos` | petit | 5 |
| R6 | Haute | Corriger « fondée en 2024 » sur les fiches tierces | Technique | hors site | petit | 6 |
| R7 | Haute | Obtenir de vrais avis clients | Ajouter du contenu | hors site | moyen | 6 |
| R8 | Haute | Obtenir des mentions de presse | Ajouter du contenu | hors site | important | 6 |
| R1 | Moyenne | Lien ImmoTopia sans redirection (fait dans cette pull request) | Technique | `/solutions/immotopia-cloud` | petit | 4 |
| R2 | Moyenne | Raison sociale dans les données structurées (fait dans cette pull request) | Technique | site entier | petit | 5 |
| R3 | Moyenne | Lien éditeur vers produits (fait dans cette pull request) | Technique | site entier | petit | 5 |
| R4 | Moyenne | Raison sociale visible sur À propos (fait dans cette pull request) | Réécrire | `/a-propos` | petit | 4 |
| R9 | Moyenne | Pages entreprise : LinkedIn actif, Google Business Profile, Bing Places | Technique | hors site | moyen | 6 |
| R10 | Moyenne | Bing Webmaster Tools, IndexNow, Search Console (réglage IA) | Technique | site entier | petit | 5 |
| R11 | Moyenne | Études de cas chiffrées avec client nommé, fourchettes de prix | Ajouter du contenu | nouvelle page ou site entier | important | 6 |
| R12 | Basse | Phrase de distinction face à l'homonyme ALCI | Ajouter du contenu | `/a-propos` | petit | 6 |
| R13 | Basse | Adresse avec rue, si le propriétaire accepte de la publier | Technique | `/a-propos`, données structurées | petit | 5 |

## 4. Analyse page par page

### 4.1 https://allianceconsultants.net/solutions/immotopia-cloud

- **Constat (code, vérifié)** : `externalUrl`, le bouton `productLink.href` et le lien du corps pointaient vers `https://www.immotopia.cloud`, qui redirige en 301 vers `https://immotopia.cloud`. Un lien qui passe par une redirection perd un peu de poids et complique la lecture des liens entrants côté ImmoTopia.
- **Diagnostic** : correction simple, sans effet de contenu.

#### R1 · Pointer vers l'adresse finale d'ImmoTopia

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : /solutions/immotopia-cloud
- **Mots-clés visés** : sans objet

Fait dans cette pull request : les trois occurrences passent en `https://immotopia.cloud` (même forme de fin d'adresse qu'avant). Le texte visible du lien devient « immotopia.cloud ». Aucun autre fichier de `content/` ni de `src/` ne contenait l'adresse en `www.`.

### 4.2 https://allianceconsultants.net/a-propos

- **Constat (code, vérifié)** : la page affiche « Alliance Consultants » et « 2003 » (valeur lue dans les réglages), mais pas la raison sociale « Alliance Computer Consultants ».

#### R4 · Afficher la raison sociale dans la fiche d'identité

- **Type** : Priorité moyenne · Réécrire · effort petit
- **Page** : /a-propos
- **Mots-clés visés** : sans objet

Fait dans cette pull request : une ligne « Raison sociale » dans la fiche d'identité, lue dans les réglages (`brand.alternateName`), sans texte écrit en dur.

### 4.3 https://allianceconsultants.net/mentions-legales

- **Constat (code, vérifié)** : la page affiche les deux noms (nom commercial « Alliance Consultants », raison sociale « ALLIANCE COMPUTER CONSULTANTS »). Elle n'affiche pas « 2003 » et donne un RCCM « CI-ABJ-2014-B-20956 ».
- **Diagnostic** : rien n'a été changé ici. Ajouter « 2003 » à côté d'un RCCM de 2014 créerait une contradiction apparente. Voir R5.

### 4.4 https://allianceconsultants.net/

- **Constat (code, vérifié)** : les données structurées `Organization` portent `name`, `alternateName`, `foundingDate`, `sameAs`, téléphone, adresse (ville et pays) et `@id` `https://allianceconsultants.net#organization`. Elles sont émises sur l'accueil et sur `/a-propos`. Ajout par cette pull request : `legalName` et `subOrganization` (R2, R3).

## 5. Site entier

**Technique (code, vérifié)** : plan de site avec dates réelles, à ne pas toucher. Robots IA autorisés. Texte présent sans JavaScript (relevé externe, environ 1 900 mots sur l'accueil).

#### R2 · Déclarer la raison sociale dans `Organization`

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : nouvelle page ou site entier
- **Mots-clés visés** : sans objet

Fait dans cette pull request : `legalName` ajouté dans `buildOrganizationJsonLd`, même valeur que `alternateName`, lue une seule fois dans les réglages.

#### R3 · Relier l'éditeur à ses trois produits

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : nouvelle page ou site entier
- **Mots-clés visés** : sans objet

Fait dans cette pull request : propriété `subOrganization` avec ImmoTopia, CliniquePro et EcoleDigitale. Les `@id` sont ceux que les trois sites émettent aujourd'hui (contrôle `curl` du 2026-12-18) ; chacun déclare déjà Alliance comme `parentOrganization`. Si un site produit change son `@id`, la constante `PRODUCT_ORGANIZATIONS` de `src/lib/seo.ts` doit suivre. Tests unitaires ajoutés (`tests/unit/blogSeo.test.ts`).

#### R5 · Dire quelle date de création est exacte

- **Type** : Priorité haute · Technique · effort petit
- **Page** : /mentions-legales, /a-propos
- **Mots-clés visés** : sans objet

Constat (code, vérifié) : le site annonce une création en 2003 (réglages, À propos, données structurées) alors que le RCCM publié sur les sites produits commence par « CI-ABJ-2014 ». Les deux peuvent être exacts (activité commencée en 2003, immatriculation au RCCM en 2014), mais rien ne l'explique au lecteur. Décision du propriétaire : confirmer, puis, si les deux sont exacts, ajouter une phrase sur `/mentions-legales` (par exemple l'année d'immatriculation). Rien n'a été modifié.

#### R10 · Vérifier Bing et Search Console

- **Type** : Priorité moyenne · Technique · effort petit
- **Page** : site entier
- **Mots-clés visés** : sans objet

Non contrôlé par l'audit : ajouter et vérifier le site dans Bing Webmaster Tools, activer IndexNow, vérifier le réglage des fonctions IA et ouvrir le rapport « IA générative » dans Search Console.

#### R13 · Publier une adresse avec rue (si souhaité)

- **Type** : Priorité basse · Technique · effort petit
- **Page** : /a-propos, données structurées
- **Mots-clés visés** : sans objet

Le site ne publie que la ville et le pays. Les mentions légales donnent le siège (Cocody, II Plateaux). Le propriétaire dit s'il veut l'afficher ailleurs. Rien n'a été ajouté.

## 6. Concurrence et objectifs

Tout ce qui suit vient du relevé externe, non recoupé.

- Le site n'apparaît pas sur les recherches d'acheteurs testées. ImmoTopia, lui, ressort par sa fiche Slashdot, pas par son site : le levier est chez les tiers.
- Aucune étude de cas chiffrée avec client nommé, aucune fourchette de prix.
- Un homonyme : ALCI, cabinet comptable à Marcory.
- Aucun avis client, aucun article de presse trouvé.
- La page LinkedIn est déclarée dans `sameAs` mais ne ressort pas dans les recherches.
- Les fiches tierces des produits donnent « fondée en 2024 » au lieu de 2003.

#### R6 · Corriger l'année sur les fiches tierces

- **Type** : Priorité haute · Technique · effort petit
- **Page** : fiches Capterra, GetApp, Slashdot, SoftwareFinder, SaaSworthy
- **Mots-clés visés** : sans objet

Remplacer « fondée en 2024 » par 2003 (sous réserve de R5) et, sur la fiche Capterra d'ImmoTopia, la disponibilité « États-Unis » par la Côte d'Ivoire.

#### R7 · Obtenir de vrais avis clients

- **Type** : Priorité haute · Ajouter du contenu · effort moyen
- **Page** : hors site (Capterra, Google)
- **Mots-clés visés** : sans objet

Demander à cinq à dix clients par produit un avis réel. Aucun avis n'est à inventer ni à publier sur le site sans accord du client.

#### R8 · Obtenir des mentions de presse

- **Type** : Priorité haute · Ajouter du contenu · effort important
- **Page** : hors site
- **Mots-clés visés** : sans objet

Presse locale et panafricaine (Agence Ecofin, CIO Mag, Fraternité Matin, Abidjan.net, Financial Afrik), à partir de références que le propriétaire est libre de citer.

#### R9 · Rendre les pages entreprise visibles

- **Type** : Priorité moyenne · Technique · effort moyen
- **Page** : hors site
- **Mots-clés visés** : sans objet

Vérifier la page LinkedIn de la société (existe, mais ne ressort pas), créer Google Business Profile et Bing Places à Abidjan, puis les relier depuis le site.

#### R11 · Publier des études de cas chiffrées

- **Type** : Priorité moyenne · Ajouter du contenu · effort important
- **Page** : nouvelle page ou site entier
- **Mots-clés visés** : sans objet

Seulement avec l'accord écrit du client et des chiffres réels. Même règle pour toute fourchette de prix : le propriétaire fournit la valeur.

#### R12 · Se distinguer de l'homonyme ALCI

- **Type** : Priorité basse · Ajouter du contenu · effort petit
- **Page** : /a-propos
- **Mots-clés visés** : « Alliance Computer Consultants »

Une phrase en clair indiquant ce qu'est la société (éditeur de logiciels, Abidjan) suffit. Texte à valider par le propriétaire.

## 7. Mots-clés proposés

Rien à signaler : cet audit ne propose pas de nouveaux mots-clés.

## 8. Annexes

- Fichiers lus : `content/site-settings.json`, `src/lib/seo.ts`, `content/solutions/immotopia-cloud.mdx`, `src/app/(site)/a-propos/page.tsx`, `src/app/(site)/mentions-legales/page.tsx`, `tests/unit/blogSeo.test.ts`.
- `@id` relevés en ligne le 2026-12-18 : `https://immotopia.cloud/#organization`, `https://cliniquepro-web.allianceconsultants.net/#organization`, `https://ecoledigitale.allianceconsultants.net/#organization`.
- Rapport de recherche : `docs/seo/RECHERCHE-referencement-ia-2026-12-18.md` du dépôt Mission Control, sections 8 et 9.

## 9. Méthode et limites

- Le code prime sur le relevé externe. Un écart a été trouvé : le rapport de recherche (8.3) indique que le site Alliance affiche déjà les deux noms et 2003 ; en réalité `/a-propos` n'affichait pas la raison sociale et `/mentions-legales` n'affiche pas 2003.
- Recherches web faites depuis les États-Unis, non recoupées, susceptibles de différer vu d'Abidjan.
- Non vérifié : rendu des pages et des données structurées en ligne après fusion (pas de `next build`, pas de serveur local), Bing Webmaster Tools, Search Console.
- Les données structurées ont peu d'effet mesuré sur les IA. Aucun résultat n'est promis : le levier principal est la présence de la marque hors du site.
