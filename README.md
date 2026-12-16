# Code secret en couleurs · v0.2.4

Jeu solo inspiré du Mastermind : retrouvez quatre couleurs en dix essais. Le jeu et son API partagent la même partie. Application statique en français, sans compte ni serveur applicatif.

- [Jouer sur GitHub Pages](https://clemyfleur.github.io/code_secret/)
- [Dépôt GitHub](https://github.com/clemyfleur/code_secret) · [Version finale](https://github.com/clemyfleur/code_secret/releases/tag/final) · [Version jalon-2](https://github.com/clemyfleur/code_secret/releases/tag/jalon-2)
- [Journal détaillé des essais, décisions et corrections](JOURNAL.md) · [Consignes de travail](AGENTS.md)

## Version et règles

Synthèse actualisée le **16 décembre 2026**. Version affichée : **v0.2.4** ; contrat API : **0.2**.

| Repère | Commit | Contenu |
| --- | --- | --- |
| [`final`](https://github.com/clemyfleur/code_secret/releases/tag/final) | `52dd6a931313a7f0ce39db680b850e36009ea1ef` | v0.2.4, retour smartphone, titre corrigé et cache PWA révisé |
| `final-avant-smartphone-20261212` | `8911659f710bb7d25adf03b55e6d9dd91b03da44` | Sauvegarde de la cible précédente de `final` |
| `jalon-2` | `7435c110d3e70ea8d550a88f28989c357ae9e979` | v0.2.4, correction PWA et bilan des 54 parcours Playwright |
| `jalon-2-avant-playwright-20261209` | `f5acdbb88ae2002541b6ca03b85b638d51d62d54` | Sauvegarde avant le bilan Playwright |
| `jalon-1` | `99d8ad6f6a9b5f00f7b6a84e17690cdddf807c4a` | Première remise conservée |

Le tag de remise **[`final`](https://github.com/clemyfleur/code_secret/releases/tag/final)** pointe vers le commit [`52dd6a9`](https://github.com/clemyfleur/code_secret/commit/52dd6a931313a7f0ce39db680b850e36009ea1ef), après son déplacement confirmé le 12 décembre 2026. Sa cible précédente `8911659` est conservée sous [`final-avant-smartphone-20261212`](https://github.com/clemyfleur/code_secret/releases/tag/final-avant-smartphone-20261212). Les [autres sauvegardes](https://github.com/clemyfleur/code_secret/tags), `jalon-1` et `jalon-2` sont conservés. Cette actualisation documentaire est publiée ensuite sur `main`, sans déplacer les tags ; elle n’est donc pas incluse dans `final`. GitHub Pages suit `main`.

Le secret est aléatoire, fixe pendant la partie, et contient quatre couleurs parmi **rouge, bleu, vert, jaune, orange, violet**, avec répétitions possibles. Une proposition valide consomme un essai. Les positions exactes sont comptées avant les couleurs restantes : aucune occurrence ne compte deux fois. Une saisie incomplète est refusée avec une explication, sans essai ni ligne supplémentaire. Quatre bonnes positions donnent la victoire, même au dixième essai ; sinon dix propositions valides donnent la défaite. La fin désactive les propositions ; « Nouvelle partie » remet le jeu à zéro.

Les couleurs ont aussi un nom. Chaque liste permet d’effacer un choix ; les raccourcis **1 à 6** suivent la palette et ciblent la case au focus. Après défaite, « Voir le code » révèle la solution seulement sur choix explicite : cette personnalisation ne modifie pas le contrat API.

Sources : `tp2_mastermind.pdf` (édition 2.1, règles `code-couleurs-1.0`) et contrat « API commune de test — Code secret en couleurs » 0.2, fournis en cours et non publiés dans ce dépôt.

## Utiliser et reprendre le projet

Pour jouer, ouvrir l’URL publique. Le [guide d’installation et son QR code](https://clemyfleur.github.io/code_secret/#installer) expliquent l’ajout à l’écran d’accueil. En cas d’ancienne version persistante, ouvrir [Mettre à jour le jeu](https://clemyfleur.github.io/code_secret/update.html) : l’activation est volontaire et le retour au jeu démarre une nouvelle partie. Le cache prépare le jeu hors connexion après une ouverture en ligne ; la progression n’est pas sauvegardée. Les procédures détaillées d’installation et d’essai hors connexion sont conservées dans le [journal](JOURNAL.md).

Avec **Node.js 22 ou plus récent**, depuis la racine du projet, sans installation de dépendances :

```sh
node scripts/serve.js
```

Ouvrir `http://127.0.0.1:4173/` ; arrêter avec Ctrl+C. Pour vérifier les sources :

```sh
node --test test/game.test.js test/pwa.test.js
node scripts/build.js --check
```

Après modification de `src/game.js` ou `src/app.js`, exécuter `node scripts/build.js` et livrer aussi `dist/app.js`. Les bancs locaux sont `http://127.0.0.1:4173/test/browser.html` et `http://127.0.0.1:4173/test/pwa.html`. L’ouverture directe de `index.html` utilise le bundle ; la PWA exige HTTP local ou HTTPS public.

Organisation : `src/game.js` porte les règles et l’état ; `src/app.js` l’interface ; `src/styles.css` le rendu ; `dist/app.js` est généré. `src/pwa.js`, `sw.js`, `manifest.webmanifest`, `assets/` et `update.html` concernent la PWA. Les tests sont dans `test/`. Le morpion d’origine est conservé dans `examples/morpion/`.

## API et résultats vérifiés

Ouvrir [le mode test](https://clemyfleur.github.io/code_secret/?test=1) : `window.codeSecretTest.version` vaut `"0.2"`, la partie est initialement `not-started`. Hors de ce mode, l’objet n’est pas exposé. Les getters `getConfig()` et `getState()` sont synchrones ; attendre `startGame()` et `submitGuess()`. Exemple dans la console :

```js
const api = window.codeSecretTest;
await api.startGame({ secret: ["rouge", "rouge", "bleu", "vert"] });
await api.submitGuess(["rouge", "bleu", "rouge", "vert"]);
api.getState();
```

Attendu et déjà observé : **2 bien placées, 2 mal placées, 1 essai**, même proposition et mêmes indices à l’écran. Une saisie suivante dans l’interface apparaît dans le même historique relu par `getState()`. Le secret n’est jamais renvoyé dans l’état API. Le cas guidé visible dans les règles est un exemple séparé, sans effet sur la partie.

| Vérification déjà exécutée | Version et environnement | Résultat |
| --- | --- | --- |
| Moteur/API et PWA, dont activation volontaire | v0.2.4 · Node.js · 2 décembre | **60/60 réussis** |
| Interface et API partagées, refus, copies et fins de partie | v0.2.4 · banc public, navigateur intégré de Codex · 2 décembre | **33/33 réussis** |
| Manifeste, icônes, jeu à 375 px, service worker et cache | v0.2.4 · banc PWA public après reprise · 2 décembre | **4/4 réussis** |
| 18 parcours × 3 formats : 1 440 × 1 000, 375 × 844, 320 × 568 | v0.2.4 · Playwright 1.62.1, Chromium 151.0.7922.34, Windows · 9 décembre | **54/54 réussis**, 0 écart automatisé, 0 parcours bloqué |

Ces suites sont distinctes et leurs totaux ne sont pas additionnés. Les 54 parcours jouent par les commandes visibles ; seul `startGame` prépare les secrets connus. Ils couvrent neuf scénarios d’indices, saisie incomplète, effacement, clavier, victoire au dixième, défaite avec/sans révélation et redémarrage. Les service workers y sont bloqués pour isoler l’interface : ce ne sont pas de nouveaux tests PWA. Un essai préalable et un parcours supplémentaire avec fenêtre visible ont aussi réussi, hors du total 54.

Exemple Playwright `375-indices-6` : secret rouge–rouge–bleu–vert, quatre rouges choisis puis validés ; attendu et obtenu **2 bien placées, 0 mal placée, 1 essai**. Ordre des pastilles, noms et indice vérifiés à l’écran. Le rapport contient **72 captures** ; cinq ont été relues aux trois formats, sans indice recouvert relevé. Rapport HTML, résultats JSON et captures restent locaux, dans le dossier frère `code-secret-testeur/reports/2026-12-09T09-54-14-349Z-chromium-headless/`, non publié dans ce dépôt.

Les [bancs publics du jeu](https://clemyfleur.github.io/code_secret/test/browser.html) et [de la PWA](https://clemyfleur.github.io/code_secret/test/pwa.html) permettent de rejouer les contrôles intégrés. Les attendus, obtenus, environnements, preuves et limites détaillés sont conservés dans le [journal](JOURNAL.md). Aucun test n’a été relancé pour cette réorganisation.

## Choix avec Codex et correction expliquée

Choix retenus : HTML/CSS/JavaScript natifs, règles séparées du rendu et une seule instance de partie pour l’interface et l’API. Codex a examiné l’existant, proposé cette organisation, implémenté les fonctions et exécuté les vérifications disponibles. Les demandes de l’utilisatrice ont notamment conduit au retour au secret aléatoire, à la révélation volontaire après défaite et aux raccourcis ciblant le focus. Le journal conserve les étapes et justifications.

Correction PWA : avant intervention, une session restait en **v0.2.0** malgré les fermetures d’onglets ; le banc obtenait **3/4 réussites**, avec « État hors ligne absent ». La page de reprise rend l’activation accessible par choix explicite et le banc exige la version cible. Après clic dans cette même session, l’accueil affiche **v0.2.4** et les **4/4 contrôles PWA réussissent**. Aucun rechargement automatique des autres parties ouvertes ; la raison précise du maintien de l’ancien contrôleur n’a pas été établie. Les preuves avant/après sont dans le journal.

## Retour sur le jeu d’une camarade

Compte rendu transmis par l’utilisatrice le 2 décembre 2026 :

> J’ai comparé mon jeu à celui de Mathilde. Les 56 cas lancés sur mon jeu ont réussi. Chez Mathilde, les 12 scénarios de calcul des indices ont donné les résultats attendus à l’écran, y compris avec des répétitions. Une proposition incomplète ne consomme pas d’essai, mais le message « Couleur non autorisée » ne dit pas qu’il manque des couleurs. J’ai aussi constaté que le code secret est affiché après une défaite. Huit séries restent à lancer dès que le point d’entrée `window.codeSecretTest` sera disponible.

Versions, environnement et date d’exécution de cette comparaison non précisés ; ces résultats rapportés sont distincts des essais de Codex.

## Limites et préparation de la remise

- **Téléphone physique : essai manuel le 12 décembre 2026 sur Samsung Galaxy S23, avec Firefox, jeu v0.2.4.** Résultat rapporté par l’utilisatrice : « tout fonctionne bien ». Ce retour est distinct des tests de Codex et des largeurs mobiles émulées. Le système et sa version, la version de Firefox, l’URL et le commit testé ne sont pas précisés. Le refus d’une proposition incomplète sans essai ni ligne supplémentaire, puis la validation d’une proposition complète avec 1 essai et 1 ligne, restent à confirmer séparément : le retour général ne permet pas d’attester ces deux scénarios en détail.
- **Couverture limitée :** autres navigateurs, lecteur d’écran, installation réelle, scan physique du QR et mode avion restent non vérifiés ici. Le cache disponible ne prouve pas à lui seul une réouverture sans réseau sur téléphone.
- **Observation à 320 px :** « Choisir… » est abrégé dans la liste fermée. Un libellé plus court ou davantage de largeur serait une amélioration possible ; aucune correction n’est appliquée ici.
- La partie reste en mémoire et se perd à la fermeture ou au rechargement. Le secret côté client peut être inspecté techniquement. Les tests ne prouvent pas l’absence de tout défaut.
- **Remise J2, 18 décembre 2026 au soir :** le tag `final` pointe vers `52dd6a9` ; vérifier que Pages correspond à cette version, déposer sur Cyberlearn `jalon2_fleury.docx` avec les liens du dépôt et du jeu et le tag `final`, puis la capsule individuelle de 4 à 5 minutes séparément. Document J2, vidéo et dépôt effectif non vérifiés ici ; horaires et emplacement à confirmer sur Cyberlearn. La vidéo reste hors GitHub public.
