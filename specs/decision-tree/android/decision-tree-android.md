# Decision tree (Android)

Answer the questions to find the component to use.

Spark Android (Jetpack Compose) component names.

Each link opens the DSDS entry of the component, a YAML file in French. A name in bold has no DSDS entry yet.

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
          - *Can the user select multiple items?*
            - Multiple items selectable
              - *Are choices shown as dismissible chips / pills?*
                - → [Chip](../../../dsds/components/chip.dsds.yaml)
                - Checkbox
                  - *Are options shown as large selectable cards?*
                    - → [Checkbox.Card](../../../dsds/components/checkbox.dsds.yaml)
                    - Not cards → [Checkbox](../../../dsds/components/checkbox.dsds.yaml)
            - Single item only
              - *Are options always visible (not in a dropdown)?*
                - RadioButton
                  - *Are options shown as large selectable cards?*
                    - → [RadioButton.Card](../../../dsds/components/radio-group.dsds.yaml)
                    - Not cards → [RadioButton](../../../dsds/components/radio-group.dsds.yaml)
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
                - → [Tab](../../../dsds/components/tabs.dsds.yaml)
                - → [SegmentedControl](../../../dsds/components/segmented-control.dsds.yaml)
            - Not tabs
              - *Does it track steps in a multi-step flow?*
                - → [ProgressTracker](../../../dsds/components/progress-tracker.dsds.yaml)
                - → [DotsIndicator](../../../dsds/components/dots-indicator.dsds.yaml)
        - Cross-page
          - *Is it a side menu that slides in from the screen edge?*
            - → [ModalNavigationDrawer](../../../dsds/components/drawer.dsds.yaml)
            - Not a side menu
              - *Is it the main app navigation shown as a bottom bar?*
                - → [NavigationBar](../../../dsds/components/navigation-bar.dsds.yaml)
                - Not a bottom bar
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
              - *Is it a read-only star rating?*
                - → [RatingDisplay](../../../dsds/components/rating-display.dsds.yaml)
                - Not a star rating → [SegmentedGauge](../../../dsds/components/segmented-gauge.dsds.yaml)

## Structure & utility

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Structure, layout, or utility

![Decision tree (Android) – Structure & utility](assets/decision-tree-android-structure-utility.png)

**Is it structural content (layout or display)?**

- Content structure
  - *Is it a bar at the top or bottom edge of a screen?*
    - Screen bar
      - *Is it at the bottom of the screen?*
        - → [BottomAppBar](../../../dsds/components/bottom-app-bar.dsds.yaml)
        - Top of the screen → [TopAppBar](../../../dsds/components/top-app-bar.dsds.yaml)
    - Not a screen bar → [Card](../../../dsds/components/card.dsds.yaml)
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

## Not on this platform

The platform adapter removes these web components from this tree.

- [Accordion](../../../dsds/components/accordion.dsds.yaml)
- [Breadcrumb](../../../dsds/components/breadcrumb.dsds.yaml)
- [Carousel](../../../dsds/components/carousel.dsds.yaml)
- **Collapsible**
- [FormField](../../../dsds/components/form-field.dsds.yaml)
- [InputOTP](../../../dsds/components/input-otp.dsds.yaml)
- **Kbd**
- [Label](../../../dsds/components/label.dsds.yaml)
- [Meter](../../../dsds/components/meter.dsds.yaml)
- **Portal**
- [ScrollingList](../../../dsds/components/scrolling-list.dsds.yaml)
- **Slot**
- [Table](../../../dsds/components/table.dsds.yaml)
- **VisuallyHidden**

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
  n7{{"Can the user select multiple items?"}}
  n8{{"Are choices shown as dismissible chips / pills?"}}
  n9(["Chip"])
  class n9 comp
  n8 --> n9
  n10{{"Are options shown as large selectable cards?"}}
  n11(["Checkbox.Card"])
  class n11 comp
  n10 --> n11
  n12(["Checkbox"])
  class n12 comp
  n10 --> n12
  n8 -->|"Checkbox"| n10
  n7 -->|"Multiple items selectable"| n8
  n13{{"Are options always visible (not in a dropdown)?"}}
  n14{{"Are options shown as large selectable cards?"}}
  n15(["RadioButton.Card"])
  class n15 comp
  n14 --> n15
  n16(["RadioButton"])
  class n16 comp
  n14 --> n16
  n13 -->|"RadioButton"| n14
  n17{{"Is it searchable / filterable?"}}
  n18(["ComboBox"])
  class n18 comp
  n17 --> n18
  n19(["Dropdown"])
  class n19 comp
  n17 --> n19
  n13 -->|"In a dropdown"| n17
  n7 -->|"Single item only"| n13
  n6 -->|"A selection control"| n7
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
  n6 -->|"Numeric or file control"| n20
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
  n12(["Tab"])
  class n12 comp
  n11 --> n12
  n13(["SegmentedControl"])
  class n13 comp
  n11 --> n13
  n10 -->|"Tabs or segmented control"| n11
  n14{{"Does it track steps in a multi-step flow?"}}
  n15(["ProgressTracker"])
  class n15 comp
  n14 --> n15
  n16(["DotsIndicator"])
  class n16 comp
  n14 --> n16
  n10 -->|"Not tabs"| n14
  n9 -->|"In-page"| n10
  n17{{"Is it a side menu that slides in from the screen edge?"}}
  n18(["ModalNavigationDrawer"])
  class n18 comp
  n17 --> n18
  n19{{"Is it the main app navigation shown as a bottom bar?"}}
  n20(["NavigationBar"])
  class n20 comp
  n19 --> n20
  n21{{"Is it an inline text hyperlink?"}}
  n22(["TextLink"])
  class n22 comp
  n21 --> n22
  n23(["Button"])
  class n23 comp
  n21 --> n23
  n19 -->|"Not a bottom bar"| n21
  n17 -->|"Not a side menu"| n19
  n9 -->|"Cross-page"| n17
  n8 -->|"Navigation"| n9
  n24{{"Does it cover the full screen (modal)?"}}
  n25{{"Is it specifically for destructive / confirmation actions?"}}
  n26(["AlertDialog"])
  class n26 comp
  n25 --> n26
  n27{{"Does it slide in from the side?"}}
  n28(["BottomSheet"])
  class n28 comp
  n27 --> n28
  n29(["ModalScaffold"])
  class n29 comp
  n27 --> n29
  n25 -->|"General-purpose modal"| n27
  n24 -->|"Full-screen modal"| n25
  n30{{"Does it open a contextual action menu?"}}
  n31(["DropdownMenu"])
  class n31 comp
  n30 --> n31
  n32(["Popover"])
  class n32 comp
  n30 --> n32
  n24 -->|"Floating / anchored"| n30
  n8 -->|"Overlay / popup"| n24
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
  n12{{"Is it a read-only star rating?"}}
  n13(["RatingDisplay"])
  class n13 comp
  n12 --> n13
  n14(["SegmentedGauge"])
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
  n1{{"Is it a bar at the top or bottom edge of a screen?"}}
  n2{{"Is it at the bottom of the screen?"}}
  n3(["BottomAppBar"])
  class n3 comp
  n2 --> n3
  n4(["TopAppBar"])
  class n4 comp
  n2 --> n4
  n1 -->|"Screen bar"| n2
  n5(["Card"])
  class n5 comp
  n1 --> n5
  n0 -->|"Content structure"| n1
  n6{{"Is it an icon or a user image?"}}
  n7{{"Is it a user profile picture?"}}
  n8(["Avatar"])
  class n8 comp
  n7 --> n8
  n9{{"Is it a picture or an illustration?"}}
  n10(["Image"])
  class n10 comp
  n9 --> n10
  n11(["Icon"])
  class n11 comp
  n9 --> n11
  n7 -->|"Not a profile picture"| n9
  n6 -->|"Icon or image"| n7
  n12{{"Is it a separator line between sections?"}}
  n13(["Divider"])
  class n13 comp
  n12 --> n13
  n14(["Tag"])
  class n14 comp
  n12 --> n14
  n6 -->|"Text or separator"| n12
  n0 -->|"Visual element or utility"| n6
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
  n9{{"Can the user select multiple items?"}}
  n10{{"Are choices shown as dismissible chips / pills?"}}
  n11(["Chip"])
  class n11 comp
  n10 --> n11
  n12{{"Are options shown as large selectable cards?"}}
  n13(["Checkbox.Card"])
  class n13 comp
  n12 --> n13
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n10 -->|"Checkbox"| n12
  n9 -->|"Multiple items selectable"| n10
  n15{{"Are options always visible (not in a dropdown)?"}}
  n16{{"Are options shown as large selectable cards?"}}
  n17(["RadioButton.Card"])
  class n17 comp
  n16 --> n17
  n18(["RadioButton"])
  class n18 comp
  n16 --> n18
  n15 -->|"RadioButton"| n16
  n19{{"Is it searchable / filterable?"}}
  n20(["ComboBox"])
  class n20 comp
  n19 --> n20
  n21(["Dropdown"])
  class n21 comp
  n19 --> n21
  n15 -->|"In a dropdown"| n19
  n9 -->|"Single item only"| n15
  n8 -->|"A selection control"| n9
  n22{{"Is it a continuous range (slider)?"}}
  n23(["Slider"])
  class n23 comp
  n22 --> n23
  n24{{"Does it increment / decrement a value step by step?"}}
  n25(["Stepper"])
  class n25 comp
  n24 --> n25
  n26{{"Is it for uploading files?"}}
  n27(["FileUpload"])
  class n27 comp
  n26 --> n27
  n28(["Rating"])
  class n28 comp
  n26 --> n28
  n24 -->|"Not a stepper"| n26
  n22 -->|"Not a slider"| n24
  n8 -->|"Numeric or file control"| n22
  n6 -->|"Not a toggle"| n8
  n2 -->|"Not a text field"| n6
  n1 -->|"Collects / modifies data"| n2
  n29{{"Does it trigger an action (a button)?"}}
  n30{{"Does it show only an icon (no text label)?"}}
  n31{{"Does it toggle between on and off states?"}}
  n32(["IconToggleButton"])
  class n32 comp
  n31 --> n32
  n33(["IconButton"])
  class n33 comp
  n31 --> n33
  n30 -->|"Icon only"| n31
  n34{{"Is it a floating main action of the screen?"}}
  n35(["FloatingActionButton"])
  class n35 comp
  n34 --> n35
  n36(["Button"])
  class n36 comp
  n34 --> n36
  n30 -->|"Has a text label"| n34
  n29 -->|"A button"| n30
  n37{{"Does it navigate to a different page or in-page section?"}}
  n38{{"Is it for in-page navigation?"}}
  n39{{"Does it switch between content panels (tabs)?"}}
  n40{{"Is it primary navigation between distinct sections/pages?"}}
  n41(["Tab"])
  class n41 comp
  n40 --> n41
  n42(["SegmentedControl"])
  class n42 comp
  n40 --> n42
  n39 -->|"Tabs or segmented control"| n40
  n43{{"Does it track steps in a multi-step flow?"}}
  n44(["ProgressTracker"])
  class n44 comp
  n43 --> n44
  n45(["DotsIndicator"])
  class n45 comp
  n43 --> n45
  n39 -->|"Not tabs"| n43
  n38 -->|"In-page"| n39
  n46{{"Is it a side menu that slides in from the screen edge?"}}
  n47(["ModalNavigationDrawer"])
  class n47 comp
  n46 --> n47
  n48{{"Is it the main app navigation shown as a bottom bar?"}}
  n49(["NavigationBar"])
  class n49 comp
  n48 --> n49
  n50{{"Is it an inline text hyperlink?"}}
  n51(["TextLink"])
  class n51 comp
  n50 --> n51
  n52(["Button"])
  class n52 comp
  n50 --> n52
  n48 -->|"Not a bottom bar"| n50
  n46 -->|"Not a side menu"| n48
  n38 -->|"Cross-page"| n46
  n37 -->|"Navigation"| n38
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
  n37 -->|"Overlay / popup"| n53
  n29 -->|"Navigation or overlay"| n37
  n1 -->|"Action or navigation"| n29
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
  n75{{"Is it a read-only star rating?"}}
  n76(["RatingDisplay"])
  class n76 comp
  n75 --> n76
  n77(["SegmentedGauge"])
  class n77 comp
  n75 --> n77
  n73 -->|"Linear or segmented"| n75
  n67 -->|"Fixed-value gauge"| n73
  n65 -->|"Progress or gauge"| n67
  n63 -->|"Not a notification"| n65
  n62 -->|"Status or feedback"| n63
  n78{{"Is it structural content (layout or display)?"}}
  n79{{"Is it a bar at the top or bottom edge of a screen?"}}
  n80{{"Is it at the bottom of the screen?"}}
  n81(["BottomAppBar"])
  class n81 comp
  n80 --> n81
  n82(["TopAppBar"])
  class n82 comp
  n80 --> n82
  n79 -->|"Screen bar"| n80
  n83(["Card"])
  class n83 comp
  n79 --> n83
  n78 -->|"Content structure"| n79
  n84{{"Is it an icon or a user image?"}}
  n85{{"Is it a user profile picture?"}}
  n86(["Avatar"])
  class n86 comp
  n85 --> n86
  n87{{"Is it a picture or an illustration?"}}
  n88(["Image"])
  class n88 comp
  n87 --> n88
  n89(["Icon"])
  class n89 comp
  n87 --> n89
  n85 -->|"Not a profile picture"| n87
  n84 -->|"Icon or image"| n85
  n90{{"Is it a separator line between sections?"}}
  n91(["Divider"])
  class n91 comp
  n90 --> n91
  n92(["Tag"])
  class n92 comp
  n90 --> n92
  n84 -->|"Text or separator"| n90
  n78 -->|"Visual element or utility"| n84
  n62 -->|"Structure, layout, or utility"| n78
  n0 -->|"Display, structure, or utility component"| n62
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>
