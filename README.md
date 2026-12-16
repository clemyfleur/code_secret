# Code secret en couleurs · v0.2.4

Jeu solo inspiré du Mastermind, en français, sans compte ni serveur applicatif.
[Jouer](https://clemyfleur.github.io/code_secret/) · [Dépôt](https://github.com/clemyfleur/code_secret) · [Journal des preuves](JOURNAL.md) · [Consignes de travail](AGENTS.md)

## Version de référence

Synthèse du **16 décembre 2026**. Jeu **v0.2.4**, API **0.2**.
Le tag [`final`](https://github.com/clemyfleur/code_secret/releases/tag/final) pointe vers [`52dd6a9`](https://github.com/clemyfleur/code_secret/commit/52dd6a931313a7f0ce39db680b850e36009ea1ef) : retour smartphone, titre corrigé et cache PWA révisé.
L’ancienne cible `8911659` est conservée sous [`final-avant-smartphone-20261212`](https://github.com/clemyfleur/code_secret/releases/tag/final-avant-smartphone-20261212).
`jalon-1`, `jalon-2` et leurs [sauvegardes](https://github.com/clemyfleur/code_secret/tags) sont conservés. Pages suit `main` ; les actualisations documentaires postérieures ne sont pas incluses dans le tag figé.

## Comment jouer

1. Choisir quatre couleurs ordonnées parmi **rouge, bleu, vert, jaune, orange et violet** ; les répétitions sont autorisées.
2. Valider : une proposition complète consomme un essai et rejoint l’historique avec ses indices.
3. Une couleur « bien placée » est à la bonne position ; une couleur « mal placée » est présente ailleurs. Chaque occurrence compte une seule fois.
4. Une proposition incomplète est refusée avec une explication, sans essai ni ligne supplémentaire.
5. Trouver les quatre positions donne la victoire, même au dixième essai ; sinon dix essais donnent la défaite.
6. Après la fin, les propositions sont bloquées. « Nouvelle partie » remet compteur, historique, choix, messages et solution à zéro.

Le secret est aléatoire et reste fixe pendant la partie. Les listes permettent d’effacer un choix ; les touches **1 à 6** suivent la palette et ciblent la case au focus.
Après défaite, « Voir le code » révèle la solution uniquement sur demande : c’est une personnalisation.
Sources : `tp2_mastermind.pdf`, édition 2.1, règles `code-couleurs-1.0`, et contrat « API commune de test — Code secret en couleurs » **0.2**, fournis en cours.

## Choix fait avec Codex

Codex a proposé de séparer les règles du rendu et d’utiliser une seule instance de partie pour le jeu et l’API. Cette organisation a été retenue pour éviter des résultats différents entre les deux et centraliser les corrections.
Codex a réalisé l’implémentation et les contrôles disponibles ; l’utilisatrice a précisé les comportements, notamment le secret aléatoire et la révélation volontaire après défaite.

## Rejouer un test et reprendre le projet

Ouvrir [`?test=1`](https://clemyfleur.github.io/code_secret/?test=1) : `window.codeSecretTest.version` vaut `"0.2"` et l’état initial est `not-started`. L’API n’est pas exposée en mode normal.
Dans la console, préparer puis jouer le premier exemple du tableau :

```js
const api = window.codeSecretTest;
await api.startGame({ secret: ["rouge", "rouge", "bleu", "vert"] });
await api.submitGuess(["rouge", "bleu", "rouge", "vert"]);
api.getState();
```

`getConfig()` et `getState()` lisent sans modifier ; attendre les opérations `startGame()` et `submitGuess()`. Le secret n’est pas renvoyé dans l’état.
Pour le second exemple, redémarrer avec le même secret, puis choisir quatre rouges avec les listes et valider.
Pour reprendre localement, **Node.js 22 ou plus récent**, sans dépendance à installer :

```sh
node scripts/serve.js
node --test test/game.test.js test/pwa.test.js
node scripts/build.js --check
```

Le serveur ouvre `http://127.0.0.1:4173/` ; Ctrl+C l’arrête. Les deux autres commandes se lancent dans un autre terminal.
`src/game.js` contient les règles et l’état ; `src/app.js` l’interface ; `src/styles.css` le rendu ; `test/` les contrôles. Après modification du moteur ou de l’interface, régénérer `dist/app.js` avec `node scripts/build.js`.
Les fichiers PWA, les procédures d’installation et de mise à jour, et les autres détails de reprise figurent dans le [journal](JOURNAL.md).

## Tests déjà réalisés

| Version, date, environnement | État de départ et action | Résultat attendu | Résultat obtenu |
| --- | --- | --- | --- |
| v0.2.4, 2 décembre 2026, banc public API/interface | Secret rouge–rouge–bleu–vert, 0 essai ; envoyer rouge–bleu–rouge–vert par l’API | 2 bien placées, 2 mal placées, 1 essai et 1 ligne identique à l’écran | Conforme ; mêmes proposition et indices dans l’interface et l’état API |
| v0.2.4, 9 décembre 2026, Playwright/Chromium à 375 px, cas `375-indices-6` | Même secret, nouvelle partie ; choisir quatre rouges dans les listes et valider | 2 bien placées, 0 mal placée, 1 essai, quatre rouges dans l’historique | Conforme ; ordre, noms des couleurs et indice vérifiés à l’écran |
| v0.2.4, 9 décembre 2026, parcours Playwright aux trois formats | Nouvelle partie ; choisir seulement trois couleurs, valider, puis compléter et valider | Refus explicite, 0 essai et historique vide ; puis 1 essai et 1 ligne | Conforme dans les parcours de saisie incomplète puis correction |

Bilan des suites distinctes : **60/60 tests Node**, **33/33 contrôles publics jeu/API** et **4/4 contrôles PWA** le 2 décembre ; **54/54 parcours Playwright**, sans écart automatisé ni blocage, le 9 décembre, en v0.2.4.
Playwright 1.62.1 et Chromium 151.0.7922.34 sous Windows : 18 parcours dans chacun des formats 1 440 × 1 000, 375 × 844 et 320 × 568. Les petits écrans sont émulés.
Les 54 parcours couvrent indices, répétitions, refus, effacement, clavier, victoire au dixième, défaite, révélation et redémarrage ; ils bloquent les service workers et ne testent pas la PWA.
Le rapport compte 72 captures, dont cinq relues. Rapports et captures restent locaux, dans `../code-secret-testeur/reports/2026-12-09T09-54-14-349Z-chromium-headless/`, hors du dépôt.
[Banc public jeu/API](https://clemyfleur.github.io/code_secret/test/browser.html) · [Banc public PWA](https://clemyfleur.github.io/code_secret/test/pwa.html) · [Comptes rendus et preuves](JOURNAL.md).
Ces résultats historiques ne signifient pas que toutes les suites ont été rejouées sur le dernier commit. Aucun nouveau test n’est exécuté pour cette révision du README.

## Correction : expliquer une saisie incomplète

Même essai avant/après, le **18 novembre 2026**, dans le navigateur intégré de Codex : nouvelle partie à 0 essai, choisir seulement rouge en première position et valider.
Attendu : demander exactement quatre couleurs, conserver 0 essai et l’historique vide.

| Version | Résultat obtenu pour ce même essai |
| --- | --- |
| Avant, v0.1.3 | Refus sans essai ni historique, mais message « Utilisez uniquement rouge, bleu, vert, jaune, orange ou violet, en minuscules. » : il n’explique pas les cases manquantes. |
| Après, v0.1.4 | Message « Choisissez exactement quatre couleurs. », compteur à 0 et historique vide ; confirmé directement avec les listes et le bouton. |

La correction retire les choix vides avant l’envoi au moteur : il détecte une longueur incomplète au lieu d’une couleur interdite. L’ordre des propositions complètes et les priorités de l’API sont conservés.
Les contrôles avant/après et la correction PWA sont conservés dans le [journal](JOURNAL.md).

## Smartphone et jeu d’une camarade

**Essai manuel sur Samsung Galaxy S23, Firefox, le 12 décembre 2026, jeu v0.2.4.** L’utilisatrice rapporte : « tout fonctionne bien ». Le système, la version de Firefox, l’URL, le commit et les actions détaillées ne sont pas précisés ; le refus d’une saisie incomplète puis la validation complète sur ce téléphone restent à confirmer individuellement.
**Jeu de Mathilde, retour transmis le 2 décembre :** 12 scénarios d’indices donnent les résultats attendus à l’écran, répétitions comprises. Une proposition incomplète ne consomme pas d’essai, mais « Couleur non autorisée » n’explique pas les couleurs manquantes. Le code est révélé après défaite ; huit séries restent à lancer lorsque `window.codeSecretTest` sera disponible.
La version, l’environnement et la date d’exécution de cet essai chez Mathilde ne sont pas précisés. Le compte rendu original et les anciens bilans sont dans le [journal](JOURNAL.md).

## Limites et remise

La partie n’est pas sauvegardée au rechargement. Le secret côté client est inspectable ; les tests ne prouvent pas l’absence de tout défaut.
Lecteur d’écran, autres navigateurs automatisés, installation réelle, scan physique du QR et mode avion restent non vérifiés. À 320 px, « Choisir… » est abrégé dans la liste fermée.
Le [guide et le QR](https://clemyfleur.github.io/code_secret/#installer) expliquent l’installation ; en cas d’ancien cache, utiliser [Mettre à jour le jeu](https://clemyfleur.github.io/code_secret/update.html), qui démarre une nouvelle partie après activation volontaire.
Remise J2 prévue le **18 décembre 2026 au soir** : document `jalon2_fleury.docx` et capsule individuelle de 4 à 5 minutes séparément sur Cyberlearn ; horaires et emplacement à confirmer. La vidéo reste hors GitHub public.
