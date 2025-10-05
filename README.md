# Application de Calcul de Poteau en Béton Armé

## C'est quoi ?
Application web pour calculer les dimensions d'un poteau rectangulaire en béton armé selon les règles BAEL91.

## Pourquoi ?
Pour automatiser et simplifier les calculs de dimensionnement des poteaux en béton armé, éviter les erreurs de calcul manuel et gagner du temps.



## Comment lancer ?
> ⚠️ **Important** :  Si vous n'avez pas encore fichier node_modules, vous devriez réinstaller les dépendances avec `npm install` avant de lancer l'application.

1. Installez Node.js depuis [nodejs.org](https://nodejs.org/)

- Calcul automatique de Nu à partir de G et Q
- Calcul de la section d'acier nécessaire (As)
- Vérification des sections minimales et maximales
- Prise en compte de différents types de liaisons :
  - Encastré-encastré
  - Articulé-articulé
  - Encastré-articulé
- Considération de l'âge du béton :
  - Après 90 jours
  - Avant 90 jours
  - Avant 28 jours

## Installation et Lancement



2. Dans le terminal :
```bash
cd PoteauNode
npm install
node index.js
```

3. Ouvrez dans le navigateur :
```
http://localhost:3000
```

## Guide d'utilisation

### Données d'entrée requises

1. **Sollicitations** :
   - G [MN] : Charges permanentes
   - Q [MN] : Charges d'exploitation
   
2. **Caractéristiques des matériaux** :
   - fc28 [MPa] : Résistance du béton
   - fe [MPa] : Limite élastique de l'acier
   
3. **Dimensions** :
   - a [m] : Largeur du poteau
   - b [m] : Hauteur du poteau
   - L0 [m] : Longueur du poteau
   
4. **Type de liaison** :
   - Encastré-encastré (k = 0.5)
   - Articulé-articulé (k = 1)
   - Encastré-articulé (k = 0.7)

5. **Âge du béton** lors de l'application des charges

### Procédure de calcul

1. Entrez les charges G et Q
   - Nu se calcule automatiquement
2. Remplissez les caractéristiques des matériaux
3. Entrez les dimensions du poteau
4. Sélectionnez le type de liaison
5. Choisissez l'âge du béton
6. Cliquez sur "CALCULER"

### Interprétation des résultats

Le programme fournit :
- La section d'acier calculée (As)
- La section minimale requise (Amin)
- La section maximale autorisée (Amax)
- Des messages d'erreur si :
  - L'élancement est trop important (λ > 70)
  - La section calculée dépasse Amax
  - Les données d'entrée sont invalides

## Structure du projet

```
PoteauNode/
│
├── pages/
│   └── home.html       # Interface utilisateur
│
├── src/
│   └── sercices.js    # Logique de calcul
│
├── scripts/
│   └── main.js        # Gestion des interactions
│
├── styles/
│   └── main.css       # Styles de l'application
│
└── index.js           # Serveur Node.js
```

## Validations et contraintes

- Toutes les valeurs numériques doivent être positives
- L'élancement du poteau doit être ≤ 70
- La section d'acier calculée doit être :
  - ≥ max(4u, 20B) [section minimale]
  - ≤ 500B [section maximale]

## Notes techniques

- L'application utilise les formules du BAEL pour les calculs
- Les coefficients de sécurité sont intégrés dans les calculs
- La précision des résultats est de 4 décimales

## Dépannage

1. **Aucune valeur ne s'affiche dans Nu** :
   - Vérifiez que G et Q sont bien renseignés
   - Assurez-vous que les valeurs sont numériques

2. **Message "Section trop élancée"** :
   - Vérifiez les dimensions du poteau
   - Réduisez la longueur ou augmentez la section

3. **As > Amax** :
   - La section est trop faible
   - Augmentez les dimensions du poteau


Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus de détails.