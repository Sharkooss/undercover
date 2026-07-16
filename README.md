# 🎭 Undercover

Party game de bluff en **mode solo (pass-and-play)** : un seul téléphone qui
passe de main en main. Web app statique (React + Vite), pensée mobile-first,
servie par nginx et exposée en HTTPS par Traefik.

## Le jeu

1. On configure le nombre de **joueurs**, d'**undercover** et de **Mister White**
   (répartition conseillée pré-remplie, ajustable).
2. Chaque joueur choisit une carte, saisit son prénom, mémorise son mot secret,
   puis passe le téléphone au suivant.
3. Un ordre de passage est tiré au sort. Tout le monde décrit son mot à voix haute.
4. Vote : on élimine un suspect, son rôle est révélé.
5. Manches successives jusqu'à la victoire des Civils, des Undercover ou de
   Mister White. Si Mister White est éliminé, il peut tenter de deviner le mot
   des civils pour voler la partie.

## Développement local

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # génère dist/
```

## Déploiement sur le VPS (Docker + Traefik)

Prérequis côté VPS : réseau Docker externe `web` et Traefik (resolver
`letsencrypt`) déjà en place.

```bash
cd /srv/docker/apps
git clone https://github.com/Sharkooss/undercover.git
cd undercover
cp .env.example .env
nano .env                       # renseigner APP_DOMAIN
docker compose up -d --build
docker compose logs -f
```

### Informations de déploiement

| Élément | Valeur |
| --- | --- |
| Port interne du conteneur | **80** (nginx) |
| Réseau public | `web` (externe) |
| Domaine | `undercover.louis-nectoux.fr` |
| Volumes | aucun (app 100 % statique, pas de base de données) |
| Migrations / init | aucune |

### Variables obligatoires (`.env`)

| Variable | Description |
| --- | --- |
| `APP_DOMAIN` | Sous-domaine public routé par Traefik (ex. `undercover.louis-nectoux.fr`) |

### À faire de ton côté

1. **DNS** : créer un enregistrement `A` (et `AAAA` si IPv6)
   `undercover.louis-nectoux.fr` → IP du VPS. Traefik générera le certificat
   Let's Encrypt automatiquement au premier accès.
2. **Secrets GitHub Actions** (déploiement auto — voir ci-dessous).

## Déploiement automatique (CI/CD)

À chaque `push` sur `main`, le workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml)
se connecte en SSH au VPS, met à jour le dépôt et relance `docker compose up -d --build`.

Secrets à définir dans **Settings → Secrets and variables → Actions** du dépôt GitHub :

| Secret | Description |
| --- | --- |
| `VPS_HOST` | IP ou hostname du VPS |
| `VPS_USER` | Utilisateur SSH (ex. `root` ou un user avec accès Docker) |
| `VPS_SSH_KEY` | Clé privée SSH (format PEM) autorisée sur le VPS |
| `VPS_PORT` | Port SSH (optionnel, défaut `22`) |
| `VPS_APP_PATH` | Chemin de l'app (optionnel, défaut `/srv/docker/apps/undercover`) |

> ⚠️ Le fichier `.env` n'est **pas** versionné. Il doit exister sur le VPS
> avant le premier déploiement (le workflow échoue proprement s'il manque).

## Structure

```text
.
├── compose.yaml          # service nginx + labels Traefik
├── Dockerfile            # build Vite → image nginx
├── nginx.conf            # SPA fallback + /healthz + gzip
├── .env.example
├── .github/workflows/deploy.yml
└── src/                  # app React
```
