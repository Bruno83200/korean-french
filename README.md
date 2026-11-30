# 프랑스어 첫걸음 — Bonjour !

Application web statique pour apprendre le **français** aux locuteurs du **coréen standard** (Corée du Sud). L'interface est entièrement en coréen, les contenus (mots, exemples, prononciation) sont en français.

Pensée pour être hébergée gratuitement sur **GitHub Pages**, sans backend ni base de données.

## Fonctionnalités

- **158 mots de base** répartis en 10 thèmes : salutations, nombres, famille, nourriture, voyages, temps, quotidien/achats, adjectifs, corps/santé, présentation de soi.
- Pour chaque mot : article et genre (남성 / 여성 / 복수), traduction coréenne, **transcription IPA**, **exemple français** avec traduction coréenne.
- **Cartes de révision** avec révélation du sens, puis auto-évaluation (« 다시 볼게요 » / « 알겠어요 »).
- **Répétition espacée** légère (intervalles de 1, 2, 4, 7 puis 15 jours) et file « 복습 » quotidienne.
- **Prononciation** gratuite via l'API Web Speech du navigateur (`fr-FR`), avec choix de la voix et de la vitesse. Chaque mot et chaque exemple peuvent être écoutés séparément, ou ensemble (« 단어 + 예문 듣기 ») pour entendre le mot en contexte.
- **Quiz** de 10 questions par thème ou en mode aléatoire : lecture → sens, écoute → sens, sens → français. Meilleur score enregistré.
- **Recherche** dans le dictionnaire (français ou coréen), y compris dans les exemples.
- Suivi de progression, série de jours consécutifs (🔥), le tout sauvegardé dans le `localStorage` du navigateur.
- Raccourcis clavier : `Space` révéler, `1` à revoir, `2` acquis.
- Design responsive, accessible (focus visible, libellés ARIA), sans dépendance externe ni police téléchargée.

## Démarrer en local

Aucun build n'est nécessaire :

```bash
cd french-vocab-ko
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

Ou avec Node :

```bash
npx serve .
```

> L'API de synthèse vocale nécessite une page servie en `http://` ou `https://` (pas `file://`) et fonctionne mieux dans Chrome, Edge ou Safari.

## Déployer sur GitHub Pages

1. Créer un dépôt GitHub (par exemple `french-for-koreans`) et y pousser ce dossier :
   ```bash
   git init
   git add .
   git commit -m "V1 : vocabulaire français pour locuteurs coréens"
   git branch -M main
   git remote add origin https://github.com/VOTRE-COMPTE/french-for-koreans.git
   git push -u origin main
   ```
2. Sur GitHub : **Settings → Pages**.
3. Dans **Build and deployment**, choisir **Deploy from a branch**, puis `main` et `/ (root)`.
4. Attendre une minute : l'app est disponible sur `https://VOTRE-COMPTE.github.io/french-for-koreans/`.

Le fichier `.nojekyll` est inclus pour éviter que GitHub Pages ignore certains fichiers. Aucun workflow GitHub Actions n'est requis.

## Structure du projet

```
french-vocab-ko/
├── index.html          # structure de la page (interface coréenne)
├── favicon.svg         # icône tricolore
├── css/
│   └── styles.css      # design system, composants, responsive
├── js/
│   ├── data.js         # ← tout le contenu : thèmes, mots, IPA, exemples, conseils
│   └── app.js          # routage, révision espacée, quiz, réglages, synthèse vocale
├── .nojekyll
└── README.md
```

## Ajouter ou modifier du vocabulaire

Tout le contenu se trouve dans `js/data.js`. Chaque thème ressemble à ceci :

```js
{
  id: "greetings",
  icon: "👋",
  ko: "인사와 표현",        // titre coréen
  fr: "Salutations et politesse",
  tip: "Conseil pédagogique affiché en haut du thème…",
  words: [
    {
      fr: "Bonjour",       // mot français sans article
      art: "",             // "le", "la", "les", "l'" ou "" (vide)
      g: "",               // "m", "f", "p" ou "" (vide)
      ko: "안녕하세요 (낮 인사)",
      ipa: "[bɔ̃ʒuʁ]",
      exFr: "Bonjour, Madame !",
      exKo: "안녕하세요, 부인!"
    }
  ]
}
```

Les identifiants de mots sont générés automatiquement (`id-du-theme-index`). Si vous réordonnez des mots, les progrès enregistrés peuvent ne plus correspondre ; c'est sans gravité pour une V1, mais à garder en tête si vous publiez de grosses modifications.

## Prononciation

L'application utilise `window.speechSynthesis` avec la langue `fr-FR` :

- aucune clé API, aucun fichier audio, aucun coût ;
- la qualité dépend des voix installées sur l'appareil de l'utilisateur ;
- si aucune voix française n'est disponible, le navigateur utilise sa voix par défaut.

Pour une prononciation plus naturelle et identique partout, une évolution possible est d'enregistrer des fichiers MP3/OGG (par exemple avec un locuteur natif) et de les brancher dans `speak()` : il suffit de remplacer l'appel à `SpeechSynthesisUtterance` par la lecture d'un élément `<audio>`.

## Choix linguistiques

- **Coréen standard contemporain** (coréen de Séoul, celui de l'éducation, des médias et des manuels en Corée du Sud) : pas de dialectes, pas d'argot, pas de variantes nord-coréennes. C'est la variété comprise par l'ensemble du public visé.
- **Hangul** uniquement, sans romanisation.
- Le français est présenté avec ses difficultés spécifiques pour un coréenphone : genre et articles, conjugaison, ordre des mots, prononciation (/ʁ/, /y/, /ø/, nasales, liaisons), faux amis, système numérique.
- Quelques conseils pédagogiques par thème rappellent les points de contraste (par exemple : *frère*/*sœur* ne distinguent pas l'âge ni le sexe, contrairement au coréen ; l'âge se dit avec *avoir*).

## Compteurs et progression

Les compteurs de l'accueil se mettent à jour **à chaque évaluation**, que ce soit :

- dans une carte d'étude : **« 알겠어요 »** (acquis pour l'instant) ou **« 다시 볼게요 »** (à revoir) ;
- dans un quiz : chaque **réponse correcte** compte comme un « 알겠어요 », chaque **erreur** comme un « 다시 볼게요 ».

Règles appliquées :

- **학습 중** (en cours d'apprentissage) : mot évalué au moins une fois mais pas encore stabilisé.
- **외운 단어** (acquis) : même mot réussi **3 fois** (cartes ou quiz confondus).
- **오늘 복습** (à réviser aujourd'hui) : mot dont l'échéance de révision est atteinte, ou mot raté au quiz/carte.
- **🔥 연속 학습** (série de jours) : augmente chaque jour où au moins une évaluation a lieu.
- Les **meilleurs scores de quiz** sont conservés séparément (affichés sur la page 퀴즈) et ne remplacent pas la progression par mot.

La répétition espacée utilise les intervalles **1, 2, 4, 7 puis 15 jours**. Une réponse fausse remet le compteur de réussites du mot à zéro et le replace immédiatement dans « 오늘 복습 ».

## Feuille de route possible

- Leçons de grammaire courtes en coréen (genre, articles, présent, passé composé).
- Entraîneur de conjugaison.
- Fichiers audio enregistrés (remplacement de la synthèse vocale).
- Mode hors ligne complet (PWA) et synchronisation optionnelle.
- Parcours progressifs A1 → A2 et évaluations de niveau.

## Licence

Code et contenus fournis tels quels, libres d'adaptation pour votre projet. Pensez à ajouter le fichier `LICENSE` de votre choix (MIT conseillé) avant de publier le dépôt.
