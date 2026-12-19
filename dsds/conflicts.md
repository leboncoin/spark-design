# Conflicts between sources: full account

This file keeps the full text of each conflict between the sources of the Spark documents, and the state of each source.
Maintainers read it. Product owners and designers do not need it.

Each conflict has the same id here and in the section "Les conflits entre les sources" of `spark.dsds.yaml`.
The base document holds only the decision. This file holds what each source says, with the file names, so that a maintainer can check the decision.

When you record a conflict, write the detail here under the id, and write the decision in `spark.dsds.yaml`. See "Record a conflict" in [README.md](README.md).

The text is kept as written in the base document. The `<dsds:...>` links in it are not live in this file.

## Open decisions

The rewrite of the entries for product readers found these doubts. Each one needs an answer from the design system owner. The entries keep their current wording until the owner decides. When a decision is made, change the entry, add the conflict above when two sources disagree, and remove the line from this table.

| Entry | Doubt | Question for the owner |
| --- | --- | --- |
| `chip` | The description says that a Chip launches a contextual action. Another rule says to avoid a Chip for an action and to use a Button or an IconButton. | Which one is right? |
| `progress-tracker` | A `must` rule asks for at least 3 steps. Spark Android accepts 2 to 6 steps (see `progress-tracker-variant`). | Which minimum applies? |
| `button` | A rule says to avoid a Button for an action that is not principal. The Secondary and Tertiary variants exist for such actions. | Keep the rule or reword it? |
| `decision-actions` | The rule "one primary button per screen" has no exception. The `button` entry excludes modal windows. | Add the exception? |
| `a11y-principles` | The rule on target size says 40 × 40 px. The conflict `target-size` keeps 44 px on mobile for a main element. | Align the rule with 44 px? |
| `lbc-light` | The `must` rule on writing colours with theme classes lost the evidence for its ban on writing the variable or the value. That evidence came from the deleted designer spec. | Keep the ban and find a source, or drop it? |
| `textarea` | The rule "Donner un label visible" requires a visible label, and the same rule allows hiding it. Its evidence supports hiding it. | Which level and wording? |
| `toast` | A rule is about `ToastProvider`, but the entry describes the Toast. | Move the rule to its own entry, or rename it? |
| `input` | On iOS, the meaning of the clear-button modes `whileEditing` and `unlessEditing` is not stated in the entry. They stay in the `for: agent` section. | What do they mean in plain words? |
| `circular-meter`, `menu`, `input-otp` | The preview notes still say that the image comes from the deleted designer spec. | Keep the notes or reword them? |

## State of the sources

### Storybook de Spark web

La source de vérité du code, lue avec docs-list et docs-show : les tokens (Styling/Design Tokens), Button, Card, Chip et Tag en direct, les autres composants par leur doc. La version de ce document (18.3.1) est celle du paquet @spark-ui/components (packages/components/package.json).

### zeroheight, styleguide Spark (100904)

Les guidelines, sur spark.adevinta.com/1186e1705/p/<id>. Relevé le 2026-12-16, 57 pages lues : 25 composants et 8 fondations (tous leurs onglets sauf Code), et 24 pages de groupe 2 (arbres de décision, accessibilité, règles Spark). Relu le 2026-12-18 onglet par onglet : chaque onglet a son adresse (spark.adevinta.com/1186e1705/p/<id>-<nom>/b/<onglet>), et une règle reprise d’un onglet cite cette adresse.

### Specs du designer Spark

Les fichiers Markdown du designer, tirés de zeroheight (statut zh-draft), ont été repris dans les entrées, puis supprimés. Il reste dans specs/ les arbres de décision du web, d’iOS et d’Android. Une règle qui vient d’un spec le dit dans son evidence (« règle reprise du spec du designer (zh-draft) »). Le commit 7459d25 de main (2026-12-17, la fusion de la pull request 2) contient tous les specs, tels qu’ils étaient quand ils ont été supprimés : git show 7459d25:specs/components/<nom>.md, ou specs/foundations/<nom>.md. Les conflits ci-dessous qui citent « le spec du designer » parlent de ces fichiers supprimés. Ni les arbres ni les anciens specs ne remplacent Storybook ni le code des apps ; en cas de désaccord, le code l’emporte.

### Spark iOS et Spark Android (GitHub)

Le code des apps, lu dans leurs dépôts GitHub (branche main) : les inventaires de composants (Package.swift pour iOS, Components.kt pour Android), le fichier qui déclare chaque composant, cité par son source, et les migrations (UPGRADING.md d’Android).

### spark-tokens (GitHub)

Les valeurs des tokens, lues dans leboncoin/spark-tokens, branche main, au commit 04b0ad6 du 2026-12-18 (la fusion de la PR #163, qui génère les tokens depuis des fichiers DTCG tirés de Figma). `npm run dtcg:figma` génère les valeurs dans build/dtcg/spark à partir de tokens/spark/figma, et build.mjs ne lit que ces fichiers générés (avec tokens/spark/asset) : foundation.tokens.json (radius, spacing, borderWidth, opacity, font, typography, shadow, grid), palette.tokens.json, components.tokens.json et six thèmes, part-light, part-dark, pro-light, pro-dark, a11y-light et a11y-dark (<dsds:lbc-light>). tokens/spark/opacity/dim.json5 reste sur main, mais seul `npm run dtcg` (helpers/dtcg/colorTokens.js) le lit : il a un overlay à 0,75 que le build ne lit pas, et l’opacité de build/dtcg/spark n’a que dim1 à dim5. Avant cette fusion, les valeurs étaient dans tokens/spark/size/*.json5 : aucun conflit ci-dessous ne s’appuie plus sur ces fichiers. spark-tokens est du code, donc du premier rang de <dsds:spark#source-order>.

### Figma

La bibliothèque Spark Design System (recherche de composants) et la couverture du fichier Spark Component Specs ; les pages de zeroheight donnent le lien de chaque page de specs. Figma est un état observé, jamais la valeur de référence.

## Conflicts

### button-icon-button-size-sm

**size="sm" de Button et d’IconButton**

Figma et zeroheight (Button, TextLink) : la taille Small n’existe que sur le web, et la zone tactile des apps fait 44 px. L’onglet Design Guidelines de la page zeroheight IconButton garde la taille Small (32 px) et demande, sur mobile, une zone tactile d’au moins 44 px. Le spec du designer citait une décision SPARK-IB-001 du propriétaire du DS, qu’aucun onglet de zeroheight ne nomme. Spark iOS déprécie la taille small de ButtonSize, qui sert aussi aux IconButton (ButtonSize.swift). Spark Android a retiré la petite taille de Button (UPGRADING.md) et garde IconButtonSize.Small (32 dp, zone tactile de 44 dp). Règle retenue : éviter sm sur iOS et Android.

### icon-button-spec-code

**Le spec d’IconButton et le code**

Le spec du designer (zh-draft) dit que la forme est toujours ronde (rounded-full), note lui-même une divergence non résolue avec un pilote qui la disait configurable, dit que aria-disabled garde la navigation au clavier, que contentDescription est obligatoire sur Android et qu’Android a cinq composables. Le code du web (IconButton.tsx) a une prop shape, pill par défaut ; dans Button.tsx, disabled pose l’attribut natif et seul ariaDisabled garde le focus. Spark Android (IconButtonFilled.kt) n’a pas de paramètre shape, a un contentDescription facultatif (null par défaut) et le dossier iconbuttons compte d’autres composables (IconButtonAi, IconButtonBoost, IconButtonPrimary) et un dossier toggle. Le code l’emporte.

### specs-absent-code-present

**Les specs du designer Spark et le code des apps**

Le spec du designer (zh-draft) dit que CircularMeter et DotsIndicator n’existent ni sur iOS ni sur Android, que le SegmentedControl d’iOS est en cours (« WIP »), que le Divider d’iOS est en cours et que FileUpload n’existe pas sur iOS. Spark iOS (Package.swift) a CircularMeter, DotsIndicator, SegmentedControl, Divider et FileUpload, et Spark Android a Meter.Circular et DotsIndicator : le code l’emporte.

### alert-dialog-platforms

**AlertDialog sur iOS et Android**

Le spec du designer dit que l’AlertDialog est un composant du web seulement et que les apps utilisent le composant natif ; zeroheight (Overlays) dit que le composant n’existe pas sur les apps et demande une BottomSheet. Spark Android a un AlertDialog, expérimental, qui enveloppe celui de Material 3 ; Spark iOS n’en a pas. Le code l’emporte : un AlertDialog sur le web et Android, une BottomSheet sur iOS.

### dialog-ios

**Dialog sur iOS**

Le spec du designer marque le Dialog comme disponible sur iOS, avec le bouton de fermeture à droite. Le Package.swift de Spark iOS n’a pas de Dialog : le code l’emporte, une BottomSheet sur iOS.

### dialog-critical-information

**Le Dialog et l’information critique, zeroheight**

La page zeroheight Overlays dit d’utiliser Modal/Dialog pour donner une information critique ou demander une décision, sur le web et Android. La page zeroheight Modal / Dialog dit la même chose dans son introduction, mais sa liste « When to not use » renvoie les messages urgents et les erreurs vers l’Alert Dialog, qu’elle décrit comme le composant des messages urgents ou critiques. Non tranché entre les deux pages ; la règle retenue renvoie les messages urgents et les erreurs à l’AlertDialog, comme la page Modal / Dialog, qui est la page propre au composant.

### menu-native

**Menu sur iOS et Android**

Figma dit « iOS / Android = Natif », c’est-à-dire hors de Spark. Spark Android a un DropdownMenu qui enveloppe celui de Material 3, et Spark iOS un SparkButton qui ouvre le Menu de SwiftUI : le code l’emporte, le menu des apps est un composant Spark qui garde le comportement natif.

### button-intent-basic

**Intent basic de Button**

Le spec du designer liste basic parmi les intents de Button ; Storybook ne le liste pas et basic est déprécié au profit de support. Storybook l’emporte.

### badge-intent-basic

**Intent basic de Badge**

L’onglet Design Guidelines de la page zeroheight Badge et le spec du designer listent basic parmi les intents de Badge, marqué déprécié au profit de support ; le code de Spark web, iOS et Android ne le liste pas. Le code l’emporte.

### dots-indicator-spec-code

**Le spec de DotsIndicator et le code**

Le spec du designer (zh-draft) liste les intents basic et support, demande 2 à 7 points avec une autre navigation au-delà, dit que le toucher existe à la taille Large et donne une animation ease-in-out de 250 ms. Le code a les intents support et surface (CarouselPageIndicator.tsx, DotsIndicatorIntent.swift, DotsIndicatorIntent.kt). Spark Android et le web fenêtrent les points au-delà de maxVisibleDots ou maxDots (5 par défaut), et Spark iOS dessine un point par page : aucun n’a de limite de 7. Le toucher est propre à iOS, à la taille Large ; l’indicateur d’Android n’affiche que la position, et celui du web est un bouton par page. L’animation du web et celle d’Android ont une durée et une courbe propres. La page zeroheight de DotsIndicator, qui passe avant le spec, dit plutôt « idéalement 2 à 5 » éléments et déconseille plus de 6 ou 7 : c’est une consigne d’usage, que le code ne contrôle pas. Le code l’emporte.

### font-weights

**Graisses de police**

zeroheight (Typography) : seulement Regular et Bold. Storybook a font-regular, font-medium, font-semi-bold, font-bold, et les apps utilisent Medium et SemiBold. spark-tokens (font.weight de foundation.tokens.json) n’a que regular (400) et bold (700), et chacun de ses styles de texte prend l’une des deux. Non tranché : Storybook décrit ce qui existe, zeroheight ce qui est recommandé.

### segmented-control-count

**Nombre de segments d’un SegmentedControl**

zeroheight, Overview : au-delà de 8 options, un Select ; zeroheight, Design Guidelines : au-delà de 4 segments, un autre composant (la hiérarchie dit 4 en haut, 3 en bas). Non tranché entre les deux pages. Spark Android (SegmentedControl.kt) lève une exception hors de 2 à 5 segments pour Horizontal et de 4 à 8 pour Vertical (require). Le commentaire de documentation de Spark iOS (SparkSegmentedControl.swift) annonce 2 à 8 segments, sans contrôle lu. Le code du web n’a pas de limite : son 2 à 8 vient de la seule page zeroheight. La doc Storybook du web (SegmentedControl.doc.mdx), qui passe avant zeroheight dans l’ordre de <dsds:spark#source-order>, dit de n’utiliser le SegmentedControl comme saisie de formulaire que pour 2 à 4 options courtes, et de préférer RadioGroup au-delà ; elle le décrit d’abord comme un contrôle de navigation. Storybook l’emporte pour la saisie de formulaire : 4 options au plus. Pour les autres usages, la limite de 8 est retenue, avec 5 au plus pour un Horizontal sur Android, et l’entrée conseille de répartir les segments sur plusieurs lignes au-delà de 4 par ligne.

### on-accent-container-ai-hovered

**ai-container-hovered et on-accent-container**

Le thème leboncoin et Figma diffèrent. on-accent-container est gelé par le propriétaire du DS (le thème l’emporte) ; ai-container-hovered n’est pas tranché, la famille ai migre.

### target-size

**Taille minimale d’une zone cliquable**

zeroheight, Principles : au moins 40 × 40 px ; IconButton et Chip (zeroheight) : 44 px sur mobile ; une zone de fermeture de chip : 24 px ; WCAG 2.5.8 : 24 px. Non tranché : la règle <dsds:a11y-principles#target-size> retient 44 px sur mobile pour un élément principal, cite les 40 × 40 px de la page Principles comme recommandation, et n’admet jamais moins de 24 px.

### scrolling-list-defaults

**Les valeurs par défaut de ScrollingList, le spec du designer, Storybook et le code**

Le spec du designer (zh-draft) dit que les flèches sont des IconButton Medium par défaut. La doc Storybook dit que le snapType par défaut est mandatory et que les contrôles ne s’affichent qu’au survol par défaut ; elle se contredit sur les contrôles, car sa section Controls visibility demande de régler visibility sur hover pour les cacher. Le code du web (ScrollingList.tsx, ScrollingListNextButton.tsx) a snapType none, visibility always et des flèches en size sm. Le code l’emporte.

### pagination-spec-code

**Le spec de Pagination et le code**

Le spec du designer (zh-draft) dit que les flèches ← et → déplacent le focus entre les liens, que les boutons sont de design ghost et que le visiblePageItems recommandé est impair. La doc Storybook ne liste que Entrée, Tab et Maj+Tab, et dit que visiblePageItems doit être impair. Le code du web (PaginationItem.tsx, PaginationPrevTrigger.tsx) n’a pas de gestion des flèches, et donne le design contrast aux pages et aux déclencheurs, filled à la page active. Le code l’emporte : l’impair est obligatoire, les flèches et le design ghost sont écartés.

### avatar-spec-code

**Les tailles et les ajouts d’Avatar, le spec du designer et le code**

Le spec du designer (zh-draft) donne sept tailles, de 3xl à xs, un bouton modifier ou ajouter seulement à partir de 2xl (la page zeroheight, onglet Design guidelines, dit la même chose), et pas de badge de présence à la taille xs. Spark web (Avatar.tsx) a six tailles, de xs à 2xl, sans 3xl ; la doc Storybook dit « 5 sizes » et conseille Avatar.Action à partir de lg ; Avatar.OnlineBadge s’affiche aussi à la taille xs. Spark Android a une taille XXXL (128 dp) et ne dessine rien à la taille XS (AvatarAddonScope.kt). Le code l’emporte : la règle retient lg pour le bouton, et la présence à la taille xs n’est pas tranchée entre le web et Android.

### spinner-spec-code

**Le spec de Spinner et le code**

Le spec du designer (zh-draft) dit qu’Android a un type déterminé, que le bouton en état loading est propre au web, que la taille par défaut est Medium et l’intent par défaut Support, et que aria-label est obligatoire. Le code de Spark Android (Spinner.kt, Spinner.md) n’a pas de progression : le Spinner y est indéterminé, comme sur iOS (SparkSpinner.swift) et sur le web, et le déterminé est un autre composant, CircularProgressIndicator. Le Button d’iOS (SparkButton.swift) et celui d’Android (ButtonFilled.kt) ont aussi un état de chargement. Le code du web (Spinner.tsx, Spinner.styles.tsx) a size et intent à current par défaut et un label facultatif, rendu en texte masqué. Le code l’emporte.

### chip-selected

**Chip sélectionnée**

Storybook a pressed ; Figma dit que l’état sélectionné n’existe que sur le web.

### rating-spec-code

**Le spec du Rating et le code**

Le spec du designer (zh-draft) dit que chaque étoile du Rating a le focus, que Début et Fin vont au minimum et au maximum, qu’Entrée et Espace confirment, qu’un retour haptique suit chaque choix, que l’animation ne touche que l’étoile choisie et que la saisie est un radiogroup. Le code du web (Rating.tsx) met une seule étoile dans l’ordre de tabulation, gère les flèches et Espace, et n’a ni Début, ni Fin, ni Entrée ; son animation suit le survol et le focus de chaque étoile. Le radiogroup est propre au web : Spark Android a un curseur et Spark iOS un bouton ajustable (<dsds:rating-input>). Spark Android ne donne un retour haptique qu’au glissé, pas au toucher. Le spec dit aussi qu’un RatingDisplay n’a pas le focus ; avec asChild sur un lien, il l’a. La doc Storybook de Rating dit que Haut augmente et Bas diminue, le code fait l’inverse. Le code l’emporte.

### breadcrumb-current-page

**La page courante du Breadcrumb, le spec du designer et le code**

Le spec du designer (zh-draft) dit que la page courante est focusable et cliquable, « sans action ». Le code du web (BreadcrumbCurrentPage.tsx) en fait un span avec role=link, aria-disabled et aria-current=page, sans tabindex : elle n’a pas le focus, et la doc Storybook l’appelle un lien non interactif. Le code l’emporte.

### textarea-ios

**Textarea sur iOS**

Figma (Text-view area) : non disponible sur iOS. Le Package.swift de Spark iOS a TextInput, qui contient TextField et TextEditor : le code l’emporte.

### form-field-implicit

**FormField implicite, zeroheight et le code**

La page zeroheight Form field dit que tous les champs de saisie de Spark utilisent FormField en coulisses, sans qu’il faille l’écrire, et que FormField sert à un champ personnalisé ou à un contrôle plus fin de l’état. Le code du web ne le fait pas : Input (Input.tsx) lit seulement le contexte de FormField avec useFormFieldControl (FormFieldControl.tsx), qui rend un objet vide hors d’un FormField. Sans FormField, rien ne donne à l’Input un label, une description ni un état invalide. Le code l’emporte : l’Input n’a pas de FormField implicite, et le label est à fournir quand le champ n’est pas dans un FormField.

### label-required-indicator-color

**La couleur de l’indicateur de Label, le spec du designer et le code**

Le spec du designer (zh-draft) et la page zeroheight de Label donnent à l’astérisque de Label la couleur On Surface Dim 3. Le code du web (LabelRequiredIndicator.tsx) la fixe à on-surface/dim-1. Le code l’emporte.

### breakpoints-grid

**Points de rupture et grille, le spec du designer et le code**

Le spec du designer (zh-draft) décrit une grille commune au web, à Android et à iOS : une gouttière lg en compact, 12 colonnes seulement sur le web desktop (Android « N/A »), 6 ou 8 colonnes en paysage compact, des largeurs de colonne en px, et place les valeurs du web « probablement » dans defaultTheme.ts. Spark web déclare ses points de rupture dans base.css (--breakpoint-sm à xl, de 640 à 1280 px ; aucun defaultTheme.ts) et n’a ni token ni composant de grille. Spark Android a Layout, qui choisit 4, 8 ou 12 colonnes, la marge et la gouttière selon la seule largeur de la classe de taille de fenêtre, avec une gouttière compacte plus petite que lg et 12 colonnes en largeur expanded. Spark iOS n’a ni point de rupture ni grille dans son code. Le dépôt spark-tokens (build/dtcg/spark/foundation.tokens.json, depuis la fusion du 2026-12-18) a en revanche un groupe grid, avec pour le web (desktop, tablet, mobileLandscape, mobilePortrait), Android et iOS (mobilePortrait, mobileLandscape, tabletPortrait) le nombre de colonnes, la gouttière et la largeur de colonne : ces valeurs sont celles du spec, avec 12 colonnes et une gouttière xl seulement sur web.desktop, une gouttière lg ailleurs, et 6 colonnes en paysage sur le web et Android, 8 sur iOS. Il n’a ni point de rupture ni taille d’écran. La grille d’Android de spark-tokens (4, 6 ou 8 colonnes, jamais 12) diffère de Layout. Le code l’emporte : les colonnes, les gouttières et les largeurs de colonne du spec viennent de spark-tokens ; les tailles d’écran du spec n’ont pas de source dans le code et sont écartées ; l’écart entre Layout et la grille d’Android de spark-tokens n’est pas tranché.

### progress-tracker-variant

**Les variantes de ProgressTracker, le spec du designer et le code**

Le spec du designer (zh-draft) donne les variantes Tinted et Outlined sans les limiter à une plateforme, et plafonne le nombre d’étapes à 6. Spark web (ProgressTracker.tsx) n’a pas de prop variant, seulement size, intent, orientation, stepIndex, onStepClick et readOnly, et ne limite pas le nombre d’étapes. Spark Android a un paramètre style (Tinted ou Outlined) et Spark iOS un paramètre variant. Spark Android (ProgressTracker.kt) exige de 2 à 6 étapes (require(items.size in 2..6)). Le code l’emporte : tinted et outlined n’existent que sur les apps ; le plafond de 6 étapes vaut sur Android, où le code l’impose, et n’est pas retenu sur le web, qui ne limite pas les étapes ; aucune limite n’a été lue sur iOS.

### progress-spec-code

**Progress, le spec du designer et le code**

Le spec du designer (zh-draft) donne la forme carrée (Rounded-none) par défaut, sans la limiter à une plateforme, et dit que aria-valuenow, aria-valuemin et aria-valuemax sont obligatoires. Spark web a la forme square par défaut (Progress.tsx), mais Spark Android (isRounded = true) et Spark iOS (ProgressBarShape.default) ont la forme arrondie par défaut. La doc Storybook dit que ces trois attributs sont à fournir (SHOULD). Elle présente aussi getValueLabel, que le code du web déprécie au profit de getAriaValueText. Le code l’emporte. Le spec nomme aussi un indicateur d’arrêt, propre à Android, que Progressbar.kt n’expose pas : il est écarté.

### popover-spec-code

**Le spec de Popover et le code**

Le spec du designer (zh-draft) dit que tous les intents autres que surface et info sont dépréciés, que la largeur va de 100 à 320 dp avec une hauteur minimale de 44 dp, et que Popover est en cours (« WIP ») sur iOS. Seul Spark iOS (PopoverIntent.swift) déprécie ces intents ; Spark web (PopoverContext.tsx) et Spark Android (PopoverIntent.kt) en ont neuf, sans dépréciation. Spark Android (PopoverDefaults.kt) a une largeur minimale de 40 dp et une hauteur minimale de 24 dp, et un maximum de 320 dp. Spark iOS a un module Popover dans Package.swift. Le code l’emporte : surface et info sont recommandés, pas imposés, et les valeurs du spec sont écartées.

### skeleton-spec-code

**Skeleton, le spec du designer et le code**

Le spec du designer (zh-draft) demande un aria-label sur le conteneur et un fondu de 500 ms quand le contenu apparaît, sur le web comme sur Android. Spark web (Skeleton.tsx) n’a pas d’aria-label : le conteneur a role=presentation, les éléments aria-hidden, et la prop label ajoute un texte visuellement caché. Son animation (Skeleton.styles.ts) est un masque qui se déplace, coupé par prefers-reduced-motion, sans fondu d’apparition. Spark Android a un fondu enchaîné entre le contenu et l’espace réservé (Placeholder.kt). Le code l’emporte. Le spec donne aussi des valeurs (largeurs de ligne, rayons, espacements, durées) que le code tient dans des tokens : elles sont écartées.

### switch-spec-code

**Le spec de Switch et le code**

Le spec du designer (zh-draft) dit que le Switch a des icônes par défaut, et que son libellé est obligatoire et toujours à droite. Spark web (Switch.tsx, SwitchInput.tsx) a des icônes Check et Close par défaut, un libellé facultatif (sans libellé, un aria-label) et une prop reverse qui place le libellé à gauche. Spark Android (Switch.kt) n’a pas d’icônes par défaut (icons vaut null) et SwitchLabelled place le contenu avant l’interrupteur. Spark iOS (SparkToggle.swift) suit le réglage d’accessibilité isOnOffSwitchLabelsEnabled. Le code l’emporte.

### tag-spec-code

**Le spec de Tag et le code**

Le spec du designer (zh-draft) donne au Tag du web une largeur maximale de 240 px, modifiable, et nomme Error l’intent d’erreur. Spark web (Tag.styles.tsx) ne fixe aucune largeur maximale (whitespace-nowrap, pas de max-w) et nomme cet intent danger, comme Spark Android et Spark iOS. Le code l’emporte : la largeur maximale est écartée. Le spec réserve aussi l’intent surface aux images ; la doc de Spark Android le dit conçu pour des images ou des surfaces chargées, et la règle retient les deux.

### accordion-spec-code

**Le spec d’Accordion et le code**

Le spec du designer (zh-draft) dit que l’Accordion suit le Disclosure (Show/Hide) Pattern, limite le texte de l’en-tête à 2 lignes avec une troncature par points de suspension, met un padding md à l’horizontale et lg à la verticale dans l’en-tête, anime le contenu en 250 ms, et désactive l’animation avec prefers-reduced-motion. Spark web dit que l’Accordion suit l’Accordion Pattern (Accordion.doc.mdx), ne tronque pas le texte de l’en-tête (AccordionItemTrigger.tsx n’a ni line-clamp ni truncate), met px-lg et py-md, anime le contenu en duration-200 et la flèche en duration-100, et n’applique motion-reduce qu’à la flèche (AccordionItemContent.tsx n’en a pas). Le code l’emporte : l’entrée ne reprend aucun de ces points du spec.

### combobox-spec-code

**Le spec de Combobox et le code**

Le spec du designer (zh-draft) dit que le Combobox est disponible sur iOS, qu’il a un placeholder par défaut « Choose » et un message « No results » quand rien ne correspond. Spark iOS n’a aucun composant Combobox (Package.swift). Spark web (Combobox.tsx, ComboboxInput.tsx, ComboboxEmpty.tsx) n’a aucun texte par défaut : le placeholder est facultatif et Combobox.Empty affiche le texte donné en enfant. Spark Android (ComboBox.kt) a un placeholder facultatif, à null par défaut. Le code l’emporte : le Combobox est absent sur iOS et les deux textes sont écartés. Le spec nomme aussi « Dropdown + filter » et « Input + suggestions » deux modes que le code n’a pas : le web ne connaît que allowCustomValue, qui autorise la saisie libre.

### drawer-spec-code

**Le spec de Drawer et le code**

Le spec du designer (zh-draft) demande un « rôle WAI-ARIA Drawer » et classe le Drawer comme web seulement. Spark web (Drawer.doc.mdx, DrawerContent.tsx) suit le patron WAI-ARIA Dialog, avec role="dialog" : ARIA n’a pas de rôle Drawer. Spark Android a des panneaux de navigation latéraux (ModalNavigationDrawer, DismissibleNavigationDrawer, PermanentNavigationDrawer), absents du catalogue. Le code l’emporte : la règle d’accessibilité reprend le patron Dialog, et l’entrée cite le panneau Android comme équivalent d’un menu latéral.

### meter-spec-code

**Le spec de Meter et le code**

Le spec du designer (zh-draft) dit que le Meter existe sur le web et sur Android (Android : le dossier progress), et lui donne un texte d’aide ou les bornes min et max en option, des formes nommées Rounded-full (par défaut) et Rounded-none, et une durée d’animation de 600 à 900 ms. Spark web (Meter.tsx, MeterTrack.tsx) n’a ni texte d’aide ni affichage des bornes, nomme les formes rounded (par défaut) et square, et anime en 700 ms (MeterTrack.styles.ts). Spark Android n’a pas de Meter linéaire : son Meter (Meter.kt) est circulaire, l’équivalent de CircularMeter, et LinearProgressIndicator est l’équivalent de Progress. Spark iOS n’a pas de Meter, comme le dit le spec. Le code l’emporte : le Meter linéaire n’existe que sur le web, et le texte d’aide et les bornes sont écartés.

### segmented-gauge-spec-code

**Le spec de SegmentedGauge et le code**

Le spec du designer (zh-draft) donne de 3 à 5 segments à la jauge. Spark Android (GaugeSegments.kt) et Spark iOS (SegmentedGaugeSegments.swift) n’offrent que 3 ou 5 segments. Spark web (SegmentedGauge.tsx) ne fixe aucun nombre : il vaut max - min + 1. Le code l’emporte : la règle retient 3 ou 5 segments.

### toast-spec-code

**Le spec de Toast et le code**

Le spec du designer (zh-draft) donne au toast web une entrée en ease-decelerate-back et une sortie en ease-standard, de 400 ms chacune, et trois durées d’affichage : courte (environ 4 s), longue (environ 10 s) et indéfinie. Spark web (Toast.styles.ts) applique ease-standard aux deux sens, dure 400 ms à l’entrée et 250 ms à la sortie, et n’a pas ces trois durées : timeout est un nombre de millisecondes. Spark Android (SnackbarDuration) et Spark iOS (SnackbarAutoDismissDelay) nomment les durées. Le code l’emporte : les règles ne reprennent aucune valeur d’animation ni de durée.

### button-spec-code

**Le spec de Button et le code**

Le spec du designer (zh-draft) dit que l’état Loading de Button n’est pas disponible sur iOS. Spark iOS (SparkButton.swift, ButtonIsLoadingEnvironmentValues.swift) a un état de chargement : le modificateur sparkButtonIsLoading affiche un SparkSpinner dans le bouton. Spark web (Button.tsx, isLoading) et Spark Android (Button.kt, isLoading) l’ont aussi. Le code l’emporte : le chargement existe sur les trois plateformes, et l’entrée ne dit plus qu’il manque sur iOS.

### card-spec-code

**Le spec de Card et le code**

Le spec du designer (zh-draft) liste les intents Surface, Main, Support, Accent, Neutral, Info, Error, Alert, Success et AI, donne à la Card une forme Rounded-Highlight (en ticket, coin bas gauche à 0) et une animation pulse du Backdrop sur le web, et dit que la bannière est une étiquette de catégorie. Spark web (Card.styles.tsx, Type.tsx) a neuf intents : main, support, accent, success, alert, danger, info, neutral et surface, sans intent AI et avec danger pour l’erreur. Son index.ts n’exporte pas le Backdrop : l’animation pulse n’est pas accessible. Spark Android (Card.kt) donne aux cartes Highlight la forme SparkTheme.shapes.medium ; CardHighlightShape, la forme en ticket, n’est utilisée que dans sa propre prévisualisation. La documentation Storybook (Card.doc.mdx) dit que la bannière indique le type, la catégorie ou le statut. L’onglet Guidelines Design de la page zeroheight Card réserve la bannière aux étiquettes de catégorie, ni statut ni action, et renvoie à Badge pour un statut. Le code l’emporte : les règles ne reprennent ni l’intent AI, ni la forme en ticket, ni l’animation pulse, et la bannière peut dire un statut, jamais une action.

### checkbox-spec-code

**Le spec de Checkbox et le code**

Le spec du designer (zh-draft) dit que la Checkbox n’a que l’intent support, et que sa carte de sélection a un titre obligatoire avec une description facultative, ou un contenu libre. Spark web (CheckboxInput.styles.ts) a huit intents (main, support, accent, success, alert, error, info, neutral), support par défaut, et n’a aucune carte de sélection (index.ts n’exporte que Checkbox et CheckboxGroup). Spark Android (CheckBox.kt) et Spark iOS (SelectionControlsIntent.swift) n’ont que support et l’erreur. Spark Android n’a pour la carte (Checkbox.Card) que le contenu libre, sans titre ni description ; Spark iOS (SparkCheckboxCard.swift) a le titre, la description, l’addon et le contenu libre. Le code l’emporte : la règle de couleur nomme les intents de chaque plateforme, et la règle de la carte nomme ce qui existe sur chacune.

### chip-spec-code

**Le spec de Chip et le code**

Le spec du designer (zh-draft) donne deux tailles à la Chip, Medium (32 px) et Large (44 px), sur les trois plateformes, quatre intents (Support, Main, Surface, Neutral), et dit que l’état sélectionné s’expose par aria-selected ou aria-pressed. Il réserve aussi le Tag aux étiquettes sans interaction. Spark web (Chip.styles.tsx) n’a qu’une hauteur, h-sz-32, et Spark Android (ChipDefaults.kt) qu’une hauteur minimale de 32 dp. Seul Spark iOS (ChipSize.swift, ChipToken+Size.swift) a medium et large. Le web (Chip.styles.tsx) et Android (ChipIntent.kt) ont neuf intents, sans dépréciation : support, accent, main, success, alert, danger, info, neutral et surface. Spark iOS (ChipIntent.swift) a les mêmes neuf cas, mais déprécie accent, danger, alert, info, main et success, et son allCases ne renvoie que neutral, support et surface. Spark web n’utilise que aria-pressed (useChipElement.tsx), et Spark Android donne le rôle Checkbox à une ChipSelectable (Chip.kt). La doc Storybook de Chip dit qu’une Chip peut aussi afficher une donnée, et le web rend une div quand elle n’a ni onClick ni pressed. Le code l’emporte : la règle de taille vaut pour iOS seulement, aucune règle ne reprend la liste des intents, et aucune règle ne réserve le Tag aux étiquettes sans interaction : la Chip peut aussi montrer un statut ou une catégorie courte.

### circular-meter-spec-code

**Le spec de CircularMeter et le code**

Le spec du designer (zh-draft) donne au CircularMeter un intent par défaut selon la valeur : erreur de 0 à 40 %, avertissement de 40 à 70 %, succès de 70 à 100 %, modifiable. Spark web (CircularMeter.tsx, CircularMeterTrack.tsx) n’a pas cette logique : l’intent est une prop, support par défaut, indépendante de la valeur, et il nomme danger l’intent d’erreur. Spark Android (MeterDefaults.kt) a aussi l’intent Support par défaut. Le code l’emporte : l’entrée ne reprend aucun seuil ni aucun intent par plage.

### dialog-spec-code

**Le spec de Dialog et le code**

Le spec du designer (zh-draft) dit que withFade est un flou (« blur »), propre au web, et que sur Android le Dialog n’a pas de rayon de bordure par défaut et a son bouton de fermeture à gauche. Spark web (Dialog.doc.mdx, DialogBody.tsx) fait de withFade un fondu par masque alpha, qui signale le contenu qui dépasse, sans flou. Spark Android (ModalScaffold.kt) n’a pas de rayon sur téléphone, où le composant est plein écran, mais prend SparkTheme.shapes.large sur tablette et pliable, où le bouton de fermeture n’existe que sans bouton d’action. Le code l’emporte : l’entrée retient le fondu, et le bouton de fermeture à gauche avec cette réserve ; le rayon est écarté.

### input-otp-spec-code

**Le spec d’InputOTP et le code**

Le spec du designer (zh-draft) dit que chaque case est nommée « Digit X of N », que le composant annonce « Code complete » quand toutes les cases sont remplies, que les flèches gauche et droite passent à la case suivante ou précédente, que Retour arrière efface la case remplie et reste dessus, ou recule et efface depuis une case vide, que le composant compte de 4 à 8 cases, qu’il sert un code numérique, que la valeur est en Display 2 et que le retour haptique n’arrive qu’à la saisie complète du code. Spark web (InputOTP.tsx, InputOTPSlot.tsx, useInputOTP.ts) rend les cases en div sans nom, nomme le groupe (role="group" avec aria-labelledby ou aria-label) et n’annonce rien à la saisie complète. Il garde un seul input réel : les flèches sont bloquées et le focus reste sur la dernière case vide, et Retour arrière supprime le dernier caractère. Il ne limite pas le nombre de cases (maxLength vient du nombre de InputOTP.Slot, 4 sans case), accepte les types text, number, password et tel, et met la valeur en text-display-3 (InputOTP.styles.ts). Spark iOS (SparkInputOTP.swift) offre 4, 6 ou 8 chiffres, un code numérique, lettres ou alphanumérique, et un retour haptique à chaque changement de valeur et à chaque erreur. Le code l’emporte : les règles ne reprennent aucun de ces points du spec.

### menu-spec-code

**Le spec de Menu et le code**

Le spec du designer (zh-draft) dit que le focus reste piégé dans le menu, que Tab sur le déclencheur puis Entrée ou Espace ouvre le menu, qu’un menu destructif utilise la couleur Error, que « sélections multiples » renvoie vers dropdown alors que sa propre liste de types met un menu à sélection simple ou multiple, et il donne des tailles : items de 48 px, conteneur de 112 à 280 px. La documentation Storybook de Spark web (Menu.doc.mdx) dit que Tab ferme le menu et envoie le focus à l’élément suivant, et que Menu.CheckboxItem et Menu.RadioItem font les sélections multiple et simple dans le menu. Le style web (MenuItemStyles.tsx) donne la même couleur de texte à tous les intents, danger compris : aucune couleur d’erreur. Il fixe une hauteur minimale de sz-44 et une largeur minimale de sz-192 (MenuPopup.tsx) ; les valeurs du spec sont celles de Spark Android (DropdownMenu.kt : 48 dp, 112 à 280 dp). Le code l’emporte : le focus n’est pas piégé, la couleur Error et les tailles sont écartées, et Menu.CheckboxItem et Menu.RadioItem existent sur le web. La préférence du designer pour dropdown quand le choix est multiple reste une règle.

### radio-group-spec-code

**Le spec de RadioGroup et le code**

Le spec du designer (zh-draft) dit que le RadioGroup n’a que l’intent support, que son libellé est toujours à droite du radio et qu’il y a toujours une option présélectionnée. Spark web (RadioInput.styles.ts) a huit intents (main, support, accent, neutral, info, success, alert, error), support par défaut, et RadioGroup.tsx a une prop reverse qui place le libellé à gauche ; value et defaultValue y sont facultatifs, et la doc Storybook dit que Tab va à l’option cochée ou, à défaut, à la première. Spark iOS a sparkRadioButtonIntent (SparkRadioButton.swift) et une sélection facultative (SparkRadioGroup.swift, Binding<ID?>). Spark Android (RadioButton.kt) passe de l’intent support à l’intent danger avec le paramètre error. Le code l’emporte : l’entrée ne limite aucun intent, garde reverse en option, et la présélection est un conseil (should).

### rating-reduced-motion

**L’animation du Rating et prefers-reduced-motion, le spec du designer et le code**

Le spec du designer (zh-draft) dit que l’animation d’agrandissement de l’étoile du Rating est coupée avec prefers-reduced-motion. Le code du web (RatingStar.styles.ts) agrandit l’étoile au survol et au focus avec transition-all duration-200 hover:scale-150 focus-visible:scale-150, sans variante motion-reduce, alors que Collapsible, Meter, Skeleton et Accordion en posent une. Le code l’emporte : l’entrée ne reprend pas cette règle.

### segmented-control-spec-code

**Le spec de SegmentedControl et le code**

Le spec du designer (zh-draft) dit que le clavier a aussi Début et Fin (premier et dernier segment), que le mode par défaut compte 2 à 4 segments et le mode multiligne 4 à 8, que la hauteur est de 44 px et que le composant garde toujours le rôle radio. Spark web (useSegmentedControlNavigation.ts) n’a ni Début ni Fin : les flèches gauche et droite, et aussi haut et bas, passent au segment suivant ou précédent, bouclent aux extrémités, sautent les segments désactivés et sélectionnent le segment qui prend le focus. Spark web (SegmentedControl.tsx) ne limite pas le nombre de segments : rowLength les répartit sur plusieurs lignes. Spark Android (SegmentedControl.kt) lève une exception hors de 2 à 5 segments pour Horizontal et de 4 à 8 pour Vertical, a une hauteur minimale de 52 dp (SegmentedControlTokens.kt) et un paramètre role qui accepte Role.Tab. Spark iOS (SparkSegmentedControl.swift) annonce 2 à 8 segments dans son commentaire de documentation, avec 4 segments par ligne par défaut. Le code l’emporte : les règles ne reprennent ni Début et Fin, ni les hauteurs, et le nombre de segments suit Android, qui impose 2 à 5 en Horizontal et 4 à 8 en Vertical ; la limite de 8 du web et d’iOS n’est lue que dans la documentation, et la doc Storybook limite à 4 les options d’une saisie de formulaire (voir <dsds:spark#segmented-control-count>).

### table-spec-code

**Le spec de Table et le code**

Le spec du designer (zh-draft) demande de nommer le tableau avec un <caption> ou un aria-labelledby, des <th scope="col"> et <th scope="row"> pour les en-têtes, un aria-sort sur les en-têtes triables, et un ordre de tabulation qui va de la barre d’outils aux en-têtes triables, aux actions globales puis aux actions de chaque ligne. Spark web (Table.doc.mdx, TableColumnHeader.tsx) s’appuie sur React Aria : le tableau a role="grid", les en-têtes ont role="columnheader", sans <caption> ni scope, et le nom vient de aria-label ou aria-labelledby sur Table.Grid. En mode grille, les flèches passent de cellule en cellule et les éléments focalisables des cellules du corps sortent de l’ordre de tabulation ; Entrée ou F2 donne le focus à l’intérieur d’une cellule, Échap ou F2 le rend. Le code l’emporte : la règle d’accessibilité retient aria-label ou aria-labelledby et isRowHeader, et l’entrée ne reprend ni le <caption>, ni les <th scope>, ni l’ordre de tabulation du spec.

### border-spec-code

**Le spec de Border et le code**

Le spec du designer (zh-draft) dit que Spark définit quatre épaisseurs de bordure (none, sm, md, lg) dans tokens/definitions/border.json de spark-tokens, déclarées « cross-theme, cross-platform ». Ce fichier n’existe pas dans spark-tokens : les épaisseurs sont dans build/dtcg/spark/foundation.tokens.json (groupe borderWidth), qui a cinq niveaux, none (0), sm (1 px), md (2 px), lg (4 px) et xl (8 px). Spark web (base.css) a quatre épaisseurs de mêmes valeurs, --border-width-0, -sm, -md et -lg, sans xl. Spark iOS (BorderWidth.swift) a trois épaisseurs, none, small et medium. Spark Android (SparkTheme.kt) n’a aucune échelle d’épaisseurs : chaque composant fixe la sienne. Le code l’emporte : lg existe sur le web et dans spark-tokens mais pas sur iOS, xl n’existe que dans spark-tokens, et Android n’a pas d’échelle.

### spacing-spec-code

**Le spec d’espacement et le code**

Le spec du designer (zh-draft) dit que Spark a 14 tokens d’espacement, de none à 10xl, dont 4xl stable et 5xl à 10xl expérimentaux, que les propriétés CSS ne sont pas définies (classes utilitaires seulement sur le web), et cite tokens/definitions/spacing.json comme source. Spark web (base.css) définit les variables --spacing-0 à --spacing-3xl, et la doc Storybook (Styling/Design Tokens) les affiche avec leur variable CSS. Spark iOS (LayoutSpacing.swift) a sept valeurs, de none à xxxLarge, et le dépôt spark-tokens (build/dtcg/spark/foundation.tokens.json, groupe spacing) en a sept, de none à 3xl (de 0 à 40 px, comme le web), sans fichier spacing.json. Aucune source lue n’a de 4xl ni de 5xl à 10xl. Spark Android n’a pas d’échelle d’espacement. Le code l’emporte : l’entrée ne retient que l’échelle de 0 à 3xl, et écarte le statut expérimental et la mise en garde sur 5xl à 10xl.

### z-index-spec-code

**Le spec de z-index et le code**

Le spec du designer (zh-draft) met le Menu au niveau dropdown, nomme la tooltip comme composant du niveau tooltip, donne l’élévation de Material Design (Elevation.kt) comme équivalent d’Android et place les valeurs dans defaultTheme.ts. Spark web (MenuPopup.tsx) donne au Menu le niveau z-popover ; seuls ComboboxPopover.tsx et PopoverContent.styles.ts (elevation="dropdown") posent z-dropdown. Aucun composant du web n’utilise z-tooltip ni z-skip-link, et il n’y a pas de composant Tooltip dans packages/components/src. Les niveaux sont dans base.css (--z-index-*), pas dans defaultTheme.ts. Spark Android (Surface.kt) dit que l’élévation ne change pas le z-index d’une Surface, et ElevationTokens règle l’ombre. Le code l’emporte : la règle de rôle ne nomme pas le Menu, et l’entrée ne donne pas l’élévation comme équivalent.

### motion-spec-code

**Le spec de Motion et le code**

Le spec du designer (zh-draft) dit que Spark a 14 tokens de mouvement, sept durées (motion.duration.*) et sept courbes, lus dans tokens/definitions/motion.json de leboncoin/spark-tokens, et que iOS n’a aucun token de durée nommé, alors que les durées d’Android ne sont pas vérifiées. Le code dit autre chose. Le dépôt leboncoin/spark-tokens n’a aucun token de mouvement : tokens/spark ne contient que color, figma et opacity, et les fichiers foundation, palette et components de build/dtcg/spark (radius, spacing, borderWidth, opacity, font, typography, shadow, grid) n’ont ni durée ni courbe. Spark web (keyframes.css) a une seule durée nommée, --spark-animation-duration, et sept courbes --ease-* ; les autres durées sont des conseils de la page Storybook Styling/Animations, et animation-duration-* accepte tout entier. Spark iOS (Theme.swift) n’a ni durée ni courbe nommée. Spark Android n’expose aucun token de mouvement : tokens/Elevation.kt (spark-core) garde, en private, une courbe (OutgoingSpecEasing) et des TweenSpec de 120 et 150 ms pour l’élévation. Le spec fait passer l’opacité de l’animation Pulse de 0 à 1 ; le code (ping, keyframes.css) la fait passer de 1 à 0. Sa section Accessibilité dit aussi qu’aucune règle de prefers-reduced-motion n’est vérifiée, alors que sa section sur l’accessibilité du mouvement en demande une : Storybook (Animations.mdx) donne motion-safe, et Spark iOS ne joue pas l’animation quand Réduire les animations est actif ; Spark Android n’a pas de code qui lit cette préférence. Le code l’emporte : l’entrée ne reprend ni les 14 tokens ni les valeurs, et pointe vers le code.

### radius-spec-code

**Le spec de radius et le code**

Le spec du designer (zh-draft) cite tokens/definitions/radius.json de spark-tokens, avec dix tokens DTCG (radius.none à radius.full et quatre alias radius-component.*), et dit que l’écart de radius.xl entre le web et iOS (24 px) et Android (28 dp) est voulu, d’après $extensions.spark.platform_values. Ce fichier n’existe pas dans spark-tokens, et aucun $extensions.spark.platform_values non plus : les rayons sont dans build/dtcg/spark/foundation.tokens.json (groupe radius), qui a six niveaux, none (0), sm (4 px), md (8 px), lg (16 px), xl (24 px) et full (99999 px), et dans components.tokens.json un seul alias, component.button.radius, qui vaut radius.lg. Spark web (base.css) a bien six niveaux, --radius-0 à --radius-full, de mêmes valeurs (full y est à 9999 px), et les quatre alias --radius-button (full, pas lg), --radius-chip, --radius-input et --radius-tag. Spark iOS (SparkBorder.swift) a xLarge à 24 et Spark Android (Shape.kt) a extraLarge à 28 dp : spark-tokens suit le web et iOS, et aucune source lue ne dit que l’écart d’Android est voulu. Le spec nomme aussi des classes rounded-highlight-sm à rounded-highlight-xl, vues dans zeroheight : ni base.css ni la doc Storybook (Styling/Design Tokens) n’en ont, et Spark Android n’a qu’une extension expérimentale, CornerBasedShape.highlight. Le code l’emporte : l’entrée garde les niveaux et les alias du web, dit que xl change selon la plateforme sans dire que l’écart est voulu, et écarte les variantes highlight.

### shadow-spec-code

**Le spec des ombres et le code**

Le spec du designer (zh-draft) dit que zeroheight nomme les ombres drop-shadow-sm, drop-shadow, drop-shadow-md, drop-shadow-lg et drop-shadow-xl (correspondance « inférée »), donne la couleur sombre rgba(0 0 0 / 0.50) et cite tokens/definitions/shadow.json comme source. Spark web (base.css) définit --shadow-xs à --shadow-xl, --shadow-none et --inset-shadow-xs à --inset-shadow-xl, sans variable --drop-shadow-*, et la doc Storybook (Styling/Design Tokens) ne montre que les classes shadow-* et inset-shadow-*. Le dépôt spark-tokens n’a pas de fichier shadow.json : build/dtcg/spark/foundation.tokens.json a un groupe shadow de sept tokens, sm (0 1 2 px), default (0 4 8), md (0 6 12), lg (0 8 16), xl (0 12 24), 2xl (0 25 25) et focusRing, sans variante inset. Cinq de ces ombres ont les valeurs d’une ombre du web : md, lg et xl portent le même nom et la même valeur que --shadow-md, --shadow-lg et --shadow-xl, sm de spark-tokens vaut --shadow-xs et default vaut --shadow-sm ; 2xl n’a pas d’équivalent dans base.css. Le code l’emporte : la règle impose shadow-* et interdit drop-shadow-*, et l’entrée ne copie aucune valeur. Ce relevé n’a pas relu la page zeroheight Elevation (4253222) du spec.

### typography-spec-code

**Le spec de typography et le code**

Le spec du designer (zh-draft) cite tokens/definitions/typography.json de spark-tokens, avec 16 tokens DTCG (6 title, 8 content, 2 action), des titres tous en Bold, des -highlight en Bold sauf small-highlight en Medium, une police Part SF Pro sur iOS et une police Pro Plus Jakarta Sans. Ce fichier n’existe pas dans spark-tokens : build/dtcg/spark/foundation.tokens.json (groupe typography) a 27 styles, soit six title, six variantes Expanded, huit content et sept action (callout et les styles de lien compris), avec une seule police, Nunito Sans (font.family.base), et deux graisses, regular (400) et bold (700) : small-highlight y est en Bold, comme tous les -highlight. Spark web (utilities.css) a quinze classes text-*, sans variante Expanded ni style de lien, et tous ses -highlight, small-highlight compris, en Bold. Spark Android (Type.kt) a onze styles et un highlightWeight en Bold par défaut. Spark iOS (SparkTypography.swift) a seize styles, bigTitle compris, des -highlight en Medium, des headline et subhead en SemiBold, ce qui diffère de spark-tokens, et la police LBC Denim INK. Aucune source lue ne cite SF Pro ni Plus Jakarta Sans. Le code l’emporte : l’exception de small-highlight, le compte de seize tokens, les polices SF Pro et Plus Jakarta Sans et les valeurs des styles de lien sont écartés. La dépréciation des styles Expanded vient du spec et de spark-tokens, qui les garde avec $deprecated (« Marked deprecated in Figma ») ; le web et Android n’en ont pas.
