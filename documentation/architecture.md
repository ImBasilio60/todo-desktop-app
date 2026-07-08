# Architecture du projet

## Vue d'ensemble

```
┌─────────────────────────────────────────────────────────────┐
│                       Electron                              │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              BrowserWindow (Chromium)                │   │
│  │  ┌────────────────────────────────────────────────┐  │   │
│  │  │              React (Vite)                      │  │   │
│  │  │  ┌─────────┐ ┌─────────┐ ┌───────────────┐   │  │   │
│  │  │  │  Hooks  │ │  API    │ │  Components   │   │  │   │
│  │  │  │ (state) │ │(client) │ │  (UI/UX)      │   │  │   │
│  │  │  └─────────┘ └─────────┘ └───────────────┘   │  │   │
│  │  └────────────────────────────────────────────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │ REST (HTTP)                      │
│                          ▼                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              Django REST Framework                   │   │
│  │  ┌─────────┐ ┌─────────┐ ┌──────────┐ ┌─────────┐  │   │
│  │  │  Views  │ │Services │ │Serializers│ │ Filters │  │   │
│  │  └─────────┘ └─────────┘ └──────────┘ └─────────┘  │   │
│  └──────────────────────────────────────────────────────┘   │
│                          │ ORM                              │
│                          ▼                                  │
│  ┌──────────────────────────────────────────────────────┐   │
│  │                    SQLite                             │   │
│  └──────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
```

## Flux de communication

1. Electron démarre Django (process enfant) et ouvre BrowserWindow
2. React s'affiche dans BrowserWindow (chargé depuis Vite dev ou build)
3. L'utilisateur interagit avec React
4. React envoie des requêtes HTTP à Django via Axios
5. Django traite la requête (Views → Services → ORM → SQLite)
6. Django répond en JSON
7. React met à jour l'interface utilisateur

## Patterns architecturaux

- **Service Layer**: TodoService encapsule la logique métier
- **Repository implicite**: Django ORM fait office de repository
- **DTO**: Serializers transforment les modèles en JSON
- **Observer**: React hooks observent les changements d'état
- **Strategy**: Filtres et tris sont des stratégies interchangeables
