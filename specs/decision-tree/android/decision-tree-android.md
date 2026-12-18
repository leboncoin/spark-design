# Decision tree (Android)

Answer the questions to find the component to use.

Spark Android (Jetpack Compose) component names.

## Overview

Start here, then go to the family section.

![Decision tree (Android) – overview](assets/decision-tree-android-overview.png)

- [Data entry](#data-entry)
- [Actions & navigation](#actions--navigation)
- [Status & feedback](#status--feedback)
- [Structure & utility](#structure--utility)

## Data entry

*Does it primarily serve as a control for user input, actions, or navigation?* → A control (input, action, or navigation)  
*Does it collect or modify data?* → Collects / modifies data

![Decision tree (Android) – Data entry](assets/decision-tree-android-data-entry.png)

**Is it a text input field?**

- A text input field
  - *Can it hold multiple lines?*
    - → [MultilineTextField](../../../dsds/components/textarea.dsds.yaml)
    - Single-line only → [TextField](../../../dsds/components/input.dsds.yaml)
- Not a text field
  - *Is it a binary on/off toggle?*
    - → [Switch](../../../dsds/components/switch.dsds.yaml)
    - Not a toggle
      - *Is it a selection control (choose from options)?*
        - A selection control
          - *Are options shown as large selectable cards?*
            - → **SelectionCard**
            - Not cards
              - *Can the user select multiple items?*
                - Multiple items selectable
                  - *Are choices shown as dismissible chips / pills?*
                    - → [Chip](../../../dsds/components/chip.dsds.yaml)
                    - → [Checkbox](../../../dsds/components/checkbox.dsds.yaml)
                - Single item only
                  - *Are options always visible (not in a dropdown)?*
                    - → [RadioButton](../../../dsds/components/radio-group.dsds.yaml)
                    - In a dropdown
                      - *Is it searchable / filterable?*
                        - → [ComboBox](../../../dsds/components/combobox.dsds.yaml)
                        - → [Dropdown](../../../dsds/components/dropdown.dsds.yaml)
        - Numeric or file control
          - *Is it a continuous range (slider)?*
            - → [Slider](../../../dsds/components/slider.dsds.yaml)
            - Not a slider
              - *Does it increment / decrement a value step by step?*
                - → [Stepper](../../../dsds/components/stepper.dsds.yaml)
                - Not a stepper
                  - *Is it for uploading files?*
                    - → [FileUpload](../../../dsds/components/file-upload.dsds.yaml)
                    - → [Rating](../../../dsds/components/rating-input.dsds.yaml)

## Actions & navigation

*Does it primarily serve as a control for user input, actions, or navigation?* → A control (input, action, or navigation)  
*Does it collect or modify data?* → Action or navigation

![Decision tree (Android) – Actions & navigation](assets/decision-tree-android-action-or-nav.png)

**Does it trigger an action (a button)?**

- A button
  - *Does it show only an icon (no text label)?*
    - Icon only
      - *Does it toggle between on and off states?*
        - → [IconToggleButton](../../../dsds/components/icon-button.dsds.yaml)
        - Not a toggle → [IconButton](../../../dsds/components/icon-button.dsds.yaml)
    - Has a text label
      - *Is it a floating main action of the screen?*
        - → [FloatingActionButton](../../../dsds/components/button.dsds.yaml)
        - → [Button](../../../dsds/components/button.dsds.yaml)
- Navigation or overlay
  - *Does it navigate to a different page or in-page section?*
    - Navigation
      - *Is it for in-page navigation?*
        - In-page
          - *Does it switch between content panels (tabs)?*
            - Tabs or segmented control
              - *Is it primary navigation between distinct sections/pages?*
                - Primary navigation
                  - *Is it the main app navigation shown as a bottom bar?*
                    - Main app navigation
                      - *Is it shown as a vertical side bar (large screens)?*
                        - Vertical side bar
                          - *Is it a side menu that slides in from the screen edge?*
                            - → [NavigationDrawer](../../../dsds/components/drawer.dsds.yaml)
                            - Always visible rail → **NavigationRail**
                        - Bottom bar → **NavigationBar**
                    - Not a bottom bar → [Tab](../../../dsds/components/tabs.dsds.yaml)
                - → [SegmentedControl](../../../dsds/components/segmented-control.dsds.yaml)
            - Not tabs
              - *Does it track steps in a multi-step flow?*
                - → [ProgressTracker](../../../dsds/components/progress-tracker.dsds.yaml)
                - → [DotsIndicator](../../../dsds/components/dots-indicator.dsds.yaml)
        - Cross-page
          - *Is it an inline text hyperlink?*
            - → [TextLink](../../../dsds/components/text-link.dsds.yaml)
            - Not a text link → [Button](../../../dsds/components/button.dsds.yaml)
    - Overlay / popup
      - *Does it cover the full screen (modal)?*
        - Full-screen modal
          - *Is it specifically for destructive / confirmation actions?*
            - → [AlertDialog](../../../dsds/components/alert-dialog.dsds.yaml)
            - General-purpose modal
              - *Does it slide in from the side?*
                - → [BottomSheet](../../../dsds/components/bottom-sheet.dsds.yaml)
                - → [ModalScaffold](../../../dsds/components/dialog.dsds.yaml)
        - Floating / anchored
          - *Does it open a contextual action menu?*
            - → [DropdownMenu](../../../dsds/components/menu.dsds.yaml)
            - → [Popover](../../../dsds/components/popover.dsds.yaml)

## Status & feedback

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Status or feedback

![Decision tree (Android) – Status & feedback](assets/decision-tree-android-feedback.png)

**Is it a temporary notification?**

- → [Snackbar](../../../dsds/components/toast.dsds.yaml)
- Not a notification
  - *Is it a small label attached to another element?*
    - → [Badge](../../../dsds/components/badge.dsds.yaml)
    - Progress or gauge
      - *Is it showing a loading / indeterminate state?*
        - Loading state
          - *Is it a content placeholder skeleton?*
            - → [Placeholder](../../../dsds/components/skeleton.dsds.yaml)
            - Not a skeleton
              - *Is it a spinning / animated indicator?*
                - → [Spinner](../../../dsds/components/spinner.dsds.yaml)
                - → [Progressbar](../../../dsds/components/progress.dsds.yaml)
        - Fixed-value gauge
          - *Is it circular?*
            - → [CircularMeter](../../../dsds/components/circular-meter.dsds.yaml)
            - Linear or segmented
              - *Is it divided into discrete segments?*
                - → [SegmentedGauge](../../../dsds/components/segmented-gauge.dsds.yaml)
                - → [Meter](../../../dsds/components/meter.dsds.yaml)

## Structure & utility

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Structure, layout, or utility

![Decision tree (Android) – Structure & utility](assets/decision-tree-android-structure-utility.png)

**Is it structural content (layout or display)?**

- Layout structure
  - *Is it the whole screen layout (bars, content, FAB, snackbar slots)?*
    - → **Scaffold**
    - A part of the screen
      - *Is it the top bar of a screen (title, navigation, actions)?*
        - Screen bar
          - *Is it at the bottom of the screen (actions, FAB)?*
            - → **BottomAppBar**
            - Top of the screen → **TopAppBar**
        - Content container
          - *Is it a row of a list (text, icon, trailing action)?*
            - → **ListItem**
            - Not a list row → [Card](../../../dsds/components/card.dsds.yaml)
- Visual element or utility
  - *Is it an icon or a user image?*
    - Icon or image
      - *Is it a user profile picture?*
        - → [Avatar](../../../dsds/components/avatar.dsds.yaml)
        - Not a profile picture
          - *Is it a picture or an illustration?*
            - → [Image](../../../dsds/components/image.dsds.yaml)
            - → [Icon](../../../dsds/components/icon.dsds.yaml)
    - Text or separator
      - *Is it a separator line between sections?*
        - → [Divider](../../../dsds/components/divider.dsds.yaml)
        - → [Tag](../../../dsds/components/tag.dsds.yaml)

## Full tree

All families in one diagram.

![Decision tree (Android) – full tree](assets/decision-tree-android.png)

## Diagram sources

<details>
<summary>Overview</summary>

```mermaid
flowchart LR
  n0{{"Does it primarily serve as a control for user input, actions, or navigation?"}}
  n1{{"Does it collect or modify data?"}}
  n2[["Data entry ↗"]]
  class n2 family
  n1 -->|"Collects / modifies data"| n2
  n3[["Actions & navigation ↗"]]
  class n3 family
  n1 -->|"Action or navigation"| n3
  n0 -->|"A control (input, action, or navigation)"| n1
  n4{{"Does it communicate status or progress?"}}
  n5[["Status & feedback ↗"]]
  class n5 family
  n4 -->|"Status or feedback"| n5
  n6[["Structure & utility ↗"]]
  class n6 family
  n4 -->|"Structure, layout, or utility"| n6
  n0 -->|"Display, structure, or utility component"| n4
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Data entry</summary>

```mermaid
flowchart LR
  n0{{"Is it a text input field?"}}
  n1{{"Can it hold multiple lines?"}}
  n2(["MultilineTextField"])
  class n2 comp
  n1 --> n2
  n3(["TextField"])
  class n3 comp
  n1 --> n3
  n0 -->|"A text input field"| n1
  n4{{"Is it a binary on/off toggle?"}}
  n5(["Switch"])
  class n5 comp
  n4 --> n5
  n6{{"Is it a selection control (choose from options)?"}}
  n7{{"Are options shown as large selectable cards?"}}
  n8(["SelectionCard"])
  class n8 comp
  n7 --> n8
  n9{{"Can the user select multiple items?"}}
  n10{{"Are choices shown as dismissible chips / pills?"}}
  n11(["Chip"])
  class n11 comp
  n10 --> n11
  n12(["Checkbox"])
  class n12 comp
  n10 --> n12
  n9 -->|"Multiple items selectable"| n10
  n13{{"Are options always visible (not in a dropdown)?"}}
  n14(["RadioButton"])
  class n14 comp
  n13 --> n14
  n15{{"Is it searchable / filterable?"}}
  n16(["ComboBox"])
  class n16 comp
  n15 --> n16
  n17(["Dropdown"])
  class n17 comp
  n15 --> n17
  n13 -->|"In a dropdown"| n15
  n9 -->|"Single item only"| n13
  n7 -->|"Not cards"| n9
  n6 -->|"A selection control"| n7
  n18{{"Is it a continuous range (slider)?"}}
  n19(["Slider"])
  class n19 comp
  n18 --> n19
  n20{{"Does it increment / decrement a value step by step?"}}
  n21(["Stepper"])
  class n21 comp
  n20 --> n21
  n22{{"Is it for uploading files?"}}
  n23(["FileUpload"])
  class n23 comp
  n22 --> n23
  n24(["Rating"])
  class n24 comp
  n22 --> n24
  n20 -->|"Not a stepper"| n22
  n18 -->|"Not a slider"| n20
  n6 -->|"Numeric or file control"| n18
  n4 -->|"Not a toggle"| n6
  n0 -->|"Not a text field"| n4
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Actions & navigation</summary>

```mermaid
flowchart LR
  n0{{"Does it trigger an action (a button)?"}}
  n1{{"Does it show only an icon (no text label)?"}}
  n2{{"Does it toggle between on and off states?"}}
  n3(["IconToggleButton"])
  class n3 comp
  n2 --> n3
  n4(["IconButton"])
  class n4 comp
  n2 --> n4
  n1 -->|"Icon only"| n2
  n5{{"Is it a floating main action of the screen?"}}
  n6(["FloatingActionButton"])
  class n6 comp
  n5 --> n6
  n7(["Button"])
  class n7 comp
  n5 --> n7
  n1 -->|"Has a text label"| n5
  n0 -->|"A button"| n1
  n8{{"Does it navigate to a different page or in-page section?"}}
  n9{{"Is it for in-page navigation?"}}
  n10{{"Does it switch between content panels (tabs)?"}}
  n11{{"Is it primary navigation between distinct sections/pages?"}}
  n12{{"Is it the main app navigation shown as a bottom bar?"}}
  n13{{"Is it shown as a vertical side bar (large screens)?"}}
  n14{{"Is it a side menu that slides in from the screen edge?"}}
  n15(["NavigationDrawer"])
  class n15 comp
  n14 --> n15
  n16(["NavigationRail"])
  class n16 comp
  n14 --> n16
  n13 -->|"Vertical side bar"| n14
  n17(["NavigationBar"])
  class n17 comp
  n13 --> n17
  n12 -->|"Main app navigation"| n13
  n18(["Tab"])
  class n18 comp
  n12 --> n18
  n11 -->|"Primary navigation"| n12
  n19(["SegmentedControl"])
  class n19 comp
  n11 --> n19
  n10 -->|"Tabs or segmented control"| n11
  n20{{"Does it track steps in a multi-step flow?"}}
  n21(["ProgressTracker"])
  class n21 comp
  n20 --> n21
  n22(["DotsIndicator"])
  class n22 comp
  n20 --> n22
  n10 -->|"Not tabs"| n20
  n9 -->|"In-page"| n10
  n23{{"Is it an inline text hyperlink?"}}
  n24(["TextLink"])
  class n24 comp
  n23 --> n24
  n25(["Button"])
  class n25 comp
  n23 --> n25
  n9 -->|"Cross-page"| n23
  n8 -->|"Navigation"| n9
  n26{{"Does it cover the full screen (modal)?"}}
  n27{{"Is it specifically for destructive / confirmation actions?"}}
  n28(["AlertDialog"])
  class n28 comp
  n27 --> n28
  n29{{"Does it slide in from the side?"}}
  n30(["BottomSheet"])
  class n30 comp
  n29 --> n30
  n31(["ModalScaffold"])
  class n31 comp
  n29 --> n31
  n27 -->|"General-purpose modal"| n29
  n26 -->|"Full-screen modal"| n27
  n32{{"Does it open a contextual action menu?"}}
  n33(["DropdownMenu"])
  class n33 comp
  n32 --> n33
  n34(["Popover"])
  class n34 comp
  n32 --> n34
  n26 -->|"Floating / anchored"| n32
  n8 -->|"Overlay / popup"| n26
  n0 -->|"Navigation or overlay"| n8
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Status & feedback</summary>

```mermaid
flowchart LR
  n0{{"Is it a temporary notification?"}}
  n1(["Snackbar"])
  class n1 comp
  n0 --> n1
  n2{{"Is it a small label attached to another element?"}}
  n3(["Badge"])
  class n3 comp
  n2 --> n3
  n4{{"Is it showing a loading / indeterminate state?"}}
  n5{{"Is it a content placeholder skeleton?"}}
  n6(["Placeholder"])
  class n6 comp
  n5 --> n6
  n7{{"Is it a spinning / animated indicator?"}}
  n8(["Spinner"])
  class n8 comp
  n7 --> n8
  n9(["Progressbar"])
  class n9 comp
  n7 --> n9
  n5 -->|"Not a skeleton"| n7
  n4 -->|"Loading state"| n5
  n10{{"Is it circular?"}}
  n11(["CircularMeter"])
  class n11 comp
  n10 --> n11
  n12{{"Is it divided into discrete segments?"}}
  n13(["SegmentedGauge"])
  class n13 comp
  n12 --> n13
  n14(["Meter"])
  class n14 comp
  n12 --> n14
  n10 -->|"Linear or segmented"| n12
  n4 -->|"Fixed-value gauge"| n10
  n2 -->|"Progress or gauge"| n4
  n0 -->|"Not a notification"| n2
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Structure & utility</summary>

```mermaid
flowchart LR
  n0{{"Is it structural content (layout or display)?"}}
  n1{{"Is it the whole screen layout (bars, content, FAB, snackbar slots)?"}}
  n2(["Scaffold"])
  class n2 comp
  n1 --> n2
  n3{{"Is it the top bar of a screen (title, navigation, actions)?"}}
  n4{{"Is it at the bottom of the screen (actions, FAB)?"}}
  n5(["BottomAppBar"])
  class n5 comp
  n4 --> n5
  n6(["TopAppBar"])
  class n6 comp
  n4 --> n6
  n3 -->|"Screen bar"| n4
  n7{{"Is it a row of a list (text, icon, trailing action)?"}}
  n8(["ListItem"])
  class n8 comp
  n7 --> n8
  n9(["Card"])
  class n9 comp
  n7 --> n9
  n3 -->|"Content container"| n7
  n1 -->|"A part of the screen"| n3
  n0 -->|"Layout structure"| n1
  n10{{"Is it an icon or a user image?"}}
  n11{{"Is it a user profile picture?"}}
  n12(["Avatar"])
  class n12 comp
  n11 --> n12
  n13{{"Is it a picture or an illustration?"}}
  n14(["Image"])
  class n14 comp
  n13 --> n14
  n15(["Icon"])
  class n15 comp
  n13 --> n15
  n11 -->|"Not a profile picture"| n13
  n10 -->|"Icon or image"| n11
  n16{{"Is it a separator line between sections?"}}
  n17(["Divider"])
  class n17 comp
  n16 --> n17
  n18(["Tag"])
  class n18 comp
  n16 --> n18
  n10 -->|"Text or separator"| n16
  n0 -->|"Visual element or utility"| n10
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Full tree</summary>

```mermaid
flowchart LR
  n0{{"Does it primarily serve as a control for user input, actions, or navigation?"}}
  n1{{"Does it collect or modify data?"}}
  n2{{"Is it a text input field?"}}
  n3{{"Can it hold multiple lines?"}}
  n4(["MultilineTextField"])
  class n4 comp
  n3 --> n4
  n5(["TextField"])
  class n5 comp
  n3 --> n5
  n2 -->|"A text input field"| n3
  n6{{"Is it a binary on/off toggle?"}}
  n7(["Switch"])
  class n7 comp
  n6 --> n7
  n8{{"Is it a selection control (choose from options)?"}}
  n9{{"Are options shown as large selectable cards?"}}
  n10(["SelectionCard"])
  class n10 comp
  n9 --> n10
  n11{{"Can the user select multiple items?"}}
  n12{{"Are choices shown as dismissible chips / pills?"}}
  n13(["Chip"])
  class n13 comp
  n12 --> n13
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n11 -->|"Multiple items selectable"| n12
  n15{{"Are options always visible (not in a dropdown)?"}}
  n16(["RadioButton"])
  class n16 comp
  n15 --> n16
  n17{{"Is it searchable / filterable?"}}
  n18(["ComboBox"])
  class n18 comp
  n17 --> n18
  n19(["Dropdown"])
  class n19 comp
  n17 --> n19
  n15 -->|"In a dropdown"| n17
  n11 -->|"Single item only"| n15
  n9 -->|"Not cards"| n11
  n8 -->|"A selection control"| n9
  n20{{"Is it a continuous range (slider)?"}}
  n21(["Slider"])
  class n21 comp
  n20 --> n21
  n22{{"Does it increment / decrement a value step by step?"}}
  n23(["Stepper"])
  class n23 comp
  n22 --> n23
  n24{{"Is it for uploading files?"}}
  n25(["FileUpload"])
  class n25 comp
  n24 --> n25
  n26(["Rating"])
  class n26 comp
  n24 --> n26
  n22 -->|"Not a stepper"| n24
  n20 -->|"Not a slider"| n22
  n8 -->|"Numeric or file control"| n20
  n6 -->|"Not a toggle"| n8
  n2 -->|"Not a text field"| n6
  n1 -->|"Collects / modifies data"| n2
  n27{{"Does it trigger an action (a button)?"}}
  n28{{"Does it show only an icon (no text label)?"}}
  n29{{"Does it toggle between on and off states?"}}
  n30(["IconToggleButton"])
  class n30 comp
  n29 --> n30
  n31(["IconButton"])
  class n31 comp
  n29 --> n31
  n28 -->|"Icon only"| n29
  n32{{"Is it a floating main action of the screen?"}}
  n33(["FloatingActionButton"])
  class n33 comp
  n32 --> n33
  n34(["Button"])
  class n34 comp
  n32 --> n34
  n28 -->|"Has a text label"| n32
  n27 -->|"A button"| n28
  n35{{"Does it navigate to a different page or in-page section?"}}
  n36{{"Is it for in-page navigation?"}}
  n37{{"Does it switch between content panels (tabs)?"}}
  n38{{"Is it primary navigation between distinct sections/pages?"}}
  n39{{"Is it the main app navigation shown as a bottom bar?"}}
  n40{{"Is it shown as a vertical side bar (large screens)?"}}
  n41{{"Is it a side menu that slides in from the screen edge?"}}
  n42(["NavigationDrawer"])
  class n42 comp
  n41 --> n42
  n43(["NavigationRail"])
  class n43 comp
  n41 --> n43
  n40 -->|"Vertical side bar"| n41
  n44(["NavigationBar"])
  class n44 comp
  n40 --> n44
  n39 -->|"Main app navigation"| n40
  n45(["Tab"])
  class n45 comp
  n39 --> n45
  n38 -->|"Primary navigation"| n39
  n46(["SegmentedControl"])
  class n46 comp
  n38 --> n46
  n37 -->|"Tabs or segmented control"| n38
  n47{{"Does it track steps in a multi-step flow?"}}
  n48(["ProgressTracker"])
  class n48 comp
  n47 --> n48
  n49(["DotsIndicator"])
  class n49 comp
  n47 --> n49
  n37 -->|"Not tabs"| n47
  n36 -->|"In-page"| n37
  n50{{"Is it an inline text hyperlink?"}}
  n51(["TextLink"])
  class n51 comp
  n50 --> n51
  n52(["Button"])
  class n52 comp
  n50 --> n52
  n36 -->|"Cross-page"| n50
  n35 -->|"Navigation"| n36
  n53{{"Does it cover the full screen (modal)?"}}
  n54{{"Is it specifically for destructive / confirmation actions?"}}
  n55(["AlertDialog"])
  class n55 comp
  n54 --> n55
  n56{{"Does it slide in from the side?"}}
  n57(["BottomSheet"])
  class n57 comp
  n56 --> n57
  n58(["ModalScaffold"])
  class n58 comp
  n56 --> n58
  n54 -->|"General-purpose modal"| n56
  n53 -->|"Full-screen modal"| n54
  n59{{"Does it open a contextual action menu?"}}
  n60(["DropdownMenu"])
  class n60 comp
  n59 --> n60
  n61(["Popover"])
  class n61 comp
  n59 --> n61
  n53 -->|"Floating / anchored"| n59
  n35 -->|"Overlay / popup"| n53
  n27 -->|"Navigation or overlay"| n35
  n1 -->|"Action or navigation"| n27
  n0 -->|"A control (input, action, or navigation)"| n1
  n62{{"Does it communicate status or progress?"}}
  n63{{"Is it a temporary notification?"}}
  n64(["Snackbar"])
  class n64 comp
  n63 --> n64
  n65{{"Is it a small label attached to another element?"}}
  n66(["Badge"])
  class n66 comp
  n65 --> n66
  n67{{"Is it showing a loading / indeterminate state?"}}
  n68{{"Is it a content placeholder skeleton?"}}
  n69(["Placeholder"])
  class n69 comp
  n68 --> n69
  n70{{"Is it a spinning / animated indicator?"}}
  n71(["Spinner"])
  class n71 comp
  n70 --> n71
  n72(["Progressbar"])
  class n72 comp
  n70 --> n72
  n68 -->|"Not a skeleton"| n70
  n67 -->|"Loading state"| n68
  n73{{"Is it circular?"}}
  n74(["CircularMeter"])
  class n74 comp
  n73 --> n74
  n75{{"Is it divided into discrete segments?"}}
  n76(["SegmentedGauge"])
  class n76 comp
  n75 --> n76
  n77(["Meter"])
  class n77 comp
  n75 --> n77
  n73 -->|"Linear or segmented"| n75
  n67 -->|"Fixed-value gauge"| n73
  n65 -->|"Progress or gauge"| n67
  n63 -->|"Not a notification"| n65
  n62 -->|"Status or feedback"| n63
  n78{{"Is it structural content (layout or display)?"}}
  n79{{"Is it the whole screen layout (bars, content, FAB, snackbar slots)?"}}
  n80(["Scaffold"])
  class n80 comp
  n79 --> n80
  n81{{"Is it the top bar of a screen (title, navigation, actions)?"}}
  n82{{"Is it at the bottom of the screen (actions, FAB)?"}}
  n83(["BottomAppBar"])
  class n83 comp
  n82 --> n83
  n84(["TopAppBar"])
  class n84 comp
  n82 --> n84
  n81 -->|"Screen bar"| n82
  n85{{"Is it a row of a list (text, icon, trailing action)?"}}
  n86(["ListItem"])
  class n86 comp
  n85 --> n86
  n87(["Card"])
  class n87 comp
  n85 --> n87
  n81 -->|"Content container"| n85
  n79 -->|"A part of the screen"| n81
  n78 -->|"Layout structure"| n79
  n88{{"Is it an icon or a user image?"}}
  n89{{"Is it a user profile picture?"}}
  n90(["Avatar"])
  class n90 comp
  n89 --> n90
  n91{{"Is it a picture or an illustration?"}}
  n92(["Image"])
  class n92 comp
  n91 --> n92
  n93(["Icon"])
  class n93 comp
  n91 --> n93
  n89 -->|"Not a profile picture"| n91
  n88 -->|"Icon or image"| n89
  n94{{"Is it a separator line between sections?"}}
  n95(["Divider"])
  class n95 comp
  n94 --> n95
  n96(["Tag"])
  class n96 comp
  n94 --> n96
  n88 -->|"Text or separator"| n94
  n78 -->|"Visual element or utility"| n88
  n62 -->|"Structure, layout, or utility"| n78
  n0 -->|"Display, structure, or utility component"| n62
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>
