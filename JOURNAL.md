# Journal de développement et de vérification

Archive constituée le 9 décembre 2026 lors de la réorganisation documentaire. La [synthèse actuelle](README.md) présente la version à utiliser, les résultats récents et les limites.

Les comptes rendus ci-dessous sont conservés intégralement, dans l’ordre où ils figuraient dans l’ancien README. Ils couvrent les essais de novembre et décembre 2026, leurs attendus, obtenus, preuves, corrections et limites. Les passages « local », « non publié », « à vérifier » et les anciennes cibles de tags décrivent la situation au moment de chaque intervention ; ils ne constituent pas tous l’état actuel du projet.

Repères vérifiés au moment de cette réorganisation : jeu v0.2.4 ; `jalon-2` sur `7435c110d3e70ea8d550a88f28989c357ae9e979` ; sauvegarde précédente `jalon-2-avant-playwright-20261209` sur `f5acdbb88ae2002541b6ca03b85b638d51d62d54` ; `jalon-1` conservé sur `99d8ad6f6a9b5f00f7b6a84e17690cdddf807c4a`. Aucun tag n’est déplacé par cette réorganisation. Le tag de remise `final` reste à préparer.

Les procédures d’installation et de test hors connexion figurent dans la partie PWA de cette archive et dans le [guide du jeu](https://clemyfleur.github.io/code_secret/#installer). Les chemins de captures et de rapports hors du dépôt désignent des preuves locales non publiées. Les liens vers les bancs publics ouvrent les fichiers actuellement déployés, pas une copie immuable des anciennes versions.

---

<!-- Ancien README conservé intégralement ci-dessous. -->

# Code secret en couleurs · v0.2.4

## Testeur d’interface Playwright · 54 parcours · 9 décembre 2026

Les essais ont été exécutés sur l’URL publique `https://clemyfleur.github.io/code_secret/` le **9 décembre 2026 à partir de 10 h 54 (Europe/Zurich)**, avec **Playwright 1.62.1**, **Chromium 151.0.7922.34** sous Windows, en arrière-plan. La version réellement affichée et vérifiée dans chaque parcours est **v0.2.4**.

Le plan est consigné dans le README du testeur avant l’exécution : rejouer 18 parcours dans chacun des trois formats, vérifier les résultats visibles et produire des captures. Le testeur est organisé dans le dossier séparé `code-secret-testeur`. Il utilise les listes, boutons et touches du clavier avec Playwright. `window.codeSecretTest.startGame({ secret })` sert uniquement à préparer un secret connu ; aucun coup n’est joué par `submitGuess`. Le parcours d’ouverture normale conserve son secret aléatoire inconnu.

### Résultats automatisés

| Environnement | Parcours prévus | Réussis | Écarts observés par les assertions | Non vérifiés |
| --- | ---: | ---: | ---: | ---: |
| Ordinateur · 1 440 × 1 000 px | 18 | 18 | 0 | 0 |
| Largeur mobile émulée · 375 × 844 px | 18 | 18 | 0 | 0 |
| Largeur mobile émulée · 320 × 568 px | 18 | 18 | 0 | 0 |
| **Total** | **54** | **54** | **0** | **0** |

Les 18 parcours comprennent l’ouverture normale et un coup valide ; le refus de trois couleurs puis la correction ; neuf scénarios d’indices avec ordre des couleurs et répétitions ; la modification et l’effacement de chaque case ; Tab/Maj+Tab et les six raccourcis ; une victoire puis le redémarrage ; la victoire au dixième avec refus d’une proposition incomplète au neuvième ; la défaite puis la révélation volontaire ; la défaite puis le redémarrage sans révéler ; le redémarrage d’une partie en cours après erreur.

Les vérifications portent sur le compteur, les lignes de l’historique, les noms et l’ordre des couleurs, la couleur CSS des pastilles, les indices, les messages, les commandes désactivées après fin, la solution cachée avant choix et les remises à zéro. Après fin, le contrôle utilise les commandes désactivées et l’absence d’effet d’Entrée ; aucune soumission API n’est forcée. Des mesures de largeur et d’intersection complètent les captures pour repérer débordements horizontaux et chevauchements entre pastilles et indices.

Un lancement supplémentaire **avec fenêtre visible** du parcours victoire puis redémarrage à 1 440 px a réussi. Un essai préalable à 375 px (proposition incomplète puis correction) a aussi réussi. Ces deux essais ont leurs rapports distincts et ne sont pas ajoutés au total des 54 parcours.

### Preuves et relecture visuelle

Le rapport HTML principal contient **72 captures**, l’état de départ, l’attendu, les actions effectuées, les observations, la version et le statut de chaque parcours. Les résultats JSON, les images et l’ouverture d’un cas et de sa capture dans le rapport HTML ont été vérifiés. Aucune trace d’échec n’a été conservée puisque tous les parcours ont réussi ; le testeur prévoit leur conservation lors d’un écart ou d’un blocage.

Les preuves restent conservées localement dans le dossier frère `../code-secret-testeur/reports/2026-12-09T09-54-14-349Z-chromium-headless/` : `index.html`, `results.json`, `captures/`, `audit.json` et `relecture-visuelle.md`. Cette publication sur GitHub porte uniquement sur le présent README ; le testeur et ses captures ne sont pas téléversés.

Cinq captures ont été relues aux trois formats : victoire à 1 440 px, répétitions à 375 px, défaite avec solution révélée à 375 px, proposition incomplète à 320 px et défaite avant révélation à 320 px. Aucun indice recouvert n’y a été relevé. Cette relecture est un échantillon des 72 captures.

**Observation ergonomique distincte des assertions réussies :** à 320 px, le libellé « Choisir… » est abrégé dans la liste fermée. Le champ reste identifiable par son intitulé de position et le refus indique explicitement qu’il manque des couleurs. Une amélioration possible serait un libellé plus court ou davantage de largeur pour les listes sur très petit écran. Aucune correction du jeu n’a été appliquée.

Exemple vérifié dans le parcours `375-indices-6` : secret préparé rouge–rouge–bleu–vert, puis quatre rouges choisis et validés par l’interface. L’écran montre **2 bien placées, 0 mal placée et 1 essai utilisé**, avec quatre rouges dans la ligne de l’historique. La capture permet de revoir l’ordre et la lisibilité de l’indice.

### Limites et version de remise

Seul Chromium est couvert ; les petits écrans sont émulés. Le téléphone physique, le toucher réel, le lecteur d’écran et les autres navigateurs restent non vérifiés. Les contextes du testeur sont neufs et bloquent les service workers pour isoler l’interface de l’ancien cache : ces 54 parcours ne testent donc pas la PWA, son installation ou le mode avion. Les quatre contrôles PWA antérieurs restent documentés séparément. Les résultats ne garantissent pas toutes les combinaisons de couleurs ni tous les usages possibles.

Cette mise à jour documentaire ne relance aucun test et ne modifie ni le jeu ni les tags. À la publication de ce compte rendu, `jalon-2` conserve le commit `f5acdbb88ae2002541b6ca03b85b638d51d62d54` (v0.2.4 et résultats du 2 décembre), et sa cible précédente reste sauvegardée sous `jalon-2-avant-v0.2.4` (`46fc65e`). Les cinq tags sont conservés. Les mentions de cibles de tags dans les comptes rendus historiques ci-dessous décrivent leur état au moment de ces interventions.

## Relance des 33 contrôles du jeu sur v0.2.4 · 2 décembre 2026

Plan avant exécution : conserver les 33 contrôles existants, exiger v0.2.4 dès le premier contrôle et distinguer leurs URL de chargement de celles utilisées auparavant par la v0.2.3. Le banc ajoute un paramètre `verification-version=v0.2.4` aux URL de l’application, en conservant les paramètres de mode test. Versionner aussi son script pour éviter une ancienne copie. Publier ces seuls ajustements du banc et la documentation, puis lancer le banc public. Attendu : 33/33 contrôles réussis, 0 échec, version effectivement affichée v0.2.4. Aucun changement du moteur, de la PWA ou des tags.

### Résultats des 33 contrôles sur GitHub Pages

Exécution le **2 décembre 2026**, dans le navigateur intégré de Codex, après le [déploiement réussi du commit `9cc22bbb6f48008c417bc7736a1f06821e63de68`](https://github.com/clemyfleur/code_secret/actions/runs/46866192245). Le [banc public ciblant v0.2.4](https://clemyfleur.github.io/code_secret/test/browser.html?verification=20261202-version024-33) a été lancé une fois : **33/33 réussis, 0 échec**, version effectivement affichée et vérifiée **v0.2.4**.

| Comportements vérifiés automatiquement | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Version, API et démarrage | v0.2.4, API 0.2, état initial non démarré, saisie désactivée ; paramètres conservés | Conforme | Réussi |
| Cas guidé et neuf scénarios d’indices | Totaux exacts, répétitions sans double comptage, exemple indépendant de la partie | Conforme | Réussi |
| Entrées invalides, copies et synchronisation | Priorités des refus, absence de consommation injustifiée, copies indépendantes et écran cohérent avec l’API | Conforme | Réussi |
| Sélection et raccourcis | Case au focus seulement, effacement de chaque position à 1 440, 390 et 320 px, aucun essai consommé par l’édition | Conforme | Réussi |
| Victoire, défaite et redémarrage | Victoire au dixième, refus après fin, révélation au choix après défaite uniquement, remise à zéro complète | Conforme | Réussi |
| Petit écran et modes d’ouverture | Dix essais consultables à 320 px sans débordement ; API absente en mode normal et avec `test=0` ou `test=true` | Conforme | Réussi |

Fin du rapport observé :

```text
33 vérifications réussies ; 0 échec.
Version testée : v0.2.4
Application : https://clemyfleur.github.io/code_secret/?autre=conserve&test=1&verification-version=v0.2.4
```

Cette exécution valide les 33 contrôles sur v0.2.4 et complète le rapport précédent qui indiquait encore v0.2.3. Les comptes rendus historiques sont conservés. La largeur mobile est émulée ; aucun nouvel essai sur téléphone physique, installation réelle ou mode avion n’est revendiqué. Les quatre contrôles PWA ne sont pas relancés dans cette intervention ; leur réussite sur v0.2.4 reste documentée plus bas. Cette publication des résultats modifie uniquement le README après l’ajustement du banc décrit ci-dessus. Les quatre tags sont inchangés ; `jalon-2` reste sur `46fc65e` (v0.2.3).

## Correction du parcours de mise à jour PWA · 2 décembre 2026

Diagnostic : le service worker sert l’accueil depuis son cache et laisse volontairement le successeur en attente. Les fermetures d’onglets accessibles n’ont pas libéré la v0.2.0 dans la session observée ; la présence d’autres clients internes n’est pas établie. Aucun moyen d’activation explicite n’était proposé. Le quatrième contrôle confondait aussi l’annonce de mise à jour et l’absence de préparation hors connexion, et ne vérifiait pas la version cible.

Choix : livrer la correction en v0.2.4, sans déplacer `jalon-2` (v0.2.3). Ajouter une page `update.html`, servie par le réseau même avec l’ancien cache, qui prépare la mise à jour et l’active uniquement sur clic explicite. Prévenir que le retour au jeu démarre une nouvelle partie et que les autres fenêtres utiliseront la nouvelle version à leur prochaine ouverture. Aucun rechargement automatique d’une partie ouverte. Séparer l’état du cache et l’annonce de mise à jour dans les contrôles ; exiger la version cible.

Plan avant essais : tester l’absence d’activation spontanée, le message d’activation autorisé et le parcours utilisateur (attente, activation, retour, erreur). Vérifier le cache hors ligne simulé et la cohérence des fichiers versionnés. Publier la correction, utiliser la page de mise à jour sur le site public, puis relancer les quatre contrôles PWA et les contrôles du jeu. Attendus : v0.2.4, 4/4 contrôles PWA et 33/33 contrôles du jeu réussis ; conserver les échecs historiques et les limites sur appareil réel. Les tags restent inchangés.

Vérification locale avant publication : **60/60 tests Node réussis**, dont deux nouveaux tests de régression (activation seulement sur commande de la page dédiée ; aucun effet avant clic, retour après changement de contrôleur et erreur de préparation). Précache, hors ligne simulé et conservation des autres caches vérifiés ; script généré à jour et syntaxe des scripts PWA vérifiée.

Pour sortir d’une ancienne version bloquée : ouvrir directement [la page de mise à jour](https://clemyfleur.github.io/code_secret/update.html), attendre sa préparation puis choisir « Appliquer la mise à jour et ouvrir le jeu ». La partie de cette fenêtre redémarre. La mise à jour utilise l’activation explicite `skipWaiting()` puis le changement de contrôleur, selon le [cycle de vie documenté des service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API/Using_Service_Workers#updating_your_service_worker). Aucune activation forcée n’a lieu au simple chargement de la page.

### Vérification publique du parcours de mise à jour

Le [déploiement du commit `38a4d3b51128cb36a74a7b4a649d7d3238807180`](https://github.com/clemyfleur/code_secret/actions/runs/46865417403) a réussi le 2 décembre 2026. Dans la session du navigateur intégré de Codex qui restait bloquée en v0.2.0, la page `update.html` s’ouvre et annonce « La mise à jour est prête ». Le bouton devient disponible ; aucune navigation n’est déclenchée avant le clic. Après le clic, retour à l’accueil : **v0.2.4**, compteur **0/10**, historique vide et message « Jeu prêt hors connexion sur cet appareil ». La reprise est donc vérifiée sur cette session sans effacement manuel des données du site. La raison précise pour laquelle les fermetures précédentes n’avaient pas libéré l’ancien contrôleur reste indéterminée ; le nouveau parcours supprime cette dépendance à la fermeture de tous les clients.

### Résultats des 4 contrôles PWA après correction

Banc public : [PWA v0.2.4](https://clemyfleur.github.io/code_secret/test/pwa.html?verification=20261202-v024), lancé une fois après l’activation. Application : `https://clemyfleur.github.io/code_secret/#installer`. Version effectivement affichée et exigée par le banc : **v0.2.4**.

| Contrôle automatisé | Résultat observé | Statut |
| --- | --- | --- |
| Guide, QR affiché et URL publique exacte | Guide présent, QR chargé aux dimensions attendues, lien public exact | Réussi |
| Manifeste et icônes sous `/code_secret/` | Manifeste et icônes accessibles, périmètre et dimensions corrects | Réussi |
| Application normale jouable à 375 px | v0.2.4, API absente, un coup donne 1 essai et 1 ligne, aucun débordement avec les guides ouverts | Réussi |
| Service worker et ressources en cache | Bon périmètre, fichiers v0.2.4 présents dans le cache, indication de disponibilité hors connexion, aucune mise à jour en attente | Réussi |

```text
OK Guide présent, QR affiché, URL publique exacte
OK Manifeste et icônes servis sous le sous-répertoire courant
OK Application normale jouable à 375 px, guide sans débordement
OK Service worker actif dans le bon périmètre et fichiers prêts en cache
NON VÉRIFIÉ : décodeur QR indisponible dans ce navigateur.

4 contrôles PWA réussis ; 0 échec.
Version : v0.2.4
Application : https://clemyfleur.github.io/code_secret/#installer
Installation réelle et mode avion : à confirmer sur appareil.
```

### Contrôle complémentaire du jeu et limites

Le banc des 33 contrôles du jeu a également été relancé : **33/33 réussis**, mais son rapport relève **v0.2.3** à son URL de test habituelle `?autre=conserve&test=1`. Il ne constitue donc pas une preuve de 33 contrôles sur v0.2.4. Les quatre contrôles PWA ci-dessus ont, eux, vérifié v0.2.4 en mode normal, et les 60 tests Node portent sur les sources v0.2.4. Aucun changement des règles du moteur n’a été introduit dans cette correction.

Le décodage QR, le scan physique, l’installation sur appareil et la réouverture en mode avion restent non vérifiés ici. Les échecs sur v0.2.0 sont conservés dans les sections historiques suivantes. `jalon-2` reste sur `46fc65e` (v0.2.3) ; cette correction v0.2.4 et son compte rendu sont publiés sur `main`, sans modifier aucun des quatre tags.

## Nouvelle vérification PWA après fermeture · 2 décembre 2026

Plan avant exécution : fermer les onglets du jeu publié et de ses bancs de test afin de libérer les anciennes pages contrôlées par le service worker. Rouvrir le banc PWA public, lancer les quatre contrôles et relever la version réellement affichée. Attendus : application v0.2.3, 4/4 contrôles réussis, aucun échec ; conserver le résultat précédent et signaler toute limite. Publier uniquement le README sans modifier les tags.

### Fermeture, réouverture et version observée

Le 2 décembre 2026, les cinq onglets du jeu et de ses bancs de test présents dans le navigateur intégré de Codex ont été fermés. L’inventaire de ce navigateur ne contenait alors plus que la page GitHub de la release. Le banc PWA public a été rouvert et lancé. Il a encore chargé une application affichant **v0.2.0**, avec le message « Une mise à jour est prête », puis donné **3 réussites et 1 échec**.

Le banc a été refermé ; après vérification de l’absence d’onglet du jeu dans ce navigateur et une attente supplémentaire de dix secondes, une seconde ouverture et une seconde exécution ont donné le même résultat. Les deux exécutions sont distinctes de l’essai précédent conservé ci-dessous. Le déploiement du commit [`52c6c070cce455876f7acbe0a751a2800e9c666f`](https://github.com/clemyfleur/code_secret/actions/runs/46864333785) avait réussi avant ces tentatives ; ses changements depuis `46fc65e` sont documentaires.

### Résultat des 4 contrôles PWA

| Contrôle | Attendu | Observé aux deux tentatives | Statut |
| --- | --- | --- | --- |
| Guide et QR affiché | Guide complet, QR chargé et lien public exact | Validé | Réussi |
| Manifeste et icônes | Ressources accessibles, démarrage dans le bon sous-répertoire et dimensions correctes | Validé | Réussi |
| Application normale à 375 px | API absente, un coup produit un essai et une ligne, aucun débordement avec les guides ouverts | Validé sur la v0.2.0 effectivement affichée | Réussi sur cette version |
| Service worker, cache et indication hors connexion | Bon périmètre, ressources en cache et indication « hors connexion » | Échec sur l’indication à l’écran ; message de mise à jour prête toujours présent | Échoué |

Rapport identique aux deux tentatives :

```text
OK Guide présent, QR affiché, URL publique exacte
OK Manifeste et icônes servis sous le sous-répertoire courant
OK Application normale jouable à 375 px, guide sans débordement
ÉCHEC après 3 réussites : État hors ligne absent
```

Dernier [banc exécuté](https://clemyfleur.github.io/code_secret/test/pwa.html?verification=20261202-apres-fermeture-2), application chargée : `https://clemyfleur.github.io/code_secret/#installer`. **Les quatre contrôles PWA sur v0.2.3 restent non validés**, puisque cette version n’a pas été chargée en mode normal lors de ces tentatives. Fermer les onglets accessibles n’a pas suffi dans cette session ; la cause précise du maintien de l’ancienne version reste à diagnostiquer. Aucun cache n’a été vidé, aucune activation de service worker n’a été forcée et aucun fichier du jeu n’a été changé. Le décodage QR complémentaire n’a pas été atteint ; installation et mode avion sur appareil réel restent à vérifier. Les 33 contrôles du jeu ne sont pas relancés ici : leur succès précédent sur v0.2.3 est conservé ci-dessous.

Seul ce compte rendu est ajouté au README ; les quatre tags sont conservés.

## Vérifications sur GitHub Pages · 2 décembre 2026

Plan consigné avant exécution : ouvrir les bancs publics [du jeu](https://clemyfleur.github.io/code_secret/test/browser.html?verification=20261202-v023) et [de la PWA](https://clemyfleur.github.io/code_secret/test/pwa.html?verification=20261202-v023) dans le navigateur intégré de Codex. Chaque banc ouvre ses propres parties de test ; le banc du jeu utilise l’API de la même interface avec des états connus. Lancer une fois chaque série et relever les rapports, la version affichée, l’URL de l’application et le commit déployé. Attendus : 33 contrôles du jeu réussis et 4 contrôles PWA réussis, aucun échec, jeu v0.2.3 et cache correspondant. Signaler séparément tout contrôle non disponible, l’installation et le mode avion sur appareil réel. Les tags doivent rester inchangés.

Exécution le **2 décembre 2026**, dans le navigateur intégré de Codex, sur GitHub Pages en HTTPS. Le déploiement du commit [`638c0058f89ad74bff5ca2e4c0c8de28e60b7a5a`](https://github.com/clemyfleur/code_secret/actions/runs/46863899551) était terminé avec succès avant ces essais. Ce commit modifie uniquement le README par rapport au commit du jeu `46fc65e` associé à `jalon-2`. Les deux bancs ont été lancés une fois chacun.

### Les 33 contrôles du jeu

**Résultat : 33/33 réussis, 0 échec.** Version affichée : **v0.2.3**. Application indiquée par le rapport : `https://clemyfleur.github.io/code_secret/?autre=conserve&test=1`.

Les contrôles automatisés de la vraie interface et de son API couvrent notamment les neuf scénarios d’indices, les répétitions, les entrées invalides sans consommation, la synchronisation écran/API, les copies indépendantes, le redémarrage, la victoire au dixième essai et la défaite. Les nouveaux contrôles passent aussi : raccourcis sur la case au focus, effacement des quatre positions à 1 440, 390 et 320 px, révélation volontaire après défaite aux quatre formats et historique de dix essais sans débordement à 320 px. Le mode normal n’expose pas l’API.

Fin du rapport observé :

```text
33 vérifications réussies ; 0 échec.
Version testée : v0.2.3
Application : https://clemyfleur.github.io/code_secret/?autre=conserve&test=1
```

### Les 4 contrôles PWA

**Résultat : 3/4 réussis, 1 échec.** Le banc public ouvre `https://clemyfleur.github.io/code_secret/#installer`. Dans cette session, cette application normale affiche encore **v0.2.0**, alors que le banc du jeu ci-dessus affiche v0.2.3. Le guide indique : « Une mise à jour est prête. Elle sera appliquée après fermeture de toutes les fenêtres du jeu et réouverture. Votre partie en cours reste disponible. »

| Contrôle automatisé | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Guide, QR affiché et URL publique | Guide complet, QR chargé et lien vers le guide public | Contrôle validé | Réussi |
| Manifeste et icônes | Manifeste accessible, démarrage dans `/code_secret/`, dimensions des icônes correctes | Contrôle validé | Réussi |
| Jeu normal à 375 px et guide | API absente, un coup donne 1 essai et 1 ligne ; aucun débordement, guides ouverts compris | Contrôle validé sur l’application affichant v0.2.0 | Réussi sur cette version |
| Service worker, cache et indication hors connexion | Bon périmètre, ressources en cache et mention « hors connexion » | `État hors ligne absent` ; le message visible annonce une mise à jour prête | Échoué |

Rapport observé :

```text
OK Guide présent, QR affiché, URL publique exacte
OK Manifeste et icônes servis sous le sous-répertoire courant
OK Application normale jouable à 375 px, guide sans débordement
ÉCHEC après 3 réussites : État hors ligne absent
```

La différence de version et le message sont compatibles avec une ancienne version servie par le service worker et une mise à jour en attente. Cette interprétation n’établit pas un échec du jeu hors connexion : le banc s’arrête sur l’indication attendue à l’écran. Aucun cache ni service worker n’a été supprimé ou forcé à s’activer pendant cet essai. Il reste à fermer les fenêtres du jeu puis rouvrir le site et relancer le banc pour vérifier la PWA v0.2.3. Le décodage QR complémentaire, placé après le quatrième contrôle, n’a pas été atteint. L’installation, le scan physique et la réouverture en mode avion sur téléphone restent à confirmer sur appareil réel.

Cette publication ajoute uniquement ces résultats au README. Aucun changement du jeu ni des tags n’est demandé.

## Livraison du 2 décembre 2026 · jalon-2

À la demande de l’utilisatrice, les changements du jour sont regroupés en v0.2.3 : effacement explicite d’un choix, révélation volontaire du secret après défaite, raccourcis de couleur sur la case au focus, tests et consignes `AGENTS.md` actualisés. Cette livraison est publiée dans le commit [`46fc65e`](https://github.com/clemyfleur/code_secret/commit/46fc65e9c10158d546f4968b99262607036d8d86), associé au tag [`jalon-2`](https://github.com/clemyfleur/code_secret/releases/tag/jalon-2). L’ancienne cible `9a3f8fb` est conservée sous `jalon-2-avant-20261202` ; `jalon-1` et `jalon-2-avant-pwa` sont inchangés.

Les mentions « local » et « non publié » dans les comptes rendus ci-dessous décrivent l’état au moment de ces essais, avant cette livraison. Les résultats locaux de v0.2.3 sont 58/58 tests Node, 33/33 contrôles de l’interface/API et 4/4 contrôles PWA. La synchronisation du script généré a été vérifiée de nouveau avant le commit. Ces résultats ne constituent pas une vérification du nouveau déploiement public.

L’essai sur téléphone physique reste à effectuer sur la version publiée : refus d’une proposition de trois couleurs sans changement du compteur ni de l’historique, puis validation de quatre couleurs donnant un essai et une ligne d’historique. Consigner l’appareil, le système, le navigateur, la date, la version et les résultats réellement observés, conformément à `AGENTS.md`.

## Comparaison avec le jeu de Mathilde · compte rendu transmis le 2 décembre 2026

Compte rendu de l’utilisatrice, conservé tel que fourni :

> J’ai comparé mon jeu à celui de Mathilde. Les 56 cas lancés sur mon jeu ont réussi. Chez Mathilde, les 12 scénarios de calcul des indices ont donné les résultats attendus à l’écran, y compris avec des répétitions. Une proposition incomplète ne consomme pas d’essai, mais le message « Couleur non autorisée » ne dit pas qu’il manque des couleurs. J’ai aussi constaté que le code secret est affiché après une défaite. Huit séries restent à lancer dès que le point d’entrée `window.codeSecretTest` sera disponible.

Les versions/commits des deux jeux, l’environnement et la date d’exécution de cette comparaison ne sont pas précisés dans le compte rendu. Ces résultats rapportés sont distincts des contrôles locaux de Codex décrits ci-dessous ; les huit séries annoncées restent à exécuter. Aucun nouveau test n’a été lancé pour cette mise à jour documentaire.

## Raccourcis de couleur sur la case au focus · 2 décembre 2026

Le retour fourni sur Chromium à 1 440 × 1 000 indique qu’aucun raccourci de couleur utilisable n’a été trouvé. L’interface précédente ne gérait pas de raccourci explicite ; les listes conservaient seulement le comportement natif du navigateur.

Choix : utiliser les chiffres **1 rouge, 2 bleu, 3 vert, 4 jaune, 5 orange, 6 violet**. Aller sur une case avec Tab (liste fermée), puis taper un chiffre : seule la case au focus change, avec sa pastille ; le focus reste sur cette case. Aucun déplacement automatique et aucune validation. Les chiffres du pavé numérique fonctionnent lorsque celui-ci produit un chiffre ; Maj reste autorisé, notamment pour le clavier AZERTY. Ctrl, Alt, Meta et la composition de texte sont ignorés. Les listes natives et l’effacement restent disponibles.

Avant essais : démarrer une partie connue avec un essai déjà validé ; tester les six chiffres dans chacune des quatre cases, vérifier les autres cases, la pastille, le focus, le compteur, l’historique et l’état API. Vérifier qu’un chiffre hors des cases, un raccourci modifié et une saisie après fin de partie ne changent rien. Les touches Tab, flèches et Entrée gardent leur comportement natif. Tester aussi de vraies frappes sur l’interface en 1 440 × 1 000 et contrôler l’aide sur petit écran.

**Exécution locale du 2 décembre 2026, v0.2.3**, Node.js v24.22.3 et navigateur intégré de Codex, à `http://127.0.0.1:4178/code_secret/` :

| Vérification | Obtenu | Statut |
| --- | --- | --- |
| Tests Node existants du moteur et de la PWA | 58/58 réussis | Réussi |
| Vraie interface/API | 33/33 contrôles réussis ; nouveau contrôle avec 24 associations chiffre/case, puis modificateurs, composition, saisie hors case et fin de partie | Réussi |
| Ciblage du focus et effets de bord | Seule la case au focus et sa pastille changent ; focus conservé, aucune validation ni modification de l’état API, du compteur ou de l’historique | Réussi |
| Autres touches et états | Ctrl/Alt/Meta et composition ignorés, Maj autorisé ; Tab/flèches/Entrée non interceptés ; aucun effet après victoire ou défaite | Réussi dans le contrôle d’événements |
| Frappes réelles en 1 440 × 1 000 | Case 3 + 6 → violet ; Tab puis 2 → case 4 bleue ; Maj+Tab puis 5 → case 3 orange, case 4 toujours bleue, cases 1 et 2 vides ; compteur 0/10, historique vide | Réussi |
| Chiffre avec focus hors d’une case | Focus sur « Nouvelle partie », frappe 1 : aucun choix modifié et aucun essai | Réussi par frappe réelle |
| Aide au clavier et petit écran | Aide visible et associée aux quatre listes ; page à 320 px sans débordement (largeur utile et totale : 305 px), lecture par défilement vertical | Réussi |
| PWA | 4/4 contrôles réussis, cache v0.2.3 préparé et ressources servies sous `/code_secret/` | Réussi |

Le contrôle automatisé utilise des événements clavier sur la vraie interface ; l’essai de frappes et Tab/Maj+Tab complète cette vérification. Aucun essai sur clavier physique AZERTY, lecteur d’écran, Firefox ou WebKit n’est revendiqué. Captures locales : `outputs/raccourcis-focus-1440.jpg` et `outputs/raccourcis-aide-320.jpg`. Rapports bruts : `work/raccourcis-browser-20261202.txt` et `work/raccourcis-pwa-20261202.txt`.

Les sources et le script livré sont synchronisés ; version du jeu, du cache et URL des ressources actualisées en v0.2.3. Les modifications sont locales, non publiées sur GitHub/Pages. Les améliorations précédentes (effacement et révélation volontaire après défaite) sont conservées ; aucun tag n’a été modifié.

## Voir le code après une défaite, au choix du joueur · 2 décembre 2026

Les cinq observations fournies signalent qu’aucune solution visible ne peut être identifiée après défaite, tout en précisant qu’une révélation ne fait pas partie des règles communes. L’utilisatrice a finalement demandé une **option volontaire « Voir le code » après la défaite**. Cette personnalisation est supplémentaire aux règles communes ; elle ne change pas le contrat API 0.2.

Après dix essais sans victoire, le joueur peut choisir « Voir le code » ou « Nouvelle partie ». Avant son choix, la zone de solution est cachée et vide : aucune couleur du secret n’est préchargée dans le HTML. Après le clic, le code de cette même partie apparaît dans l’ordre, avec quatre pastilles et les noms des couleurs. Le focus va au titre « Le code secret ». Le compteur et l’historique ne changent pas. Une nouvelle partie vide et masque la solution, sans révéler son nouveau secret. Aucune commande de révélation n’est proposée pendant une partie, avant son démarrage ou après une victoire.

Le contrôleur local de l’interface possède une capacité de lecture du secret qui renvoie une copie uniquement à l’état `lost`. Cette capacité n’est pas exposée dans `window.codeSecretTest` : `getState`, les retours de mutations et les données de rendu du moteur gardent leur forme sans secret/solution, même après le clic. L’interface et l’API continuent à piloter une seule instance de partie.

Vérification prévue avant essais : secret rouge–rouge–bleu–vert, dix propositions de quatre bleus ; vérifier `lost`, dix essais et dix lignes, bouton disponible mais solution vide et cachée. Tester « Nouvelle partie » sans révéler, puis repartir d’une nouvelle défaite connue. Cliquer sur « Voir le code », vérifier les quatre couleurs dans l’ordre et les pastilles, le focus, l’état API et l’historique inchangés. Contrôler avant/après révélation à 1 440 × 1 000, 1 280 × 900, 390 × 844 et 320 × 568, y compris après un appel refusé en fin de partie. Après « Nouvelle partie », aucune ancienne solution ne doit subsister. Les observations Firefox et WebKit fournies ne seront pas présentées comme des essais exécutés ici.

**Exécution locale du 2 décembre 2026, v0.2.2**, Node.js v24.22.3 et navigateur intégré de Codex, sous `http://127.0.0.1:4177/code_secret/` :

| Vérification | Résultat observé | Statut |
| --- | --- | --- |
| Tests Node du moteur, des copies, du contrôleur de révélation et de la PWA | 58/58 réussis ; lecture refusée hors défaite, copie du bon secret en fin perdue, absence de capacité de révélation dans l’API commune | Réussi |
| Banc de la vraie interface et API | 32/32 contrôles réussis, dont les deux choix après défaite | Réussi |
| Avant le clic | Bouton proposé après défaite uniquement, zone de solution cachée et vide ; dix essais et dix lignes conservés | Réussi |
| Nouvelle partie sans révéler | Partie redémarrée, historique vide et aucune ancienne solution dans le DOM | Réussi |
| Révélation à secret connu | Rouge–rouge–bleu–vert affiché dans l’ordre avec les bons noms et pastilles ; compteur à 10/10 et état API/historique inchangés ; focus sur le titre | Réussi |
| Formats 1 440 × 1 000, 1 280 × 900, 390 × 844 et 320 × 568 | Contrôles de disposition avant/après révélation sans débordement horizontal ; inspection visuelle complémentaire sur les deux formats mobiles | Réussi dans le navigateur disponible |
| Refus après révélation puis redémarrage | Solution conservée après refus d’un onzième coup ; nouvelle partie : zone vide et cachée, bouton masqué, compteur/historique remis à zéro | Réussi |
| PWA sous le sous-répertoire | 4/4 contrôles réussis : manifeste, icônes, guide, jeu et cache v0.2.2 ; décodeur QR du navigateur indisponible | Réussi pour les contrôles exécutés |
| Firefox, WebKit, toucher réel et lecteur d’écran | Non exécutés ici | À vérifier |

Un essai visuel en mode normal a aussi été exécuté : dix propositions de quatre bleus, défaite, puis clic « Voir le code ». La solution affichée était jaune–jaune–orange–rouge, cohérente avec les indices 0/0 de cette partie aléatoire ; compteur à dix et historique de dix lignes conservés. Les tests à secret imposé ci-dessus vérifient en plus l’égalité exacte avec le secret attendu.

Preuves locales hors des sources : `outputs/revelation-avant-choix-390.jpg`, `outputs/revelation-apres-choix-390.jpg`, `outputs/revelation-apres-choix-320.jpg`, et rapports `work/revelation-browser-20261202.txt` / `work/revelation-pwa-20261202.txt`. Ces changements, y compris l’amélioration de l’effacement déjà préparée, sont locaux et non publiés. Aucun tag n’a été modifié. Le script livré a été régénéré et le cache/les ressources versionnées sont préparés pour v0.2.2.

## Effacer un choix avant validation · 2 décembre 2026

Les cinq observations fournies (Chromium ordinateur, formats mobiles émulés 390 × 844 et 320 × 568, Firefox et WebKit ordinateur) signalent qu’aucune commande d’effacement n’a été identifiée et précisent qu’un bouton dédié n’est pas une exigence ajoutée. Il s’agit de retours fournis par l’utilisatrice, pas de cinq tests exécutés dans cette intervention.

Avant modification, la liste permet de revenir à la valeur vide « Choisir… », sans expliquer que cela efface une couleur. Choix retenu : conserver les quatre listes natives, y proposer « Effacer ce choix » lorsqu’une couleur est sélectionnée et expliquer ce geste près de la proposition. Aucun bouton supplémentaire. L’effacement concerne uniquement la saisie en cours et ne modifie pas une proposition déjà validée.

Vérification prévue avant essais : partir d’une partie connue avec un essai déjà enregistré ; choisir quatre couleurs, effacer successivement chacune des quatre positions depuis sa liste, vérifier la pastille vide et les trois autres choix conservés. Attendus : compteur, historique et état API inchangés par l’édition ; validation incomplète refusée sans essai ; proposition complétée ensuite acceptée. Redémarrage : quatre valeurs vides et libellés « Choisir… ». Vérifier l’aide et les commandes à 320 × 568, 390 × 844 et 1 440 × 1 000, puis relancer les contrôles du moteur, de l’interface et de la PWA.

**Exécution locale le 2 décembre 2026, v0.2.1**, sous Node.js v24.22.3 et dans le navigateur intégré à Codex, à `http://127.0.0.1:4175/code_secret/` :

| Vérification | Obtenu | Statut |
| --- | --- | --- |
| Moteur/API et PWA, tests Node | 55/55 réussis, dont les validations et le cache hors ligne simulé | Réussi |
| Vraie interface et API | 31/31 contrôles réussis ; nouveau contrôle couvrant les quatre positions dans trois formats, soit 12 cas d’effacement | Réussi |
| Effacer avant validation | Option « Effacer ce choix » disponible après sélection ; valeur et pastille effacées, trois autres choix conservés ; compteur et historique inchangés | Réussi |
| Valider après effacement | Refus `invalid-length` sans consommation ; après correction, proposition acceptée ; redémarrage rétablit les libellés initiaux | Réussi |
| Inspection à 320 × 568, 390 × 844 et 1 440 × 1 000 | Aide et commandes consultables par défilement vertical ; aucun débordement horizontal | Réussi |
| Clavier sur la deuxième position à 320 × 568 | Liste ouverte, touche Début puis Entrée : retour à « Choisir… », pastille vide ; les trois autres couleurs restent, compteur 0/10, historique vide | Réussi |
| PWA réelle sous `/code_secret/` | 4/4 contrôles réussis, manifeste et icônes servis, cache v0.2.1 prêt ; décodeur QR du navigateur indisponible | Réussi pour les quatre contrôles exécutés |
| Firefox, WebKit et toucher réel | Non exécutés ici : seuls le navigateur intégré et les formats de page simulés étaient disponibles | À vérifier |

L’aide est reliée aux quatre listes par `aria-describedby`, mais aucun essai au lecteur d’écran n’est revendiqué. Captures locales hors du projet : `outputs/effacer-choix-320.jpg`, `outputs/effacer-choix-390.jpg`, `outputs/effacer-choix-1440.jpg`. Les comptes rendus bruts sont conservés dans `work/effacer-choix-browser-20261202.txt` et `work/effacer-choix-pwa-20261202.txt`.

Le script livré a été régénéré. La version du jeu et celle du cache passent à v0.2.1 ; les URL versionnées sont actualisées pour la prochaine livraison PWA. Ces changements sont locaux et ne sont pas encore publiés sur GitHub ou GitHub Pages. Aucun tag n’est modifié.

## Repères Git : jalon-1, jalon-2 et sauvegardes

État vérifié sur GitHub le **2 décembre 2026**, après le remplacement de `jalon-2` explicitement confirmé par l’utilisatrice :

| Tag | Commit associé | Contenu |
| --- | --- | --- |
| [jalon-1](https://github.com/clemyfleur/code_secret/tree/jalon-1) | `99d8ad6f6a9b5f00f7b6a84e17690cdddf807c4a` | Première remise, conservée sans modification |
| [jalon-2](https://github.com/clemyfleur/code_secret/releases/tag/jalon-2) | `46fc65e9c10158d546f4968b99262607036d8d86` | Jeu v0.2.3 : effacement, révélation volontaire après défaite, raccourcis clavier, tests et consignes actualisés ; PWA, QR code et procédure d’installation conservés |
| [jalon-2-avant-20261202](https://github.com/clemyfleur/code_secret/tree/jalon-2-avant-20261202) | `9a3f8fb1efe2a8602d6e9f046cdc07bd581d7d21` | Sauvegarde de la cible précédente de `jalon-2`, jeu v0.2.0 avec PWA, QR code et procédure d’installation |
| [jalon-2-avant-pwa](https://github.com/clemyfleur/code_secret/tree/jalon-2-avant-pwa) | `0731e8ca59b1aef2244d6aa597b9e9127e4dd7f2` | Sauvegarde de l’ancienne cible de `jalon-2`, avant les ajouts PWA |

Le 25 novembre, `jalon-2` avait été déplacé sur `9a3f8fb` pour inclure la PWA et sa procédure, avec sauvegarde de la version précédente sous `jalon-2-avant-pwa`. Le 2 décembre, à la demande explicite de l’utilisatrice, il a été remplacé sur `46fc65e` pour inclure les améliorations du jour. La cible `9a3f8fb` et ses notes de release sont conservées sous [`jalon-2-avant-20261202`](https://github.com/clemyfleur/code_secret/releases/tag/jalon-2-avant-20261202). `jalon-1` et `jalon-2-avant-pwa` restent inchangés. La [release Jalon 2](https://github.com/clemyfleur/code_secret/releases/tag/jalon-2) présente la v0.2.3.

Cette actualisation du README est un commit documentaire ultérieur sur `main` : elle ne déplace aucun des quatre tags et n’est pas ajoutée rétroactivement au contenu figé de `jalon-2`. GitHub Pages suit `main`, indépendamment des tags. Les mentions de tags « inchangés » dans les comptes rendus décrivent leur état au moment de ces opérations, avant les remplacements explicites de `jalon-2`.

## PWA installable · préparation et vérification du 25 novembre 2026

État initial : jeu statique v0.1.4, sans manifeste ni service worker. Choix : conserver le nom « Code secret » et les règles ; icône originale à quatre pions, installation progressive, cache des seuls fichiers du jeu, aucune sauvegarde de partie. Le QR code vise `https://clemyfleur.github.io/code_secret/#installer` pour ouvrir le jeu directement sur le guide. Les tags ont été conservés pendant cette préparation ; `jalon-2` a ensuite été actualisé sur demande explicite, avec la sauvegarde décrite ci-dessus.

Avant essais : vérifier le manifeste et les dimensions des icônes ; décoder le QR pour retrouver cette URL ; exécuter les tests du moteur, du cache hors ligne et du guide d’installation ; relancer les 30 contrôles de l’interface ; inspecter le guide en 375 px. Attendus : mêmes règles/API, aucun débordement, aucune API exposée en mode normal, service worker limité au dossier du jeu, ressources disponibles en cache, guide utilisable même sans bouton d’installation natif. Vérifier le chargement sous `/code_secret/`. Les tests simulés de réseau coupé seront distingués d’un véritable essai en mode avion, et l’installation réelle sur iPhone, Android et ordinateur restera à confirmer sur ces appareils.

### Installer Code secret

Ouvrir le [jeu et son guide](https://clemyfleur.github.io/code_secret/#installer), ou scanner le QR. Le code contient exactement cette URL, sans redirection ni suivi. Conserver sa marge blanche et ses proportions à l’impression.

![QR code vers Code secret et son guide](assets/qr-code-secret.png)

[QR PNG de 656 × 656 px](assets/qr-code-secret.png) · [QR vectoriel SVG](assets/qr-code-secret.svg)

- **iPhone/iPad** : Safari → Partager → Sur l’écran d’accueil → Ajouter ; activer « Ouvrir comme app web » si proposé.
- **Android** : bouton « Installer Code secret » si proposé, sinon menu du navigateur → Installer l’application / Ajouter à l’écran d’accueil.
- **Ordinateur** : Chrome/Edge → icône ou menu d’installation ; Safari sur Mac compatible → Fichier → Ajouter au Dock. Sans commande d’installation, le jeu reste jouable dans le navigateur.

Le nom affiché est **Code secret**. L’icône originale à quatre pions existe en PNG 192 et 512 px, en version maskable 512 px et en icône Apple 180 px ; `assets/icon.svg` est la source graphique. Le bouton natif apparaît seulement après `beforeinstallprompt` ; le guide reste accessible à tous. Sources : [MDN installation](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Making_PWAs_installable), [invitation native](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/How_to/Trigger_install_prompt), [Apple](https://support.apple.com/guide/iphone/iphea86e5236/ios).

### Procédure sur téléphone : installation et test hors connexion

Cette procédure est à exécuter sur votre téléphone. Elle décrit un essai prévu : sa présence dans le README ne signifie pas qu’une installation réelle ou un test en mode avion a déjà été effectué.

**Installer à partir du QR code**

1. Affichez le QR code sur un ordinateur ou sur papier, puis scannez-le avec l’appareil photo du téléphone.
2. Ouvrez le lien dans **Safari sur iPhone** ou **Chrome sur Android**. Si le lien s’ouvre dans une messagerie, utilisez son menu pour l’ouvrir dans le navigateur. Vérifiez l’adresse : `https://clemyfleur.github.io/code_secret/#installer`, sans `?test=1`.
3. Avec Internet activé, attendez le message **« Jeu prêt hors connexion sur cet appareil »** dans le guide d’installation.
4. Sur **iPhone**, choisissez **Partager → Sur l’écran d’accueil → Ajouter** ; activez « Ouvrir comme app web » si proposé. Sur **Android**, touchez **Installer Code secret**, ou choisissez **⋮ → Installer l’application / Ajouter à l’écran d’accueil**, puis confirmez. Les intitulés peuvent varier selon la version du navigateur.
5. Repérez l’icône à quatre pions nommée **Code secret** sur l’écran d’accueil ou dans les applications. Ouvrez le jeu depuis cette icône une première fois **avec Internet**, puis attendez à nouveau le message de disponibilité hors connexion. Cette étape prépare aussi le contexte de l’application installée.

**Vérifier sans Internet**

État de départ : application installée, ouverte une première fois en ligne depuis son icône, message « prêt hors connexion » affiché. Attendu : une nouvelle partie doit pouvoir démarrer après fermeture et réouverture sans réseau.

1. Fermez le jeu ; ne vous contentez pas de le laisser au premier plan.
2. Activez le **mode avion**, puis vérifiez que le **Wi-Fi est également désactivé**.
3. Rouvrez **Code secret depuis son icône**, sans réactiver Internet.
4. Choisissez quatre couleurs, puis touchez **Valider le code**.
5. Vérifiez les résultats attendus dans le tableau ci-dessous, puis touchez **Nouvelle partie**.

| Contrôle | Résultat attendu |
| --- | --- |
| Réouverture sans réseau | Le jeu, ses couleurs et ses commandes se chargent |
| Première proposition complète | Compteur à **1/10**, une ligne dans l’historique et un indice affiché |
| Cohérence de l’affichage | Même indice dans le message et la ligne de l’historique ; aucune erreur de chargement |
| Nouvelle partie | Compteur à **0/10**, historique vide, sélections réinitialisées et commandes actives |

La réouverture démarre une nouvelle partie : la progression précédente n’est pas sauvegardée. Ce test vérifie l’usage hors connexion ; un indice obtenu avec un secret aléatoire inconnu ne prouve pas à lui seul l’exactitude du calcul.

**Si le chargement échoue** : réactivez Internet, ouvrez le jeu depuis son icône, attendez le message « prêt hors connexion », puis fermez et recommencez le test. Si le problème persiste, notez l’étape, le message et l’appareil avant d’envisager une correction. Réactivez vos connexions à la fin de l’essai.

**Trace à compléter après l’essai réel**

| Date | Téléphone / système | Navigateur / version | Version du jeu | Nom et icône corrects | Réouverture en mode avion | Proposition et historique | Nouvelle partie | Obtenu / statut |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| À renseigner | À renseigner | À renseigner | À relever dans le pied de page | À vérifier | À vérifier | À vérifier | À vérifier | Non exécuté dans le cadre de cette procédure |

### Hors connexion et mises à jour

Après une première ouverture HTTPS (ou localhost en développement), attendre « Jeu prêt hors connexion sur cet appareil ». Seuls le jeu, le guide, les icônes et le QR sont précachés ; le cache est propre au sous-répertoire. Les pages de tests et les requêtes `?test=1` ne sont pas servies par ce cache ; le mode test n’enregistre pas de service worker.

La partie reste en mémoire : fermer, recharger ou rouvrir démarre une nouvelle partie. Le navigateur ou l’utilisateur peut effacer le cache ; une visite en ligne le prépare à nouveau. Une mise à jour attend la fermeture de toutes les fenêtres et onglets du jeu avant activation, sans rechargement forcé d’une partie. Incrémenter ensemble la version de `sw.js`, les URL des ressources versionnées et celle du jeu lors d’une livraison affectant le précache. Seuls les anciens caches de ce jeu et de ce sous-répertoire sont supprimés.

### Vérifications PWA du 25 novembre 2026

Version v0.2.0 ; Node.js v24.22.3 et navigateur intégré de Codex, serveur local sous `http://127.0.0.1:4174/code_secret/`.

| Vérification | Résultat local |
| --- | --- |
| Moteur et API | 45/45 tests Node réussis |
| Manifeste/icônes, isolation et cache hors ligne, invitation à installer | 10/10 tests Node réussis, dont réseau coupé et événements d’installation simulés |
| Vraie interface et API | 30/30 contrôles navigateur réussis sur v0.2.0 |
| Manifeste/icônes servis, guide et jeu à 375 px, service worker actif et cache réel | 4/4 contrôles PWA navigateur réussis |
| Inspection visuelle du guide | Texte et QR lisibles ; largeur totale et utile de 360 px, aucun débordement |
| Décodage du QR dans ce navigateur | Non vérifié : `BarcodeDetector` indisponible ; scan réel à confirmer |

**Après publication le 25 novembre 2026** : GitHub Pages a déployé avec succès le commit `efc7ddb73a2c8fe61849ab1c65aa35726df6f4f9`. Les 29 fichiers distants, PNG compris, ont été comparés aux fichiers locaux par leur empreinte Git : identiques. Sur l’adresse publique et la v0.2.0 affichée : **30/30 contrôles du jeu et 4/4 contrôles PWA réussis, 0 échec**. Le service worker est actif dans `/code_secret/`, les ressources attendues sont dans le cache réel et les trois guides sont ouvrables. Inspection visuelle et mesure à 375 × 844 px : largeur totale 360 px, égale à la largeur utile avec barre verticale ; aucun débordement. Le décodeur QR du navigateur est indisponible sur le site public également.

Reproduire avec le [banc du jeu](https://clemyfleur.github.io/code_secret/test/browser.html?pwa=0.2.0) et le [banc PWA](https://clemyfleur.github.io/code_secret/test/pwa.html?release=0.2.0). Capture du guide conservée localement hors du dépôt : `outputs/pwa-guide-mobile.jpg`. Le cache réel observé ne constitue pas à lui seul une preuve de réouverture en mode avion. Lors de cette première publication PWA, les tags n’avaient pas changé ; le remplacement de `jalon-2` est intervenu ensuite et figure dans les repères Git ci-dessus.

Restent à vérifier sur appareils : installation réelle sur iPhone/Android/ordinateur, nom et icône sur l’écran d’accueil, fermeture puis réouverture en mode avion, passage d’une version installée à la suivante. Les simulations ne remplacent pas ces essais.

### Organisation et vérification PWA

`manifest.webmanifest` décrit l’installation ; `src/pwa.js` gère l’invitation et les messages ; `sw.js` prépare le cache ; `assets/` contient les icônes et QR. Aucun service externe ni dépendance n’est ajouté au jeu.

```sh
node --test test/game.test.js test/pwa.test.js
node --check src/pwa.js
node --check sw.js
```

`test/pwa.html` et `test/pwa.js` vérifient la vraie PWA. Pour reproduire le sous-répertoire Pages en PowerShell, définir `$env:BASE_PATH='/code_secret/'` et `$env:PORT='4174'`, puis lancer `node scripts/serve.js`. Ouvrir `/code_secret/test/browser.html` et `/code_secret/test/pwa.html`. Le serveur écoute en local ; un téléphone utilise l’adresse publique HTTPS.

Jeu solo statique : quatre couleurs à retrouver en dix essais, utilisable au clavier et sur petit écran. Aucune dépendance à installer pour le jeu, aucun compte, serveur applicatif, service d’IA ou stockage de données personnelles.

Depuis la v0.1.4, chaque partie normale choisit **quatre couleurs au hasard parmi les six, avec répétitions possibles**, y compris après « Nouvelle partie ». Le secret reste inchangé pendant la partie. Deux tirages peuvent donner le même code par hasard. Le code fixe introduit en v0.1.3 a été retiré ; le tirage suit à nouveau l’exigence de l’énoncé et du contrat commun 0.2. L’API de test conserve la possibilité d’imposer explicitement un secret via `startGame({ secret: [...] })`. Le cas guidé conserve son secret rouge – rouge – bleu – vert, indépendant de la partie principale.

## Démarrer et vérifier

Pour jouer, extraire **tout le ZIP**, puis double-cliquer sur `index.html`. Le dossier `dist` et le dossier `src` doivent rester à côté du fichier. Aucun serveur ni installation n’est nécessaire pour cette ouverture directe.

Pour développer et lancer les vérifications navigateur, depuis ce dossier, avec Node.js 22 ou plus récent :

```sh
node scripts/serve.js
```

Ouvrir <http://127.0.0.1:4173/>. Arrêter avec Ctrl+C. Les tests navigateur en cadre utilisent HTTP pour accéder à la page depuis le cadre parent.

Après toute modification de `src/game.js` ou `src/app.js`, exécuter `node scripts/build.js`. Le script classique `dist/app.js` est généré et livré dans le ZIP ; il doit également être enregistré dans Git. `node scripts/build.js --check` vérifie qu’il correspond aux sources.

```sh
node --test test/game.test.js
node --check src/game.js
node --check src/app.js
node --check scripts/serve.js
node --check test/browser.js
```

Les raccourcis `npm start`, `npm test` et `npm run check` sont disponibles si npm est installé. Aucun `npm install` nécessaire. Ouvrir ensuite <http://127.0.0.1:4173/test/browser.html> et cliquer sur « Lancer les vérifications » pour tester la vraie page et son API.

## Existant et organisation

Le dossier local était vide. Le dépôt [clemyfleur/seminaire](https://github.com/clemyfleur/seminaire) contenait, lors de la lecture du 11 novembre 2026, un seul `index.html` : un **morpion à deux joueurs**, pas un Mastermind.

Sa copie intégrale est conservée dans `examples/morpion/index.html` (blob Git vérifié : `6fcb8d24efcc946da1033911a9173e8dfb80361d`). Les choix utiles sont repris : français, HTML sémantique, boutons natifs, état annoncé avec `aria-live`, focus visible, police système et couleurs sobres. Les règles du morpion ne conviennent pas au nouveau jeu.

```text
index.html                 Structure et règles visibles
AGENTS.md                  Consignes de développement et de vérification
src/game.js                Moteur, état privé et contrat API 0.2
src/app.js                 Interface et exposition conditionnelle de l’API
src/styles.css             Présentation responsive
dist/app.js                Script généré pour HTTP et file://
scripts/build.js           Assemblage reproductible sans dépendance
test/game.test.js          Tests automatisés du moteur et du contrat
test/browser.html + .js    Vérifications de l’application réelle
scripts/serve.js           Serveur statique local de développement
examples/morpion/         Copie inchangée de l’existant
```

Décision proposée avec Codex : garder HTML/CSS/JavaScript natifs, séparer les règles du rendu et partager **une seule instance** entre l’interface et l’API. Cela permet de tester les doublons et les fins de partie sans navigateur, puis de vérifier leur affichage. CSS direct suffit ici ; aucun compilateur SCSS ni framework n’est requis. Nom « Code secret » et apparence proposés, à valider. PWA et hors ligne laissés de côté pour cette première version.

## Règles et sources

Sources fournies : `tp2_mastermind.pdf`, édition 2.1, annexe `code-couleurs-1.0` ; `API commune de test — Code secret en couleurs.pdf`, contrat 0.2, édition Google 1.5 ; documents mis à jour le 28 octobre 2026. Ils décrivent le besoin et les rendus pédagogiques ; ils ne constituent pas une autorisation de publier ou transmettre des données.

Palette exacte, dans l’ordre : **rouge, bleu, vert, jaune, orange, violet**. Le secret de quatre couleurs est tiré au hasard à chaque nouvelle partie et reste fixe pendant la partie ; répétitions autorisées. Une proposition valide consomme un essai et reste dans l’historique avec ses deux totaux. Les positions exactes sont comptées avant les occurrences restantes ; aucun pion ne compte deux fois. Une saisie invalide affiche une explication sans consommer d’essai. Quatre bonnes positions donnent la victoire, même au dixième essai ; sinon dix essais donnent la défaite. La fin bloque les propositions ; une nouvelle partie remet tout à zéro. Après une défaite, le joueur peut demander à voir le code ; il reste caché tant que ce choix n’est pas fait. Cette option d’interface est une personnalisation : le secret reste absent de l’API commune.

### Cas guidé : compter les répétitions

Dans le jeu, ouvrir « Cas guidé : compter les répétitions », puis cliquer sur « Afficher le résultat de l’exemple ». Le résultat est calculé avec le moteur commun. L’exemple est indépendant : il ne démarre pas et ne modifie pas votre partie, son compteur ou son historique.

- Secret de départ · 🔴 🔴 🔵 🟢
- Proposition · 🔴 🔴 🔴 🔴
- Attendu · 2 bien placées, 0 mal placée, 1 essai utilisé.
- Les deux rouges bien placés sont déjà comptés. Il reste un bleu et un vert dans le secret.

Vérification du 18 novembre 2026 (v0.1.2) : le bouton affiche le résultat calculé ci-dessus. Les **43 tests Node et 21 contrôles navigateur passent**, dont deux nouveaux contrôles confirmant que l’exemple ne modifie pas la partie principale, avant son démarrage ou pendant une partie en cours. Le fichier `dist/app.js` a été régénéré pour conserver l’ouverture directe de `index.html`.

## API 0.2

### Audit du contrat du 25 novembre 2026

Contrat relu : édition Google 1.5 du 28 octobre 2026, six pages. Au début de cet audit, les 16 fichiers du projet local correspondent au dépôt `main` (`bc463b665e021fd71d5490e90339c8787c6b9b87`). L’API 0.2 est déjà implémentée : `createGame(render)` crée la partie principale dans `src/app.js` ; la même instance reçoit les actions du formulaire, celles de « Nouvelle partie » et les appels via `window.codeSecretTest`. Le cas guidé reste un exemple séparé et n’est pas utilisé pour répondre aux tests de la partie principale.

**Plan** : conserver le moteur et cette intégration, compléter les contrôles navigateur qui manquent, puis exécuter les contrôles locaux et disponibles sur le site publié. Ne pas réécrire une API déjà présente sans défaut identifié.

Attendus consignés avant les nouveaux contrôles navigateur :

| Contrôle complémentaire | Résultat attendu | Obtenu |
| --- | --- | --- |
| Formes de retour et configuration | Getters synchrones, mutations sous forme de promesses, configuration exacte, état sérialisable sans secret | Conforme, écran mis à jour avant résolution |
| Proposition avant démarrage | Priorité `game-not-started`, aucune partie démarrée | Conforme, aucun essai ni historique ajouté |
| Validations via l’API réelle | Type avant longueur avant couleur ; refus sans essai ni changement d’historique ; explication visible | Conforme pour les 13 entrées invalides contrôlées |
| Démarrages invalides via l’API réelle | Promesse rejetée avec `Error`, `code` et message ; état et HTML inchangés | Conforme pour les 12 options invalides contrôlées |
| Protection des données et getters | Modifier entrées, réponses et configuration ne change pas la partie ; getters sans effet sur l’écran et l’erreur | Conforme, copies et rendu conservés |
| Trois couleurs saisies dans l’interface | `invalid-length`, compteur et historique conservés après un essai valide ; proposition complète suivante acceptée | Conforme, puis victoire à 2 essais visible et relue par l’API |
| Fin perdue et redémarrage | Priorité `game-finished`, partie figée, redémarrage depuis `lost` remettant tout à zéro | Conforme, compteur, historique, sélections et erreur remis à zéro |
| Mauvaises valeurs du paramètre test | API absente pour `test=0` et `test=true` | Conforme, partie normale prête |

Résultats exécutés le **25 novembre 2026**, jeu **v0.1.4** :

| Vérification | Environnement et version | Résultat observé |
| --- | --- | --- |
| Tests automatisés du moteur et du contrat | Node.js v24.22.3, sources locales identiques à `main` au début de l’audit | **45/45 réussis** |
| Cohérence du script généré et analyses syntaxiques | `build.js --check`, moteur, interface, serveur, script livré et banc navigateur local | Conforme, aucune erreur |
| Application réelle, API et interface, huit contrôles complémentaires inclus | Navigateur intégré de Codex, `http://127.0.0.1:4173/test/browser.html`, v0.1.4 | **30/30 réussis, 0 échec** |
| Application publiée, banc existant | Même navigateur, `https://clemyfleur.github.io/code_secret/test/browser.html`, v0.1.4 affichée, publication de `main` bc463b6 | **22/22 réussis, 0 échec** |

Les contrôles navigateur sont automatisés par la page de vérification, lancée manuellement. Les neuf exemples T01 à T09 donnent les indices attendus, identiques dans l’état et à l’écran. Les victoires, la défaite au dixième, la remise à zéro, le rechargement et l’absence d’API en mode normal passent aussi. Aucun écart fonctionnel détecté ne justifie de modifier le moteur : l’intégration déjà présente est conservée. Seuls ce README et le banc `test/browser.js` ont été complétés ; la version du jeu reste v0.1.4.

### Publication et vérification des 30 contrôles sur Pages

Le **25 novembre 2026**, le README et le banc complété ont été publiés sur `main` dans le commit `955181be03e473ea55291fbb7f447713ef0c9cda`. Le premier chargement public utilisait encore le script de 22 contrôles en cache. Le commit `02a5d5756c9f350843717a884799f16ed5fbbe27` ajoute donc un paramètre de version au chargement de `test/browser.js` dans `test/browser.html`, sans changer le jeu.

Après déploiement réussi de ce commit, le [banc public](https://clemyfleur.github.io/code_secret/test/browser.html?publication=02a5d57) a été exécuté dans le navigateur intégré de Codex : **30 vérifications réussies, 0 échec**, version affichée **v0.1.4**, application testée `https://clemyfleur.github.io/code_secret/?autre=conserve&test=1`. Les huit contrôles complémentaires sont donc désormais publiés et exécutés sur Pages. Le résultat public 22/22 ci-dessus décrit le passage antérieur avec l’ancien banc.

**Limites** : le banc enseignant n’a pas été fourni ni exécuté. Le double-clic `file://`, un contexte navigateur garanti neuf, un smartphone réel, les autres navigateurs et un lecteur d’écran restent à vérifier. La largeur de 320 px vérifiée dans le banc est une simulation. Le tag `jalon-1` n’a pas été modifié et conserve le commit `99d8ad6f6a9b5f00f7b6a84e17690cdddf807c4a`.

Ouvrir `/?test=1` (ou `/nom-du-depot/?test=1` après publication). Attendre la présence de `window.codeSecretTest` dans la console. L’état initial est `not-started` ; sans `test=1`, l’API n’est pas exposée et la partie démarre normalement.

```js
const api = window.codeSecretTest;
api.getConfig(); // synchrone ; version 0.2, règles code-couleurs-1.0
await api.startGame({ secret: ['rouge', 'rouge', 'bleu', 'vert'] });
await api.submitGuess(['rouge', 'bleu', 'rouge', 'rouge']);
// attempts: 1 ; lastResult: { wellPlaced: 1, misplaced: 2 }
api.getState(); // synchrone ; même partie que celle affichée
await api.startGame(); // nouvelle partie : secret aléatoire
```

Attendre chaque mutation avant la suivante. `submitGuess` résout les refus dans `lastError`, selon l’ordre : partie non démarrée, partie terminée, type/tableau dense, longueur, couleur exacte. `startGame` invalide rejette une `Error` avec `code` et `message` sans modifier l’état ni l’écran. Les entrées et sorties sont copiées ; les getters ne modifient rien. Aucun champ `secret` ou `solution` n’est renvoyé.

## Trois scénarios reproductibles (v0.1.3)

Les actions et attendus ci-dessous ont été inscrits avant leur exécution. Chaque scénario repart d’une partie neuve avec le secret connu **rouge – rouge – bleu – vert**. Pour reproduire dans le navigateur, ouvrir le jeu avec `?test=1`, puis utiliser `const api = window.codeSecretTest` dans la console et attendre chaque appel.

**Exécution réalisée le 18 novembre 2026 sur la version locale v0.1.3**, via les méthodes `startGame`, `submitGuess` et `getState` du moteur `src/game.js`, sous Node.js v24.22.3. Les trois scénarios ont été exécutés avec assertions et réussissent. Cette exécution vérifie les états du moteur ; l’affichage et les interactions dans le navigateur n’ont pas été retestés ici. Aucun code du jeu n’a été modifié.

### 1. Compter les rouges sans compter deux fois une occurrence

- **État connu** : `await api.startGame({ secret: ['rouge', 'rouge', 'bleu', 'vert'] })` ; `playing`, 0 essai, historique vide.
- **Action** : `await api.submitGuess(['rouge', 'rouge', 'rouge', 'rouge'])`.
- **Attendu** : 2 bien placées, 0 mal placée ; 1 essai utilisé ; 1 entrée dans l’historique ; partie toujours `playing` ; aucune erreur. Les deux rouges exacts sont déjà comptés : les couleurs restantes du secret sont bleu et vert.
- **Obtenu (v0.1.3)** : `{ wellPlaced: 2, misplaced: 0 }`, `attempts: 1`, `history.length: 1`, `status: 'playing'`, `lastError: null`. **Conforme.**

### 2. Refuser une proposition incomplète sans consommer d’essai

- **État connu** : redémarrer avec le même `startGame` ; `playing`, 0 essai, historique vide.
- **Action** : `await api.submitGuess(['rouge'])`.
- **Attendu** : refus `invalid-length` accompagné d’un message explicatif ; `playing`, toujours 0 essai et historique vide ; `lastGuess` et `lastResult` restent `null`.
- **Obtenu (v0.1.3)** : `lastError.code: 'invalid-length'`, message « Choisissez exactement quatre couleurs. », `status: 'playing'`, `attempts: 0`, `history: []`, `lastGuess: null`, `lastResult: null`. **Conforme.**

### 3. Gagner au dixième et dernier essai

- **État connu** : redémarrer avec le même secret, puis envoyer neuf fois `await api.submitGuess(['bleu', 'bleu', 'bleu', 'bleu'])`. Vérifier `playing`, 9 essais et 9 entrées dans l’historique avant l’action finale.
- **Action** : `await api.submitGuess(['rouge', 'rouge', 'bleu', 'vert'])`.
- **Attendu** : 4 bien placées, 0 mal placée ; victoire `won` ; 10 essais utilisés et 10 entrées dans l’historique ; aucune erreur. La victoire doit être prioritaire sur la limite de dix essais.
- **Obtenu (v0.1.3)** : avant l’action, `playing` à 9 essais ; après l’action, `{ wellPlaced: 4, misplaced: 0 }`, `status: 'won'`, `attempts: 10`, `history.length: 10`, `lastError: null`. **Conforme.**

### Retest de l’interface des trois scénarios

Retest effectué le **18 novembre 2026**, version locale **v0.1.3**, dans le navigateur intégré de Codex, à `http://127.0.0.1:4173/?test=1`. Chaque scénario a été préparé par le bouton « Nouvelle partie » (secret fixe rouge – rouge – bleu – vert), puis exécuté avec les listes de couleurs et le bouton « Valider le code ». Aucun code du jeu n’a été modifié pour ce retest.

| Scénario | Résultat visible obtenu | Comparaison avec l’attendu |
| --- | --- | --- |
| 1. Quatre rouges | Compteur `1 / 10 essais`, indice `2 bien placée(s) · 0 mal placée(s)`, une ligne dans l’historique, 9 essais restants et saisie active | Conforme |
| 2. Seulement la première position rouge, les trois autres sur « Choisir… » | Compteur `0 / 10 essais`, historique vide, 10 essais restants, message « Utilisez uniquement rouge, bleu, vert, jaune, orange ou violet, en minuscules. » | Refus et compteur conformes ; message différent de « Choisissez exactement quatre couleurs. » attendu dans le scénario API |
| 3. Neuf propositions de quatre bleus, puis le code exact | Avant validation : `9 / 10 essais`. Après : `10 / 10 essais`, « Bravo ! Code trouvé en 10 essai(s). », dix lignes dans l’historique, dernier indice `4 bien placée(s) · 0 mal placée(s)`, listes et validation désactivées | Conforme |

**Écart du scénario 2** : le scénario API envoie un tableau d’un seul élément (`['rouge']`), ce qui produit `invalid-length`. L’interface envoie toujours les quatre valeurs des listes ; les trois positions non choisies sont des chaînes vides (`['rouge', '', '', '']`), d’où `invalid-color` et le message différent. Le moteur respecte son ordre de validation dans les deux cas, mais le message de l’interface gagnerait à expliquer explicitement que des positions sont manquantes. Cet écart est signalé, sans correction dans ce retest.

### Correction et nouvelle vérification (v0.1.4)

L’écart décrit ci-dessus concernait la v0.1.3. En v0.1.4, l’interface retire les choix vides avant d’envoyer la proposition au moteur. Une position manquante produit ainsi `invalid-length` et le message **« Choisissez exactement quatre couleurs. »**, sans consommer d’essai ni modifier l’historique. Les propositions complètes conservent leur ordre de gauche à droite ; les validations et priorités d’erreur de l’API restent identiques.

Vérification du 18 novembre 2026 : **45 tests Node et 22 contrôles navigateur réussis**. Le nouveau contrôle navigateur couvre une proposition entièrement vide, un seul rouge et une position manquante au début, au milieu ou à la fin. Le compteur reste à `0 / 10 essais`, l’historique reste vide et le message attendu est affiché dans chaque cas. Une vérification directe avec les listes et le bouton a également confirmé le message corrigé pour un seul rouge.

Les tests du tirage emploient une source aléatoire contrôlée : quatre appels par démarrage sans secret, six couleurs accessibles, répétitions possibles, aucun nouveau tirage pendant une partie et retour au tirage aléatoire après un secret imposé. Ces tests vérifient le mécanisme sans exiger que deux parties aient toujours des codes différents. Les tests à secret connu utilisent désormais explicitement `startGame({ secret: [...] })` : le bouton « Nouvelle partie » ne garantit plus rouge – rouge – bleu – vert.

## Résultats et correction constatée

Vérifications effectuées le **11 novembre 2026**, sous Node.js **24.22.1** et dans le navigateur intégré de Codex :

| Vérification | Attendu | Obtenu |
| --- | --- | --- |
| Tests Node : règles, API, erreurs, copies, cycle de vie | Tous réussis | **43/43** |
| Exemples API T01 à T09, comparés à l’écran | 1/2, 0/2, 0/4, 2/2, 4/0, 2/0, 2/2, 4/0, 1/2 | Tous identiques |
| Ensemble navigateur : API, commandes UI, refus, fins, remise à zéro et rechargement | Tous réussis | **19/19** |
| Compteur et historique après victoire/défaite au dixième | 10 essais ; fin figée | Conforme |
| Largeur simulée de 320 px avec dix essais | Aucun débordement horizontal | Conforme |
| Inspection visuelle | Disposition lisible | Vérifiée à 1280 × 900 et 390 × 844 |
| Clavier : flèche, Tab, validation par Entrée | Un essai ajouté et indice affiché | Conforme |
| Analyse syntaxique des quatre scripts | Aucune erreur | Conforme |

**Correction réelle avant/après** : le premier passage navigateur a échoué après un contrôle réussi : `startGame({secret: ...})` rejetait `invalid-options` quand l’objet venait du cadre parent. Attendu : accepter un objet ordinaire même s’il vient d’un autre contexte JavaScript. Cause : comparaison du prototype avec celui de la page courante. Un test de régression dans `test/game.test.js` reproduisait aussi cet échec. Après correction de `isOrdinaryObject`, le même test passe et la même suite navigateur termine à 19/19. Les options de type tableau, Date ou avec clé inconnue restent refusées. Le lancement Node cible explicitement le fichier de tests afin de ne pas exécuter le script navigateur dans Node.

Ces résultats établissent des contrôles locaux ; ils ne remplacent pas le test enseignant sur l’URL publiée. Le test navigateur est reproductible mais son lancement n’est pas encore automatisé en CI.

**Correction v0.1.1 du chargement par double-clic** : la capture utilisateur montrait « Chargement du jeu… » et aucune sélection de couleur en ouvrant `index.html` avec `file://`. Le navigateur bloquait les modules ES. La page charge maintenant un script classique différé, généré à partir des mêmes sources ; aucune importation réseau ou de module n’est nécessaire au lancement. Après changement, les 43 tests Node et les 19 vérifications navigateur sous HTTP passent à nouveau, et `node scripts/build.js --check` confirme que le fichier livré correspond aux sources. L’outil navigateur interdit la navigation vers `file://` : le double-clic doit donc encore être confirmé dans le navigateur de l’utilisatrice. La validation HTTP ne constitue pas une preuve d’exécution en `file://`.

## Suite, choix à confirmer et limites

### Essai mobile du 25 novembre 2026

État de départ : jeu publié v0.1.4 en mode normal, partie neuve à zéro essai, aperçu Codex de 390 × 844 px. Actions : sélectionner les six couleurs à travers les quatre listes, valider une proposition complète, refuser une saisie incomplète, remplir l’historique jusqu’à dix essais si la partie n’est pas gagnée avant, puis utiliser « Nouvelle partie ». Attendus : commandes accessibles par défilement vertical, noms et pastilles lisibles, indice et compteur actualisés, refus sans consommation, historique consultable et aucune largeur supérieure à celle de la page ; le redémarrage vide l’historique. Il s’agit d’un navigateur de bureau avec dimensions simulées, sans preuve de fonctionnement tactile sur téléphone réel.

**Exécution du 25 novembre 2026** : interactions effectuées dans la vraie interface publiée (sélections et clics pilotés, puis inspection visuelle et mesures du DOM), v0.1.4, `https://clemyfleur.github.io/code_secret/`, 390 × 844 px. Les six couleurs ont été sélectionnées : rouge–bleu–vert–jaune puis orange–violet–vert–jaune. Premier indice observé : 1 bien placée, 2 mal placées ; deuxième : 1 bien placée, 1 mal placée. Le secret est aléatoire : ces indices servent ici à observer le rendu, pas à prouver le calcul à secret connu.

| Contrôle mobile | Obtenu | Statut |
| --- | --- | --- |
| Quatre listes et six couleurs | Sélections possibles, noms et pastilles visibles ; listes de 73,5 × 44 px | Réussi |
| Boutons de validation et redémarrage | Deux boutons visibles dans la largeur, chacun de 149,5 × 46 px | Réussi |
| Proposition complète puis incomplète | Une ligne ajoutée, puis message « Choisissez exactement quatre couleurs. » avec compteur et historique inchangés à 1 | Réussi |
| Historique rempli et fin de partie | Dix lignes, noms des quatre couleurs et indices lisibles ; essai 10 atteint par défilement vertical ; validation désactivée à la défaite | Réussi |
| Débordement horizontal | Largeur de page et de corps 375 px, égale à la largeur utile (390 px moins 15 px de barre verticale) ; aucun élément du jeu ne dépasse horizontalement | Réussi |
| Nouvelle partie | Retour à 0 essai, historique vide, quatre sélections vides et actives, erreur effacée | Réussi |

Preuve visuelle conservée localement hors des sources : `outputs/mobile-390-historique.jpg` (non incluse dans le dépôt). Aucun code du jeu modifié. Cette vérification ne couvre pas le toucher réel, le lecteur d’écran ni un autre navigateur. Compte rendu publié dans le README sur `main` à la demande de l’utilisatrice, sans modifier le tag `jalon-1`.

### Essai en largeur de 375 px du 25 novembre 2026

Test d’interface réalisé sur le [jeu publié](https://clemyfleur.github.io/code_secret/), version affichée **v0.1.4**, dans l’aperçu Codex réglé à **375 × 844 px**. État de départ : partie normale neuve, secret aléatoire inconnu, compteur à zéro et historique vide. Action demandée : jouer un coup puis vérifier commandes, indices et historique sans débordement horizontal. Les attendus étaient définis dans la demande avant l’essai ; ce compte rendu a été ajouté au README après exécution.

Méthode : sélection des couleurs et clic dans la vraie interface par pilotage navigateur, puis inspection visuelle et mesures du DOM. Il s’agit d’un essai ponctuel de l’interface, distinct des 30 contrôles du banc automatisé.

| Comportement vérifié | Attendu | Observé | Statut |
| --- | --- | --- | --- |
| Commandes | Quatre listes utilisables et deux boutons dans la largeur disponible | Rouge, bleu, vert et jaune sélectionnés ; listes de 69,75 × 44 px ; boutons visibles et actifs de 142 × 46 px | Réussi |
| Validation d’un coup | Un seul essai et une ligne ajoutés, sans erreur | Proposition rouge–bleu–vert–jaune acceptée ; compteur 1/10 ; erreur vide ; neuf essais restants | Réussi |
| Affichage des indices | Même indice dans le message et l’historique | 1 bien placée et 1 mal placée dans les deux emplacements | Réussi |
| Historique | Quatre couleurs, leurs noms et l’indice consultables | Une ligne numérotée 01, pastilles et noms lisibles par défilement vertical | Réussi |
| Largeur | Aucun défilement horizontal nécessaire | Largeur totale de page 360 px, égale à la largeur utile (375 px moins 15 px de barre verticale) ; aucun élément du jeu ne dépasse | Réussi |

Aucun problème reproduit, aucune correction du jeu nécessaire. L’exactitude mathématique de l’indice n’est pas établie par cet essai car le secret n’est pas connu. Les six couleurs, les dix lignes d’historique et le redémarrage ne sont pas retestés dans cet essai à 375 px ; ils ont été contrôlés séparément en 390 × 844 px ci-dessus. Le toucher sur téléphone réel et le lecteur d’écran restent à vérifier. Capture conservée localement : `outputs/test-mobile-375-un-coup.jpg` (non incluse dans le dépôt). Aucun nouveau test ni changement de code lors de la publication de ce compte rendu. Les tags `jalon-1` et `jalon-2` restent inchangés.

1. **Cadrage effectué** : deux PDF lus, dépôt examiné, morpion conservé. Le modèle du cours manque encore ; indiquer son emplacement s’il est différent du morpion.
2. **Socle effectué** : moteur, interface, API et vérifications ci-dessus. Confirmer le nom, l’apparence et le choix CSS natif ; SCSS pourra être ajouté si imposé par le cours.
3. **Intégration effectuée** : le jeu occupe la racine du dépôt [clemyfleur/code_secret](https://github.com/clemyfleur/code_secret). Le morpion reste archivé dans `examples/morpion/`.
4. **Publication effectuée** : [jeu GitHub Pages](https://clemyfleur.github.io/code_secret/), branche `main`, dossier racine. Au début de l’audit du 25 novembre, la version publiée correspond à `bc463b665e021fd71d5490e90339c8787c6b9b87`. Le [tag jalon-1](https://github.com/clemyfleur/code_secret/releases/tag/jalon-1) conserve le commit `99d8ad6f6a9b5f00f7b6a84e17690cdddf807c4a`. Les ajouts documentaires ultérieurs ne sont pas inclus rétroactivement dans ce tag. Le serveur Node sert uniquement au développement.
5. **Recette publiée réalisée en partie** : le banc public a été relancé le 25 novembre après publication des huit contrôles complémentaires : **30/30 contrôles réussis**, dont l’absence de l’API hors mode test et la conservation des paramètres avec `test=1`. Un contexte navigateur garanti neuf, un smartphone réel, un lecteur d’écran et d’autres navigateurs restent à vérifier ; noter appareil, navigateur, date et résultat. La simulation de largeur ne vaut pas preuve sur appareil.
6. **Rendus pédagogiques à suivre par l’étudiante** : J1 le 20 novembre 2026, tag `jalon-1` créé ; J2 le 18 décembre 2026, tag `final` à préparer. La remise effective sur Cyberlearn n’est pas vérifiée ici. Heures exactes à vérifier sur Cyberlearn. Prévoir le retour personnel sur le jeu d’un camarade et, à J2, la capsule individuelle de 4 à 5 minutes.

La partie reste en mémoire : recharger efface la progression. Les appels concurrents ne sont pas couverts par le contrat. Le jeu côté client ne prétend pas protéger le secret contre l’inspection technique. Aucun PDF du cours, conversation, identifiant d’accès ou vidéo n’est inclus dans ce paquet.
