# API simulée pour le développement

## Pourquoi
Le dépôt est public. Quelqu'un qui le clone doit pouvoir le tester avec `npm install && npm run dev`, sans backend Symfony ni configuration. Sert aussi au développement quotidien.

## Objectifs
- Tous les écrans existants fonctionnent sur des données fictives : connexion, inscription, mot de passe, profil, avatar, articles, commentaires.
- Le vrai backend reste utilisable via `.env.local`.

## Hors périmètre
- Démo en ligne sur hébergement statique, `npm run preview` et builds : la simulation n'existe que dans `npm run dev`.
- Persistance sur disque : l'état vit en mémoire et repart des fixtures au redémarrage du serveur.
- Sécurité réelle : les tokens ne sont pas signés.

## Approches envisagées
1. **Mini-API dans le serveur Vite (retenue)** : vraies requêtes HTTP, avatars inclus, aucune dépendance, rien dans le bundle. Ne marche pas en hébergement statique, ce qui n'est pas demandé.
2. Simulation dans axios : démo statique possible, mais invisible dans l'onglet Réseau, avatars à traiter à part, code ajouté à l'application.
3. MSW : standard, mais une dépendance et un second service worker en conflit probable avec celui de la PWA.

## Conception
```
mock/
├── plugin.ts      # plugin Vite (dev uniquement) : HTTP <-> handlers
├── handlers.ts    # routes et état en mémoire, sans dépendance à Vite
├── handlers.test.ts
└── fixtures/      # users.ts, articles.ts, comments.ts
```

### Activation
Dans `.env` : `API_MOCK=true` et `VITE_ROOT_API=` (vide, donc même origine). `API_MOCK` n'a pas de préfixe `VITE_` : elle n'est pas exposée au navigateur.
Pour le vrai backend, `.env.local` :
```
API_MOCK=false
VITE_ROOT_API=http://symfony-skeleton.local
```
Les valeurs par défaut vont dans `.env` et non `.env.development`, car ce dernier est prioritaire sur `.env.local`.

### Routes
| Route | Comportement |
|---|---|
| `POST /api/login_check` | token, refresh_token, user ; 401 si identifiants faux |
| `POST /api/token/refresh` | nouveaux tokens ; 401 si invalide |
| `POST /api/users` | inscription ; 422 si nom ou email déjà pris |
| `GET`, `PUT /api/users/{id}` | profil ; modification réservée à soi-même |
| `POST /api/users/change-password` | 400 si mot de passe actuel faux |
| `POST /api/users/upload-avatar` | garde l'image en mémoire |
| `POST /api/users/reset-password/send-link` | affiche le lien dans le terminal du serveur |
| `POST /api/users/reset-password/confirm` | change le mot de passe ; 400 si token invalide |
| `GET /users/{id}/avatar` | image envoyée, sinon SVG avec les initiales |
| `GET /api/articles` | pagination, tri, recherche, format Hydra |
| `GET /api/articles/{id}` et `/related` | 404 si inconnu |
| `GET /api/articles/{id}/comments` | paginé, plus récents d'abord |
| `POST /api/article_comments`, `PUT /api/article_comments/{id}` | connecté ; modification réservée à l'auteur |

Toute autre route `/api/...` répond 404 avec un message explicite. Les erreurs ont la forme `{ message }` lue par l'application.

### Données
- Comptes `demo` / `demo` (ROLE_USER) et `admin` / `admin` (ROLE_USER, ROLE_ADMIN, ROLE_SUPER_ADMIN), plus quelques auteurs de commentaires.
- 24 articles en anglais, images SVG embarquées (aucun appel externe) ; un article avec plus de 10 commentaires pour voir la pagination.
- Tokens au format JWT, valables 1 h.

### Documentation
README : section « Try it without a backend » (comptes, passage au vrai backend).

## Vérification
- `npm test` : tests des handlers avec le lanceur intégré de Node, compilés par esbuild (déjà fourni par Vite).
- Parcours dans le navigateur : connexion, profil, avatar, commentaires, liste des articles.
- Le build de production ne contient aucune fixture.

## Laissé au développeur
Textes des fixtures et organisation interne de `handlers.ts`.
