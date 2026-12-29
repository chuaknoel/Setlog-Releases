# Setlog 1.2.0-rc.5

[한국어](./NOTES.ko.md) | [English](./NOTES.en.md) | [日本語](./NOTES.ja.md) | **Français** | [Deutsch](./NOTES.de.md)

**Préversion de test** · Android 8+

[Télécharger l’APK](https://github.com/chuaknoel/Setlog-Releases/releases/download/v1.2.0-rc.5/Setlog-1.2.0-rc.5.apk) · [Site web](https://chuaknoel.github.io/Setlog-Releases/)

Cette version s’installe à côté de la 1.1. Les données ne sont pas transférées automatiquement. Conservez l’ancienne application et ses données. Tests sur appareil à venir. L’envoi automatique des erreurs est désactivé. Les données de la version QA restent séparées.

## Nouveautés

- Lorsque vous modifiez une ancienne séance, les séries ajoutées gardent la date de cette séance. La limite est de cinq séries par exercice et par jour.
- La recherche accepte davantage de variantes orthographiques et d’espacements dans les noms d’exercices.
- Les points et les virgules sont interprétés selon la langue sélectionnée. Une confirmation est demandée si le poids est ambigu, dépasse 500 kg ou si le nombre de répétitions dépasse 300. Cette dernière alerte ne concerne pas les exercices chronométrés.

## Données et sauvegardes

Les données restent sur le téléphone. Exportez vos séries terminées avant de changer d’appareil. **Les sauvegardes ne sont pas chiffrées.** Conservez-les dans un espace privé. Chaque fichier est limité à 4 Mio. Si la sauvegarde est fractionnée, restaurez tous les fichiers un par un. L’importation ignore un exercice déjà enregistré à la même date.

## Langue et rapports d’erreurs

L’application choisit la première langue prise en charge dans les préférences du téléphone. À défaut, elle utilise l’anglais. Vous pouvez choisir l’une des cinq langues ci-dessus dans l’application ou rétablir la sélection automatique.

Les rapports d’erreurs sont désactivés par défaut. Dans une version configurée à cet effet, ils transmettent automatiquement les types d’erreurs et leur fréquence avec votre accord. Le code sur GitHub ne contient aucune adresse de destination et n’envoie donc aucun rapport.

## Tests à réaliser sur téléphone

Vérifier la modification d’une séance à minuit, la saisie de décimales sur le clavier du téléphone et la reprise de l’export en plusieurs fichiers après annulation.

[Présentation de l’application](../README.fr.md)
