================================================================================
                        TO-DO DESKTOP - README
================================================================================

1. PRÉSENTATION DU PROJET
================================================================================

1.1 Objectif
-----------
To-Do Desktop est une application de gestion de tâches (todo list) conçue
comme un projet de référence (template) pour le développement d'applications
desktop modernes. Son objectif principal est de démontrer et d'encadrer
les bonnes pratiques de développement en combinant trois technologies majeures :
Django REST Framework pour le backend, React pour le frontend et Electron pour
le desktop.

Ce projet sert de modèle réutilisable (boilerplate professionnel) pour créer
des applications desktop plus complexes.

1.2 Architecture générale
-------------------------
L'architecture suit un modèle三层 (three-tier) classique mais moderne :

  [Electron]
      |  (BrowserWindow)
      v
  [React + Vite]              <-- Frontend (SPA)
      |  (HTTP/JSON - REST)
      v
  [Django REST Framework]      <-- Backend (API)
      |  (ORM - SQLite)
      v
  [SQLite]                     <-- Base de données

1.3 Technologies utilisées
--------------------------
- Backend  : Python 3.12+, Django 5.0, Django REST Framework 3.15
- Frontend : React 18, TypeScript 5.5, Vite 5, Axios 1.7
- Desktop  : Electron 31
- Base     : SQLite (développement), PostgreSQL/MySQL (production future)
- Outils   : django-filter, django-cors-headers, concurrently

1.4 Choix techniques
--------------------
- Django + DRF : Framework backend mature, batteries-included, ORM puissant,
  écosystème riche pour les APIs REST.
- React + Vite   : Performance (HMR instantané), TypeScript natif, écosystème
  moderne, flexibilité.
- Electron  : Multiplateforme (Windows, Linux, macOS), accès au système de
  fichiers, mise à jour automatique possible.
- SQLite  : Aucune configuration serveur, fichier unique, parfait pour le
  desktop et le développement.
- Service Layer : Découplage entre les vues et la logique métier pour une
  meilleure testabilité et évolutivité.
- Axios : Client HTTP robuste avec intercepteurs, timeout, et gestion
  d'erreurs intégrée.


2. ARBORESCENCE COMPLÈTE
================================================================================

todo-desktop/
├── backend/
│   ├── config/
│   │   ├── __init__.py
│   │   ├── settings.py
│   │   ├── urls.py
│   │   ├── wsgi.py
│   │   └── asgi.py
│   ├── todos/
│   │   ├── migrations/
│   │   │   └── __init__.py
│   │   ├── __init__.py
│   │   ├── admin.py
│   │   ├── apps.py
│   │   ├── exceptions.py
│   │   ├── filters.py
│   │   ├── models.py
│   │   ├── pagination.py
│   │   ├── serializers.py
│   │   ├── services.py
│   │   ├── tests.py
│   │   ├── urls.py
│   │   └── views.py
│   ├── .env.example
│   ├── manage.py
│   └── requirements.txt
├── documentation/
│   └── architecture.md
├── electron/
│   ├── main.ts
│   ├── preload.ts
│   └── tsconfig.json
├── frontend/
│   ├── public/
│   │   └── electron-preload.js
│   ├── src/
│   │   ├── api/
│   │   │   ├── client.ts
│   │   │   └── todoApi.ts
│   │   ├── components/
│   │   │   ├── ErrorBoundary.tsx
│   │   │   ├── LoadingSpinner.tsx
│   │   │   ├── TodoFilter.tsx
│   │   │   ├── TodoForm.tsx
│   │   │   ├── TodoItem.tsx
│   │   │   ├── TodoList.tsx
│   │   │   ├── TodoSearch.tsx
│   │   │   └── TodoSort.tsx
│   │   ├── hooks/
│   │   │   └── useTodos.ts
│   │   ├── types/
│   │   │   └── todo.ts
│   │   ├── utils/
│   │   │   ├── constants.ts
│   │   │   └── formatters.ts
│   │   ├── App.tsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.tsx
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── tsconfig.json
│   ├── tsconfig.node.json
│   └── vite.config.ts
├── scripts/
│   ├── build.sh
│   ├── setup.sh
│   ├── start-all.sh
│   ├── start-backend.sh
│   ├── start-electron.sh
│   └── start-frontend.sh
├── .env.example
├── .gitignore
├── package.json
└── README.txt


3. DESCRIPTION DE CHAQUE DOSSIER
================================================================================

3.1 backend/
-----------
Contient l'API Django REST Framework. Dossier racine du backend.
- config/     : Configuration Django (settings, URLs racines, WSGI/ASGI).
- todos/      : Application Django principale (modèle, vues, services, etc.).
- manage.py   : Point d'entrée Django (migrations, runserver, tests, etc.).
- requirements.txt : Dépendances Python.
- .env.example     : Variables d'environnement pour le backend.

3.2 frontend/
------------
Contient l'application React (Vite + TypeScript).
- src/api/      : Client HTTP Axios et fonctions d'appel API.
- src/components/ : Composants React réutilisables.
- src/hooks/    : Hooks React personnalisés (logique métier).
- src/types/    : Types TypeScript (interfaces, énumérations).
- src/utils/    : Fonctions utilitaires et constantes.
- public/       : Fichiers statiques publics.

3.3 electron/
------------
Contient le code Electron pour l'encapsulation desktop.
- main.ts   : Processus principal Electron (fenêtre, démarrage Django).
- preload.ts: Script de préchargement (contextBridge).
- tsconfig.json: Configuration TypeScript spécifique à Electron.

3.4 scripts/
-----------
Scripts shell d'automatisation (setup, démarrage, build).

3.5 documentation/
----------------
Documentation complémentaire (diagrammes d'architecture).


4. DESCRIPTION DE CHAQUE FICHIER
================================================================================

4.1 Backend - config/
--------------------

__init__.py
  Rôle : Marque config/ comme un package Python.
  Utilisé par : L'import système de Django.
  Dépendances : Aucune.

settings.py
  Rôle : Configuration centrale du projet Django.
  Pourquoi : Django nécessite un module de settings.
  Contenu : Base de données, apps installées, middleware, CORS, DRF config.
  Utilisé par : manage.py, wsgi.py, asgi.py, tous les modules Django.
  Dépendances : python-dotenv (DJANGO_SECRET_KEY, DEBUG, etc.).

urls.py
  Rôle : Routage des URLs racines du projet.
  Pourquoi : Point d'entrée des requêtes HTTP.
  Routes : /admin/ → Django Admin, /api/ → todos.urls.
  Utilisé par : Django (request → URL resolver).
  Dépendances : todos.urls, admin.site.urls.

wsgi.py
  Rôle : Point d'entrée WSGI pour serveurs de production (Gunicorn).
  Pourquoi : Interface standard entre Django et le serveur HTTP.
  Utilisé par : Gunicorn, serveurs WSGI.
  Dépendances : settings.py.

asgi.py
  Rôle : Point d'entrée ASGI pour serveurs asynchrones.
  Pourquoi : Préparation pour WebSockets et async futur.
  Utilisé par : Serveurs ASGI (Daphne, Uvicorn).
  Dépendances : settings.py.

4.2 Backend - todos/
-------------------

__init__.py
  Rôle : Marque todos/ comme un package Python.
  Utilisé par : L'import système de Django.

admin.py
  Rôle : Configuration de l'interface d'administration Django.
  Pourquoi : Permet de gérer les todos via /admin/.
  Utilisé par : Django Admin.
  Dépendances : models.py (Todo).

apps.py
  Rôle : Configuration de l'application Django todos.
  Pourquoi : Django a besoin de cette classe pour détecter l'app.
  Utilisé par : Django (INSTALLED_APPS).
  Dépendances : Aucune.

models.py
  Rôle : Définition du modèle de données Todo.
  Pourquoi : Représentation SQL via l'ORM Django.
  Champs : id, title (CharField 255), description (TextField), completed
    (BooleanField), created_at (DateTimeField), updated_at (DateTimeField).
  Utilisé par : serializers.py, services.py, admin.py, views.py, tests.py.
  Dépendances : django.db.models.

serializers.py
  Rôle : Transformation modèle ↔ JSON (DTO - Data Transfer Object).
  Pourquoi : DRF nécessite des serializers pour la validation et la
    désérialisation des requêtes/réponses.
  Utilisé par : views.py.
  Dépendances : models.py (Todo).

services.py
  Rôle : Couche service (logique métier).
  Pourquoi : Sépare la logique métier des vues (Service Layer pattern).
    Améliore la testabilité et la réutilisabilité. Applique SRP (SOLID).
  Méthodes : get_all_todos, get_todo_by_id, create_todo, update_todo,
    delete_todo, toggle_todo.
  Utilisé par : views.py.
  Dépendances : models.py (Todo), exceptions.py (TodoNotFoundError).

views.py
  Rôle : Point d'entrée HTTP (contrôleur).
  Pourquoi : Gère les requêtes entrantes, appelle la couche service,
    retourne des réponses JSON via DRF.
  Implémente : ViewSet DRF avec list, create, retrieve, partial_update,
    destroy, toggle (action personnalisée).
  Utilisé par : urls.py (routage).
  Dépendances : models.py, serializers.py, services.py, filters.py,
    exceptions.py, pagination.py.

urls.py
  Rôle : Routage des URLs de l'API todos.
  Pourquoi : Définit les endpoints REST (/api/v1/todos/).
  Routes :
    GET    /api/v1/todos/           → list
    POST   /api/v1/todos/           → create
    GET    /api/v1/todos/{id}/      → retrieve
    PATCH  /api/v1/todos/{id}/      → partial_update
    DELETE /api/v1/todos/{id}/      → destroy
    POST   /api/v1/todos/{id}/toggle/ → toggle
  Utilisé par : config/urls.py.
  Dépendances : views.py (TodoViewSet).

filters.py
  Rôle : Filtres de requête pour l'API (django-filter).
  Pourquoi : Permet de filtrer les todos par statut, dates de création/
    modification via les paramètres de requête (?completed=true).
  Utilisé par : views.py (filterset_class).
  Dépendances : models.py (Todo).

exceptions.py
  Rôle : Gestion centralisée des erreurs.
  Pourquoi : Fournit des exceptions métier (TodoNotFoundError) et un
    gestionnaire global (core_exception_handler) qui remplace le
    gestionnaire par défaut de DRF.
  Utilisé par : services.py (exception levée), settings.py
    (EXCEPTION_HANDLER configuré globalement).
  Dépendances : rest_framework.

pagination.py
  Rôle : Pagination standardisée des résultats.
  Pourquoi : Évite de charger des milliers de todos en une seule requête.
    Configure page_size=50, max_page_size=200.
  Utilisé par : views.py (pagination_class), settings.py
    (DEFAULT_PAGINATION_CLASS).
  Dépendances : rest_framework.pagination.

tests.py
  Rôle : Tests unitaires et d'intégration de l'API.
  Pourquoi : Garantit le bon fonctionnement des endpoints et la non-
    régression. Couvre : CRUD, filtres, recherche, tri, validation.
  Utilisé par : python manage.py test.
  Dépendances : models.py, Django TestCase, DRF APIClient.

manage.py
  Rôle : Point d'entrée en ligne de commande Django.
  Pourquoi : Interface CLI pour les commandes Django (runserver, migrate,
    test, shell, etc.).
  Utilisé par : Le développeur, scripts/setup.sh, scripts/build.sh.
  Dépendances : Django, config/settings.py.

requirements.txt
  Rôle : Dépendances Python du projet.
  Pourquoi : Installation reproductible via pip install -r.
  Contient : django, djangorestframework, django-filter,
    django-cors-headers, python-dotenv, gunicorn.
  Utilisé par : pip, scripts/setup.sh.

4.3 Frontend - src/api/
----------------------

client.ts
  Rôle : Instance Axios configurée pour l'API.
  Pourquoi : Centralise la configuration HTTP (baseURL, timeout, headers,
    intercepteurs d'erreur). Évite la duplication.
  Intercepteurs : Transforme les erreurs HTTP en messages français.
  Utilisé par : todoApi.ts.
  Dépendances : axios, constants.ts (API_BASE_URL).

todoApi.ts
  Rôle : Fonctions d'appel à l'API todos (couche API).
  Pourquoi : Encapsule les appels HTTP et typage des réponses. Sépare
    la logique réseau de la logique métier.
  Méthodes : getAll, getById, create, update, delete, toggle.
  Utilisé par : hooks/useTodos.ts.
  Dépendances : client.ts, types/todo.ts.

4.4 Frontend - src/types/
------------------------

todo.ts
  Rôle : Types TypeScript pour le domaine Todo.
  Pourquoi : Typage fort des données échangées avec l'API et de l'état
    de l'interface utilisateur.
  Exports : Todo, TodoFormData, TodoUpdateData, PaginatedResponse,
    TodoFilterStatus (enum), TodoSortField (type), TodoSortDirection.
  Utilisé par : api/, hooks/, components/.
  Dépendances : Aucune.

4.5 Frontend - src/utils/
------------------------

constants.ts
  Rôle : Constantes de l'application.
  Pourquoi : Centralise les valeurs de configuration et messages d'erreur.
    Évite la duplication de chaînes magiques.
  Contient : API_BASE_URL, DEBOUNCE_DELAY_MS, ERROR_MESSAGES.
  Utilisé par : client.ts, useTodos.ts.
  Dépendances : Variables d'environnement Vite.

formatters.ts
  Rôle : Fonctions de formatage.
  Pourquoi : Formate les dates en français, tronque le texte.
  Utilisé par : TodoItem.tsx.
  Dépendances : Aucune.

4.6 Frontend - src/hooks/
------------------------

useTodos.ts
  Rôle : Hook React personnalisé (logique métier frontend).
  Pourquoi : Centralise la gestion d'état des todos, le chargement,
    les erreurs, les mutations. Sépare la logique métier de la
    présentation (composants). Applique DRY.
  Gère : État todos, loading, error, filtres, tri, recherche avec
    debounce, toutes les mutations CRUD.
  Utilisé par : TodoList.tsx.
  Dépendances : todoApi.ts, types/todo.ts, constants.ts.

4.7 Frontend - src/components/
-----------------------------

ErrorBoundary.tsx
  Rôle : Capture les erreurs React non gérées.
  Pourquoi : Évite le crash complet de l'application. Affiche un message
    d'erreur et un bouton "Réessayer".
  Utilisé par : App.tsx (englobe TodoList).
  Dépendances : React (Component, ErrorInfo, ReactNode).

LoadingSpinner.tsx
  Rôle : Indicateur de chargement animé (SVG).
  Pourquoi : Feedback visuel pendant les appels API.
  Utilisé par : TodoList.tsx.
  Dépendances : Aucune.

TodoForm.tsx
  Rôle : Formulaire d'ajout/édition d'une tâche.
  Pourquoi : Gère la saisie utilisateur (titre, description) avec
    validation locale. Mode création ou édition.
  Utilisé par : TodoList.tsx.
  Dépendances : types/todo.ts.

TodoItem.tsx
  Rôle : Affichage d'une tâche individuelle.
  Pourquoi : Affiche le titre, la description, les dates, les actions
    (toggle, edit, delete). Gère les confirmations de suppression.
  Utilisé par : TodoList.tsx.
  Dépendances : types/todo.ts, formatters.ts.

TodoList.tsx
  Rôle : Composant principal de l'application.
  Pourquoi : Orchestre tous les sous-composants et le hook useTodos.
    Point d'entrée fonctionnel de l'UI.
  Utilisé par : App.tsx.
  Dépendances : Tous les composants, useTodos.

TodoFilter.tsx
  Rôle : Filtre par statut (toutes/en cours/terminées).
  Pourquoi : Interface utilisateur pour filtrer la liste.
  Utilisé par : TodoList.tsx.
  Dépendances : types/todo.ts.

TodoSearch.tsx
  Rôle : Champ de recherche textuelle.
  Pourquoi : Recherche par mot-clé dans les tâches.
  Utilisé par : TodoList.tsx.
  Dépendances : Aucune.

TodoSort.tsx
  Rôle : Contrôle de tri (champ + direction).
  Pourquoi : Permet de trier par date de création, modification ou titre,
    en ordre ascendant ou descendant.
  Utilisé par : TodoList.tsx.
  Dépendances : types/todo.ts.

4.8 Frontend - Fichiers racine
-----------------------------

App.tsx
  Rôle : Composant racine de l'application React.
  Pourquoi : Point d'entrée React, englobe TodoList dans ErrorBoundary.
  Utilisé par : main.tsx.
  Dépendances : ErrorBoundary, TodoList.

App.css
  Rôle : Styles spécifiques à App.
  Pourquoi (vide actuellement) : Prêt pour des styles supplémentaires.
  Utilisé par : App.tsx.
  Dépendances : Aucune.

main.tsx
  Rôle : Point d'entrée JavaScript de l'application React.
  Pourquoi : Monte l'application React dans le DOM (createRoot).
  Utilisé par : index.html (balise script).
  Dépendances : App, index.css.

index.css
  Rôle : Styles globaux de l'application.
  Pourquoi : Design system complet avec variables CSS, reset,
    mise en page responsive, thème cohérent.
  Utilisé par : main.tsx (importé globalement).
  Dépendances : Aucune.

index.html
  Rôle : Page HTML principale.
  Pourquoi : Point d'entrée du navigateur, contient la div root.
  Utilisé par : Vite (dev), Electron (production).
  Dépendances : main.tsx.

package.json
  Rôle : Configuration npm du frontend.
  Pourquoi : Dépendances, scripts (dev, build, lint).
  Dépendances : react, react-dom, axios (deps) ; typescript, vite,
    @vitejs/plugin-react, eslint (devDeps).

tsconfig.json
  Rôle : Configuration TypeScript pour le code source.
  Pourquoi : Strict mode, JSX react-jsx, ES2020 target.
  Utilisé par : tsc, Vite.

tsconfig.node.json
  Rôle : Configuration TypeScript pour les fichiers Node (vite.config).
  Utilisé par : tsc.

vite.config.ts
  Rôle : Configuration Vite.
  Pourquoi : Plugin React, configuration du serveur (port 5173),
    configuration du build.
  Utilisé par : Vite (dev, build).

4.9 Electron/
-------------

main.ts
  Rôle : Processus principal Electron.
  Pourquoi : Crée la fenêtre BrowserWindow, démarre le backend Django
    en processus enfant, gère le cycle de vie de l'application.
  Responsabilités :
    - Lancement du serveur Django (spawn)
    - Création de la fenêtre (1024×768, min 640×480)
    - Isolation de contexte (contextIsolation: true, nodeIntegration: false)
    - Outils de développement en mode dev
    - Nettoyage à la fermeture (kill Django, app.quit)
    - Gestion des erreurs non capturées
  Utilisé par : Electron (node_modules/.bin/electron).
  Dépendances : electron, child_process, path.

preload.ts
  Rôle : Script de préchargement exécuté avant le contenu web.
  Pourquoi : Expose des API sécurisées au rendu via contextBridge.
    Suit le principe de moindre privilège (sandbox: true).
  Expose : platform, versions (node, electron, chrome).
  Utilisé par : main.ts (webPreferences.preload).
  Dépendances : electron (contextBridge).

tsconfig.json
  Rôle : Configuration TypeScript pour Electron.
  Pourquoi : Target ES2022, module commonjs (Node), outDir dist-electron.
  Utilisé par : tsc (compilation avant lancement).

4.10 Scripts/
-------------

setup.sh
  Rôle : Script d'installation complète.
  Pourquoi : Automatise la configuration initiale (venv, pip, migrate, npm).
  Utilisé par : Le développeur (première exécution).
  Dépendances : requirements.txt, manage.py, frontend/package.json.

start-backend.sh
  Rôle : Lancement du serveur Django.
  Pourquoi : Active le venv et lance runserver sur le port configuré.
  Utilisé par : Le développeur, start-all.sh.

start-frontend.sh
  Rôle : Lancement du serveur Vite.
  Pourquoi : Lance le serveur de développement frontend.
  Utilisé par : Le développeur, start-all.sh.

start-electron.sh
  Rôle : Lancement de l'application Electron complète.
  Pourquoi : Compile TypeScript Electron, build le frontend, lance Electron.
  Utilisé par : Le développeur (mode desktop).

start-all.sh
  Rôle : Lancement simultané backend + frontend.
  Pourquoi : Démarre les deux serveurs avec gestion des signaux (trap).
  Utilisé par : Le développeur.

build.sh
  Rôle : Build complet de l'application.
  Pourquoi : Migrations, collectstatic, build React, compilation Electron.
  Utilisé par : CI/CD, développeur pour build de production.

4.11 Fichiers racine
-------------------

package.json (racine)
  Rôle : Orchestrateur npm du projet.
  Pourquoi : Scripts unifiés pour backend, frontend et Electron.
    DevDependencies : concurrently, electron.
  Scripts : setup, dev:backend, dev:frontend, dev, test, build, electron:dev.

.gitignore
  Rôle : Filtrage des fichiers versionnés par Git.
  Pourquoi : Exclut venv, node_modules, .env, builds, cache, etc.

.env.example
  Rôle : Exemple de fichier d'environnement.
  Pourquoi : Documente les variables nécessaires sans exposer les secrets.
  Utilisé par : Le développeur (copier vers .env).


5. ARCHITECTURE DES COMMUNICATIONS
================================================================================

5.1 Flux complet Electron → React → API Django → SQLite

Étape 1 : Lancement d'Electron
  - L'utilisateur lance l'application (npm run electron:dev)
  - Electron (main.ts) démarre en tâche de fond le serveur Django
    via child_process.spawn("python", ["manage.py", "runserver"])
  - Django initialise la connexion SQLite (fichier backend/db.sqlite3)
  - Django commence à écouter sur le port 8000

Étape 2 : Affichage de l'interface
  - Electron crée un BrowserWindow
  - En dev : charge http://localhost:5173 (Vite HMR)
  - En production : charge le fichier frontend/dist/index.html
  - React se monte (main.tsx → createRoot)
  - App.tsx rend TodoList
  - TodoList appelle useTodos() qui effectue un GET /api/v1/todos/

Étape 3 : Requête API
  - useTodos → todoApi.getAll(params)
  - todoApi → client.get("/todos/", { params }) (Axios)
  - Axios envoie une requête HTTP GET à http://localhost:8000/api/v1/todos/
  - La requête traverse : CORS headers middleware → Django URL resolver
    → TodoViewSet.list()

Étape 4 : Traitement côté Django
  - TodoViewSet.list() :
    1. Crée un queryset Todo.objects.all()
    2. Applique le filtre (TodoFilter, request.query_params)
    3. Applique la recherche textuelle (search param)
    4. Applique le tri (ordering param)
    5. Pagine le résultat (StandardPagination)
    6. Sériealise les objets Todo en JSON (TodoSerializer)
    7. Retourne une Response DRF (JSON paginé)

Étape 5 : Requête SQL
  - Django ORM traduit le queryset filtré en requête SQL :
    SELECT * FROM todos_todo
    WHERE (title LIKE '%search%' OR description LIKE '%search%')
    ORDER BY created_at DESC
    LIMIT 50 OFFSET 0;
  - SQLite exécute la requête et retourne les résultats
  - Django ORM hydrate les objets Todo

Étape 6 : Réponse API
  - Django retourne une réponse HTTP 200 avec JSON :
    {
      "count": 2,
      "next": null,
      "previous": null,
      "results": [
        {
          "id": 1,
          "title": "Ma tâche",
          "description": "...",
          "completed": false,
          "created_at": "2026-07-08T10:00:00Z",
          "updated_at": "2026-07-08T10:00:00Z"
        }
      ]
    }

Étape 7 : Mise à jour de l'interface
  - Axios reçoit la réponse HTTP
  - L'intercepteur vérifie les erreurs (status ≥ 400 → Promise.reject)
  - todoApi.getAll retourne response.data (typage PaginatedResponse<Todo>)
  - useTodos reçoit les données, met à jour son état (setTodos, setTotalCount)
  - React détecte le changement d'état et re-rend TodoList
  - Les composants enfants (TodoItem) affichent les nouvelles données

5.2 Format des échanges
-----------------------
Tous les échanges entre le frontend et le backend utilisent le format JSON
avec Content-Type: application/json.

Les mutations (POST, PATCH, DELETE) envoient les données dans le body JSON.
Les lectures (GET) utilisent les paramètres de requête (query string).


6. DESIGN PATTERNS UTILISÉS
================================================================================

6.1 Service Layer (Couche Service)
  Objectif : Isoler la logique métier des contrôleurs (vues).
  Pourquoi utilisé : Applique SRP (Single Responsibility Principle).
    Les vues gèrent la requête/réponse HTTP, les services gèrent la
    logique métier. Facilite les tests (on teste les services sans HTTP).
  Avantages :
    - Testabilité : on peut tester TodoService sans serveur HTTP
    - Réutilisabilité : appelable depuis des commandes, scripts, autres services
    - Maintenabilité : la logique métier est centralisée, pas dispersée
    - Évolutivité : ajouter une règle métier ne modifie pas les vues
  Fonctionnement :
    - TodoService (classe statique dans services.py)
    - Chaque méthode correspond à un cas d'utilisation
    - Les vues appellent TodoService et délèguent la logique métier
    - Les exceptions métier (TodoNotFoundError) sont levées par le service

6.2 Data Transfer Object (DTO) - Serializers
  Objectif : Transformer les modèles en format d'échange (JSON) et valider
    les données entrantes.
  Pourquoi utilisé : DRF intègre nativement ce pattern via les ModelSerializer.
    Garantit que les données reçues/émises sont valides et bien formatées.
  Avantages :
    - Validation centralisée des données entrantes
    - Typage fort des données échangées
    - Transformation modèle ↔ JSON automatique
    - Documentation implicite de l'API
  Fonctionnement :
    - TodoSerializer hérite de ModelSerializer
    - Champs : id, title, description, completed, created_at, updated_at
    - read_only_fields : id, created_at, updated_at (générés automatiquement)
    - Validation personnalisée : validate_title (non vide, max 255)

6.3 Repository Pattern (via Django ORM)
  Objectif : Abstraire l'accès aux données derrière une interface.
  Pourquoi utilisé : Django ORM agit comme un repository intégré.
    Todo.objects.filter(), .get(), .create() sont les méthodes du repository.
  Avantages :
    - Abstraction de la base de données (SQLite → PostgreSQL sans changer le code)
    - Interface cohérente pour l'accès aux données
    - Requêtes optimisables sans changer la logique métier
  Fonctionnement :
    - Utilisation directe du QuerySet Django dans TodoService
    - Méthodes : objects.all(), get(), create(), delete()
    - full_clean() pour validation avant sauvegarde

6.4 Observer Pattern (React Hooks)
  Objectif : Réagir aux changements d'état de manière déclarative.
  Pourquoi utilisé : React est basé sur ce pattern. useState et useEffect
    observent et réagissent aux changements.
  Avantages :
    - UI réactive sans code impératif
    - Déclenchement automatique des re-renders
    - Séparation claire entre état et affichage
  Fonctionnement :
    - useTodos expose l'état (todos, loading, error) et les actions (addTodo, etc.)
    - useEffect déclenche fetchTodos au montage et quand les paramètres changent
    - Les composants souscrivent à l'état via le hook
    - React re-rend les composants dont l'état a changé

6.5 Strategy Pattern (Filtres et Tri)
  Objectif : Permettre de changer le comportement de filtrage/tri à l'exécution.
  Pourquoi utilisé : django-filter implémente ce pattern côté backend.
    React permet de changer les stratégies de tri/filtre côté frontend.
  Avantages :
    - Nouvelles stratégies de filtre sans modifier le code existant
    - Paramétrage par l'utilisateur sans complexité
    - Ouvert à l'extension, fermé à la modification (OCP - Open/Closed)
  Fonctionnement :
    - Backend : TodoFilter (classe FilterSet) applique les filtres selon
      les paramètres de requête
    - Frontend : TodoFilterStatus enum sélectionne la stratégie
      (all, completed, pending)
    - Tri : TodoSortField + TodoSortDirection déterminent l'ordre

6.6 Dependency Injection (Configuration DRF)
  Objectif : Injecter les dépendances sans les coder en dur.
  Pourquoi utilisé : DRF permet de configurer les classes de pagination,
    filtrage, exceptions handler via settings, sans modifier le code.
  Avantages :
    - Configuration centralisée (settings.py)
    - Changement de comportement global sans modifier chaque vue
    - Testable : substituer des composants en test
  Fonctionnement :
    - DEFAULT_PAGINATION_CLASS pointe vers StandardPagination
    - DEFAULT_FILTER_BACKENDS liste les backends de filtrage
    - EXCEPTION_HANDLER pointe vers core_exception_handler
    - Chaque vue peut surcharger ces valeurs si nécessaire

6.7 Error Boundary Pattern (React)
  Objectif : Capturer les erreurs de rendu dans l'arbre des composants.
  Pourquoi utilisé : Évite qu'une erreur dans un composant casse toute
    l'application React.
  Avantages :
    - Résilience : l'application ne plante pas complètement
    - UX : message d'erreur + bouton de récupération
    - Logging des erreurs côté développeur
  Fonctionnement :
    - ErrorBoundary (classe Component avec getDerivedStateFromError)
    - Englobe TodoList dans App.tsx
    - Affiche un fallback (message + bouton Réessayer)

6.8 Facade Pattern (Hook useTodos)
  Objectif : Fournir une interface simplifiée à un sous-système complexe.
  Pourquoi utilisé : useTodos expose une API simple (todos, loading, error,
    addTodo, etc.) en cachant la complexité des appels API, du debounce,
    de la gestion d'état.
  Avantages :
    - Interface épurée pour les composants
    - Complexité encapsulée (API calls, state, debounce, cache)
    - Changements internes sans impact sur les composants
  Fonctionnement :
    - useTodos centralise : appel API (todoApi), état (useState),
      effets (useEffect), debounce (useRef + setTimeout)
    - Les composants reçoivent des fonctions prêtes à l'emploi
    - L'implémentation interne peut changer sans modifier les composants


7. BONNES PRATIQUES
================================================================================

7.1 Architecture
----------------
- Séparation stricte backend/frontend/electron (3 dossiers racine distincts)
- Backend : découpage config/app (settings séparés du code métier)
- Frontend : découpage api/components/hooks/types/utils
- Couche service intermédiaire entre vues et modèles (Service Layer)
- Communication uniquement via HTTP REST (pas d'appels Python depuis React)
- Isolation Electron (contextIsolation: true, nodeIntegration: false, sandbox)

7.2 Sécurité
------------
- Variables d'environnement pour tous les secrets (DJANGO_SECRET_KEY)
- CORS restreint aux origines autorisées (DJANGO_CORS_ORIGINS)
- Validation de toutes les données entrantes (DRF serializers)
- Aucune exécution de code depuis le renderer Electron
- Script de préchargement sécurisé (contextBridge, API minimale)
- Sandbox activée dans BrowserWindow
- .gitignore exclut les fichiers .env, __pycache__, node_modules

7.3 Performances
----------------
- Pagination des résultats API (50 par page, max 200)
- Indexation implicite via Django ORM
- Debounce de la recherche (300ms)
- Build de production React (Vite) minifié et optimisé
- Requêtes SQL optimisées par Django ORM (lazy loading)
- Timeout Axios (10s) pour éviter les requêtes pendantes

7.4 Organisation
----------------
- Nommage cohérent : PascalCase composants React, camelCase fonctions JS,
  snake_case fichiers/fonctions Python
- Un fichier = une responsabilité
- Regroupement par domaine (todos/) et par couche (views/, services/)
- Exports nommés (pas de default exports sauf App)
- Constantes centralisées (constants.ts, ERROR_MESSAGES)
- Types centralisés (types/todo.ts)

7.5 Conventions de nommage
--------------------------
Python (Django) :
  - Classes : PascalCase (Todo, TodoService, TodoViewSet)
  - Fichiers : snake_case (models.py, serializers.py)
  - Fonctions/méthodes : snake_case (get_todo_by_id)
  - Variables : snake_case (todo_id, queryset)
  - Constantes : UPPER_SNAKE_CASE (DJANGO_SECRET_KEY)

TypeScript/React :
  - Composants : PascalCase (TodoItem, TodoForm, LoadingSpinner)
  - Hooks : camelCase avec préfixe "use" (useTodos)
  - Fichiers : PascalCase pour composants (TodoItem.tsx),
    camelCase pour autres (client.ts, formatters.ts)
  - Variables/fonctions : camelCase (addTodo, filterStatus)
  - Types/interfaces : PascalCase (Todo, TodoFormData)
  - Énumérations : PascalCase avec valeurs kebab-case
    (TodoFilterStatus.COMPLETED)

7.6 Gestion des erreurs
-----------------------
Backend :
  - Exceptions métier personnalisées (TodoNotFoundError)
  - Gestionnaire global d'exceptions DRF (core_exception_handler)
  - Validation DRF intégrée (serializer.is_valid())
  - Messages d'erreur en français pour l'utilisateur final
  - Codes HTTP standards (200, 201, 204, 400, 404, 500)

Frontend :
  - Intercepteurs Axios pour les erreurs réseau
  - ErrorBoundary React pour les erreurs de rendu
  - États d'erreur dans le hook useTodos
  - Messages utilisateur en français
  - Gestion des erreurs de mutation (try/catch dans addTodo, etc.)

7.7 Validation des données
--------------------------
Backend (côté serveur - validation forte) :
  - Titre requis et non vide (strip avant validation)
  - Titre max 255 caractères (contrainte base + validation)
  - Description optionnelle et vide par défaut
  - Champs en lecture seule : id, created_at, updated_at
  - full_clean() appelé dans le service update_todo

Frontend (côté client - validation légère) :
  - Titre requis avant soumission (trim)
  - Message d'erreur local si titre vide
  - Contrainte maxLength sur le champ input (255)
  - Confirmation avant suppression (window.confirm)

7.8 Structure des composants React
-----------------------------------
- Composants atomiques (TodoItem, TodoForm, TodoFilter, TodoSearch, TodoSort)
- Composant d'orchestration (TodoList)
- Composant racine (App) avec ErrorBoundary
- Pas de state management global (prop drilling limité par les hooks)
- Props typées avec TypeScript interfaces
- Fonctions pures (pas de classes, sauf ErrorBoundary)
- Accessibilité : aria-label, role, sr-only

7.9 Organisation des vues Django
---------------------------------
- ViewSet unique (TodoViewSet) pour toutes les opérations CRUD
- Actions standards : list, create, retrieve, partial_update, destroy
- Action personnalisée : toggle (detail route, POST)
- Délégation de la logique métier aux services (TodoService)
- Paramètres de requête : filterset_class, search_fields, ordering_fields

7.10 Organisation des services
-------------------------------
- Classe statique TodoService (pas d'état, pas d'instanciation nécessaire)
- Méthodes : une par cas d'utilisation (CQS - Command Query Separation)
- Les méthodes "get" retournent des données
- Les méthodes "create/update/delete/toggle" modifient l'état
- Les exceptions métier sont levées par le service
- Validation full_clean() avant sauvegarde

7.11 Organisation des API (DRF)
--------------------------------
- Namespace versioning (/api/v1/)
- DefaultRouter pour les URLs REST standardisées
- Pagination par défaut (StandardPagination)
- Filtres via django-filter (TodoFilter)
- Recherche via SearchFilter
- Tri via OrderingFilter
- JSON uniquement (renderers JSONRenderer, pas de browsable API en prod)
- Gestion d'erreurs globalisée


8. CYCLE D'EXÉCUTION
================================================================================

8.1 Premier lancement
---------------------
1. L'utilisateur exécute scripts/setup.sh
   - Crée l'environnement virtuel Python (backend/venv/)
   - Installe les dépendances Python (pip install -r requirements.txt)
   - Exécute les migrations Django (python manage.py migrate)
   - Crée la base SQLite (backend/db.sqlite3)
   - Installe les dépendances npm frontend (npm install)

2. L'utilisateur exécute scripts/start-all.sh
   - Démarre le serveur Django (port 8000)
   - Démarre le serveur Vite (port 5173)
   - Les deux processus sont lancés en parallèle

3. L'utilisateur ouvre http://localhost:5173 dans le navigateur
   - Vite sert l'application React en mode développement (HMR)
   - React se charge et effectue un appel API vers Django

4. Alternative desktop : npm run electron:dev
   - Electron compile le TypeScript (electron/)
   - Electron démarre Django en processus enfant
   - Electron crée une fenêtre BrowserWindow
   - Charge http://localhost:5173 (dev) ou frontend/dist (prod)

8.2 Cycle de fonctionnement normal
-----------------------------------
1. L'utilisateur voit la liste des tâches (GET /api/v1/todos/)
2. L'utilisateur peut :
   a. Ajouter une tâche (POST /api/v1/todos/ avec title + description)
   b. Modifier une tâche (PATCH /api/v1/todos/{id}/)
   c. Supprimer une tâche (DELETE /api/v1/todos/{id}/)
   d. Marquer comme terminée (POST /api/v1/todos/{id}/toggle/)
   e. Filtrer par statut (?completed=true/false)
   f. Rechercher (?search=mot-clé)
   g. Trier (?ordering=title ou ?ordering=-created_at)

3. Chaque action utilisateur déclenche :
   - Mise à jour de l'état React (loading = true)
   - Appel API via Axios
   - Réception de la réponse
   - Mise à jour de l'état React (todos, loading = false)
   - Re-render du composant TodoList avec les nouvelles données

8.3 Cycle d'erreur
-------------------
1. Erreur réseau : Axios timeout (10s) → message réseau
2. Erreur serveur (500) : exception_handler DRF → message générique
3. Erreur validation (400) : serializer.errors → message spécifique
4. Erreur 404 : TodoNotFoundError → "Todo not found"
5. Erreur React : ErrorBoundary → message + bouton Réessayer


9. ÉVOLUTIVITÉ
================================================================================

9.1 Ajouter l'authentification
-------------------------------
- Backend : Ajouter django-rest-auth ou djoser, configurer JWT (SimpleJWT)
- Ajouter un modèle User (Django déjà fourni)
- Créer des endpoints /auth/login, /auth/register, /auth/refresh
- Frontend : Ajouter un contexte React (AuthContext), pages Login/Register
- Protéger les vues avec authentication_classes et permission_classes
- Ajouter intercepteur Axios pour le token JWT

9.2 Ajouter des utilisateurs
-----------------------------
- Utiliser le modèle User de Django (déjà inclus)
- Ajouter une relation ForeignKey de Todo vers User
- Ajouter la création d'utilisateurs via /api/v1/users/
- Modifier les vues pour filtrer par utilisateur connecté
- Ajouter la gestion de profil (email, avatar, préférences)

9.3 Ajouter des rôles
----------------------
- Utiliser Django Groups et Permissions
- Créer des groupes : admin, manager, user
- Ajouter des permissions personnalisées (can_manage_users)
- Middleware de vérification des rôles
- Interface d'administration des rôles

9.4 Ajouter des permissions
----------------------------
- DRF permission classes : IsAuthenticated, IsAdminUser, personnalisées
- Permission par objet : IsOwner (vérifie todo.user == request.user)
- Permission par action : différentes permissions pour list/create/destroy

9.5 Migration PostgreSQL
-------------------------
- Installer psycopg2 (pip install psycopg2-binary)
- Modifier DATABASES dans settings.py :
    DATABASES = {
        "default": {
            "ENGINE": "django.db.backends.postgresql",
            "NAME": os.getenv("DB_NAME"),
            "USER": os.getenv("DB_USER"),
            "PASSWORD": os.getenv("DB_PASSWORD"),
            "HOST": os.getenv("DB_HOST", "localhost"),
            "PORT": os.getenv("DB_PORT", "5432"),
        }
    }
- Exporter les données SQLite → PostgreSQL (dumpdata/loaddata)
- Aucun changement de code nécessaire (ORM abstrait)

9.6 Migration MySQL
--------------------
- Installer mysqlclient
- Même principe que PostgreSQL, ENGINE: django.db.backends.mysql
- Adaptation minime du schéma (types légèrement différents)

9.7 Synchronisation cloud
--------------------------
- Backend : API REST déjà en place, déployable sur un serveur distant
- Frontend : Mode hors ligne (PWA + IndexedDB pour le cache local)
- Stratégie : Optimistic UI updates + sync diff (CRDT)
- ServiceWorker pour la gestion du cache et la synchronisation
- WebSocket (Django Channels) pour les mises à jour temps réel

9.8 Notifications
------------------
- Backend : Django Channels (WebSocket) + notifications push
- Frontend : Notification API du navigateur + badge Electron
- Événements : création/mise à jour/rappel de tâche
- Configuration : paramètres de notification par utilisateur

9.9 Mode hors ligne
--------------------
- Service Worker pour mettre en cache l'application React
- IndexedDB pour stocker les tâches localement
- File d'attente de mutations (queue de synchronisation)
- Détection de connectivité (navigator.onLine)
- Synchronisation automatique au retour en ligne
- Résolution de conflits (timestamp-based ou CRDT)

9.10 Mises à jour automatiques
-------------------------------
- electron-updater (dans electron-builder)
- Configuration autoUpdater dans main.ts
- Publication sur GitHub Releases, S3, ou serveur privé
- Téléchargement en arrière-plan
- Notification de mise à jour + installation au redémarrage

9.11 Packaging Windows, Linux et macOS
---------------------------------------
- electron-builder (déjà planifié dans devDependencies)
- Configuration electron-builder.yml :
    Windows : NSIS installer
    Linux : AppImage + deb
    macOS : DMG
- Script package.json : "build:electron": "electron-builder"
- Inclusion du backend Python compilé (PyInstaller)
- Pipeline CI/CD : GitHub Actions pour les 3 plateformes


10. DÉMARRAGE RAPIDE
================================================================================

Prérequis :
  - Python 3.12+
  - Node.js 20+
  - npm 10+

Installation :
  cd todo-desktop
  ./scripts/setup.sh

Développement (2 terminaux) :
  Terminal 1 : ./scripts/start-backend.sh
  Terminal 2 : ./scripts/start-frontend.sh
  Navigateur : http://localhost:5173

Ou en un seul terminal :
  ./scripts/start-all.sh

Mode Desktop (Electron) :
  npm run electron:dev

Tests :
  npm run test

Build production :
  ./scripts/build.sh
