# Site web ASDELIS — Guide de mise en ligne et d'édition

## Les pages du site

| Page | Fichier | Contenu |
|---|---|---|
| Accueil | `index.html` | Présentation, chiffres clés, aperçu des écoles, des actualités et de la galerie |
| Qui sommes-nous | `qui-sommes-nous.html` | Histoire complète, valeurs, ambition |
| Nos écoles | `ecoles.html` | Présentation détaillée de Shaumba et de Lisanga |
| Coordination | `coordination.html` | Membres du bureau |
| Actualités | `actualites.html` | Liste de toutes les actualités |
| Article | `article.html` | Page complète de chaque actualité, créée automatiquement |
| Agenda | `agenda.html` | Événements à venir et passés, avec un lien « Ajouter à mon agenda Google » |
| Galerie | `galerie.html` | Toutes les photos, agrandissables |
| Contact | `contact.html` | Inscription sur LIBOTA, formulaire de contact, coordonnées et réseaux sociaux |
| Merci | `merci.html` | Page affichée après l'envoi d'un formulaire |

L'adresse de chaque article est fabriquée à partir de son titre. Si vous changez le titre d'une actualité déjà partagée, l'ancien lien ne fonctionnera plus.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `*.html` | Les pages du site. |
| `css/style.css` | Le design commun à toutes les pages. |
| `js/site.js` | Le menu, le pied de page et le remplissage des pages à partir des données. |
| `data/*.json` | Tous les textes et les chemins des photos, une rubrique par fichier. |
| `images/` | Le logo et les photos provisoires. |
| `images/uploads/` | Les photos envoyées depuis l'interface d'édition. |
| `admin/` | L'interface d'édition (Decap CMS). |

## 1. Mettre le site en ligne (une seule fois, environ 15 minutes)

1. **Créer un dépôt GitHub** (par exemple `asdelis-site`) et y envoyer tout le contenu de ce dossier, sur la branche `main`.
2. **Créer un compte gratuit sur netlify.com**, puis : *Add new site → Import an existing project → GitHub*, et choisir le dépôt.
   - Build command : laisser vide
   - Publish directory : `.` (le dossier racine)
3. Netlify donne une adresse du type `xxxx.netlify.app`. Dans *Site configuration → Change site name*, choisissez `asdelis` pour obtenir `asdelis.netlify.app`.
   - Si vous choisissez un autre nom, mettez à jour `site_url` et `display_url` dans `admin/config.yml`.
4. **Activer l'interface d'édition :**
   - *Project configuration → Identity → Enable Identity* ;
   - dans *Registration*, choisir **Invite only** (très important : sinon n'importe qui peut s'inscrire) ;
   - dans *Services → Git Gateway*, cliquer sur **Enable Git Gateway**.
5. **Inviter les éditeurs :** *Identity → Invite users*, puis saisir l'adresse e-mail de chaque membre du bureau chargé du site. Ils reçoivent un e-mail, cliquent sur le lien et choisissent leur mot de passe. Les éditeurs n'ont **pas besoin de compte GitHub**.

## 2. Modifier le site (pour les membres du bureau)

1. Aller sur `https://asdelis.netlify.app/admin/` et se connecter.
2. Choisir une rubrique : Accueil, Qui sommes-nous, Nos écoles, Coordination, Actualités, Galerie, Inscription et contact.
3. **Remplacer une photo :** cliquer sur la photo, puis sur « Choisir une autre image » et téléverser la nouvelle.
4. **Ajouter une photo à la galerie ou une actualité :** cliquer sur « Ajouter », remplir les champs, puis glisser l'élément pour changer l'ordre.
5. Cliquer sur **Publier**. Le site est à jour en environ une minute.

## 3. Outils reliés au site (sans toucher au code)

### LIBOTA
- Le bouton doré **« Espace membres »**, en haut de chaque page, ouvre LIBOTA.
- Dans `/admin` → « Inscription et contact », on modifie le lien d'inscription et le lien de l'Espace membres. Le lien de connexion `https://mylibota.com` est à vérifier auprès de l'équipe LIBOTA.

### Formulaire de contact et newsletter (Netlify Forms)
1. Sur Netlify : *Project configuration → Forms → Enable form detection*, puis redéployez le site (*Deploys → Trigger deploy*).
2. Deux formulaires apparaissent : **contact** et **newsletter**.
3. Pour recevoir les messages par e-mail : *Forms → Form notifications → Add notification → Email notification*, puis indiquez l'adresse de l'association.
4. Les messages et les abonnés se consultent dans l'onglet *Forms* et s'exportent en fichier CSV.
5. **Envoyer la newsletter :** le site collecte les adresses. Pour envoyer les e-mails, créez un compte gratuit sur **Brevo** (brevo.com), importez-y le fichier CSV des abonnés et rédigez vos newsletters dans Brevo.
- Des protections anti-robots sont déjà intégrées aux deux formulaires.
- L'offre gratuite de Netlify limite le nombre d'envois de formulaires par mois. C'est suffisant pour démarrer ; vérifiez la limite actuelle dans votre tableau de bord Netlify.

### Réseaux sociaux
- Dans `/admin` → « Inscription et contact » → « Réseaux sociaux », collez le lien de chaque page : Facebook, Instagram, LinkedIn, YouTube, TikTok, groupe ou chaîne WhatsApp.
- Les icônes apparaissent automatiquement dans le pied de page et sur la page Contact. Un champ laissé vide n'affiche rien.
- Chaque article contient des boutons de partage vers WhatsApp, Facebook et LinkedIn.

### Agenda
- Dans `/admin` → « Agenda », cliquez sur « Ajouter » : date, heure, titre, lieu, description.
- Le site trie les événements tout seul et les fait passer dans « Événements passés » une fois la date dépassée.
- Les 3 prochains événements s'affichent aussi sur la page d'accueil.
- Les trois événements actuels sont des **exemples** : modifiez-les ou supprimez-les.

## 4. Conseils pour les photos

- Utiliser le format JPG, de **moins de 500 Ko** si possible : le site charge alors vite, même en 3G. Un outil gratuit comme squoosh.app permet de réduire une photo.
- Photo d'accueil : format paysage, environ 1600 × 900 pixels.
- Photos du bureau : format carré, environ 600 × 600 pixels.
- Le logo actuel a été récupéré dans la vidéo de présentation et sa qualité est moyenne : remplacez `images/logo.png` par le fichier original.
- Ne publiez la photo d'une personne qu'avec son accord, et jamais de photos d'élèves mineurs sans l'autorisation de leurs parents et de l'école.

## 5. Nom de domaine (facultatif)

Pour avoir `asdelis.org`, achetez le domaine (environ 10 à 15 $ par an) chez un registraire, puis ajoutez-le dans *Domain management* sur Netlify. Le certificat HTTPS est fourni gratuitement.

## 6. Coût

- Hébergement Netlify, interface d'édition et HTTPS : gratuits (offre gratuite de Netlify).
- Seul le nom de domaine est payant, si vous en voulez un.

## 7. Liste de contrôle après la mise en ligne (15 minutes)

Les éléments suivants ne fonctionnent qu'une fois le site sur Netlify. Testez-les dans cet ordre :

- [ ] **Site :** ouvrir `asdelis.netlify.app` et parcourir les 8 pages depuis le menu, sur ordinateur et sur téléphone.
- [ ] **Interface d'édition :** activer Identity (« Invite only ») et Git Gateway, puis s'inviter soi-même. Cliquer sur le lien de l'e-mail, choisir un mot de passe et vérifier qu'on arrive sur `/admin`.
- [ ] **Modification :** dans `/admin`, changer une photo de la galerie, cliquer sur « Publier », attendre une minute et vérifier que la nouvelle photo apparaît sur le site.
- [ ] **Formulaires :** activer la détection des formulaires (*Forms → Enable form detection*), puis redéployer.
- [ ] **Contact :** envoyer un message de test depuis la page Contact. Vérifier qu'il apparaît dans *Forms → contact* et qu'il arrive par e-mail si la notification est configurée.
- [ ] **Newsletter :** s'abonner avec son e-mail et vérifier qu'il apparaît dans *Forms → newsletter*.
- [ ] **Partage :** partager un lien du site sur WhatsApp et vérifier que l'aperçu affiche le logo ASDELIS (image `images/partage.jpg`). Si l'adresse du site n'est pas `asdelis.netlify.app`, remplacez-la dans la ligne `og:image` de chaque page `.html`.
- [ ] **Page d'erreur :** ouvrir une adresse qui n'existe pas, par exemple `asdelis.netlify.app/test`, et vérifier que la page « Page introuvable » s'affiche.

Remarque : l'aperçu WhatsApp ou Facebook d'un article affiche le logo ASDELIS, et non la photo de l'article. Les pages d'articles sont créées dans le navigateur, et les aperçus de liens ne lisent pas ce contenu.
