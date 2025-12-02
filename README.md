# Flo App

Application web guidée pour créer des pitch decks impactants avec l'IA.

## Description

Flo est une application web simple, ludique et pédagogique qui guide les consultants en Design Digital dans l'utilisation de l'IA à travers un workflow clair et structuré pour créer des pitch decks professionnels.

## Fonctionnalités

- **Workflow guidé en 9 étapes** : De la sélection du brief à l'évaluation finale
- **Génération de briefs automatiques** : Adaptés par secteur et domaine
- **Techniques de storytelling** : Hero's Journey, Problème→Tension→Résolution, Before/After/Bridge, JTBD
- **Intégration LLM** : Support pour GPT, Gemini, Claude, Llama, Perplexity
- **Génération de prompts** : Pour Gamma, SlidesAI et Google Slides
- **Système de scoring** : Évaluation avec badges (Pitch Master)
- **IA Checkpoints** : Alertes sur les biais, risques et impacts environnementaux
- **Contrôle qualité** : Checklist interactive pour valider le travail

## Stack Technique

- **Framework** : Next.js 14 (App Router)
- **Language** : TypeScript
- **Styling** : Tailwind CSS
- **UI Components** : shadcn/ui
- **Police** : Inter (proche de Google Sans)
- **Stockage** : localStorage (JSON)

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build de production
npm run build

# Démarrer le serveur de production
npm start
```

## Structure du projet

```
flo-app/
├── app/                    # Pages Next.js
│   ├── layout.tsx         # Layout principal
│   ├── page.tsx           # Page d'accueil
│   └── workflow/          # Page workflow
├── components/            # Composants React
│   ├── ui/               # Composants shadcn/ui
│   ├── workflow/         # Composants de workflow
│   ├── FloAvatar.tsx     # Avatar Flo
│   └── VerticalStepper.tsx
├── lib/                   # Utilitaires
│   ├── data/             # Données JSON (briefs, storytelling, LLMs)
│   └── utils/            # Fonctions utilitaires
└── types/                # Types TypeScript
```

## Charte Graphique

- **Couleur principale** : Poppy Red (#f8485e)
- **Couleur secondaire** : Gris foncé (#3c3c3a)
- **Background** : Light Grey (#efeeee)
- **Couleurs secondaires** : Poppy Light (#fca2ae), Poppy Lighter (#fddade), Aqua (#d7ebe7), Beige (#efeadc)

## Workflow

1. **Introduction** : Présentation de Flo
2. **Sélection du brief** : Choix secteur × domaine
3. **Objectif du pitch** : Définition des objectifs et CTA
4. **Storytelling** : Choix de la technique narrative
5. **Brainstorm LLM** : Génération de storyline
6. **Prompt final** : Génération du prompt pour l'outil choisi
7. **Génération** : Instructions pour créer le deck
8. **Contrôle qualité** : Checklist de validation
9. **Score & Badge** : Évaluation finale

## Développement

L'application est conçue pour être intégrée dans Google Sites via iframe. Aucun login n'est requis.

## License

ISC

