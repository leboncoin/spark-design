# Decision tree (Web)

Answer the questions to find the component to use.

Source: Spark Storybook, *Components list > Decision tree*.

Each link opens the DSDS entry of the component, a YAML file in French. A name in bold has no DSDS entry yet.

## Overview

Start here, then go to the family section.

![Decision tree (Web) – overview](assets/decision-tree-web-overview.png)

- [Data entry](#data-entry)
- [Actions & navigation](#actions--navigation)
- [Status & feedback](#status--feedback)
- [Structure & utility](#structure--utility)

## Data entry

*Does it primarily serve as a control for user input, actions, or navigation?* → A control (input, action, or navigation)  
*Does it collect or modify data?* → Collects / modifies data

![Decision tree (Web) – Data entry](assets/decision-tree-web-data-entry.png)

**Is it a text input field?**

- A text input field
  - *Can it hold multiple lines?*
    - → [Textarea](../../../dsds/components/textarea.dsds.yaml)
    - Single-line only
      - *Is it for a one-time password / code?*
        - → [InputOTP](../../../dsds/components/input-otp.dsds.yaml)
        - → [Input](../../../dsds/components/input.dsds.yaml)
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
                - Not chips
                  - *Are choices shown as a group of toggle buttons?*
                    - → **ToggleGroup**
                    - Not toggle buttons → [Checkbox](../../../dsds/components/checkbox.dsds.yaml)
            - Single item only
              - *Are options always visible (not in a dropdown)?*
                - → [RadioGroup](../../../dsds/components/radio-group.dsds.yaml)
                - In a dropdown
                  - *Is it searchable / filterable?*
                    - → [Combobox](../../../dsds/components/combobox.dsds.yaml)
                    - → [Select](../../../dsds/components/select.dsds.yaml)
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

![Decision tree (Web) – Actions & navigation](assets/decision-tree-web-action-or-nav.png)

**Does it trigger an action (a button)?**

- A button
  - *Does it show only an icon (no text label)?*
    - → [IconButton](../../../dsds/components/icon-button.dsds.yaml)
    - → [Button](../../../dsds/components/button.dsds.yaml)
- Navigation or overlay
  - *Does it navigate to a different page or in-page section?*
    - Navigation
      - *Is it for in-page navigation?*
        - In-page
          - *Does it switch between content panels (tabs)?*
            - Tabs or segmented control
              - *Is it primary navigation between distinct sections/pages?*
                - → [Tabs](../../../dsds/components/tabs.dsds.yaml)
                - → [SegmentedControl](../../../dsds/components/segmented-control.dsds.yaml)
            - Not tabs
              - *Does it track steps in a multi-step flow?*
                - → [ProgressTracker](../../../dsds/components/progress-tracker.dsds.yaml)
                - → [Pagination](../../../dsds/components/pagination.dsds.yaml)
        - Cross-page
          - *Is it an inline text hyperlink?*
            - → [TextLink](../../../dsds/components/text-link.dsds.yaml)
            - Not a text link
              - *Is it a breadcrumb trail?*
                - → [Breadcrumb](../../../dsds/components/breadcrumb.dsds.yaml)
                - → **LinkBox**
    - Overlay / popup
      - *Does it cover the full screen (modal)?*
        - Full-screen modal
          - *Is it specifically for destructive / confirmation actions?*
            - → [AlertDialog](../../../dsds/components/alert-dialog.dsds.yaml)
            - General-purpose modal
              - *Does it slide in from the side?*
                - → [Drawer](../../../dsds/components/drawer.dsds.yaml)
                - → [Dialog](../../../dsds/components/dialog.dsds.yaml)
        - Floating / anchored
          - *Does it open a contextual action menu?*
            - Contextual menu
              - *Does it list actions to trigger (not a value to select)?*
                - → [Menu](../../../dsds/components/menu.dsds.yaml)
                - Not an action menu → [Dropdown](../../../dsds/components/dropdown.dsds.yaml)
            - → [Popover](../../../dsds/components/popover.dsds.yaml)

## Status & feedback

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Status or feedback

![Decision tree (Web) – Status & feedback](assets/decision-tree-web-feedback.png)

**Is it a temporary notification?**

- → [Toast](../../../dsds/components/toast.dsds.yaml)
- Not a notification
  - *Is it a small label attached to another element?*
    - → [Badge](../../../dsds/components/badge.dsds.yaml)
    - Progress or gauge
      - *Is it showing a loading / indeterminate state?*
        - Loading state
          - *Is it a content placeholder skeleton?*
            - → [Skeleton](../../../dsds/components/skeleton.dsds.yaml)
            - Not a skeleton
              - *Is it a spinning / animated indicator?*
                - → [Spinner](../../../dsds/components/spinner.dsds.yaml)
                - → [Progress](../../../dsds/components/progress.dsds.yaml)
        - Fixed-value gauge
          - *Is it circular?*
            - → [CircularMeter](../../../dsds/components/circular-meter.dsds.yaml)
            - Linear or segmented
              - *Is it divided into discrete segments?*
                - → [SegmentedGauge](../../../dsds/components/segmented-gauge.dsds.yaml)
                - Linear
                  - *Is it a read-only star rating?*
                    - → [RatingDisplay](../../../dsds/components/rating-display.dsds.yaml)
                    - Not a star rating → [Meter](../../../dsds/components/meter.dsds.yaml)

## Structure & utility

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Structure, layout, or utility

![Decision tree (Web) – Structure & utility](assets/decision-tree-web-structure-utility.png)

**Is it structural content (layout or display)?**

- Content structure
  - *Does it show or hide content on demand?*
    - Shows / hides content
      - *Does it have multiple independent collapsible sections?*
        - → [Accordion](../../../dsds/components/accordion.dsds.yaml)
        - → **Collapsible**
    - Always visible content
      - *Is it a scrollable list or gallery?*
        - Scrollable
          - *Is it a horizontal media gallery (slides)?*
            - → [Carousel](../../../dsds/components/carousel.dsds.yaml)
            - → [ScrollingList](../../../dsds/components/scrolling-list.dsds.yaml)
        - Static container
          - *Is it a data grid (rows and columns)?*
            - → [Table](../../../dsds/components/table.dsds.yaml)
            - Not a data grid
              - *Is it a content card?*
                - → [Card](../../../dsds/components/card.dsds.yaml)
                - Form or label structure
                  - *Does it wrap an input with validation and helper text?*
                    - → [FormField](../../../dsds/components/form-field.dsds.yaml)
                    - → [Label](../../../dsds/components/label.dsds.yaml)
- Visual element or utility
  - *Is it a visual / decorative element?*
    - Visual / decorative
      - *Is it an icon or a user image?*
        - Icon or image
          - *Is it a user profile picture?*
            - → [Avatar](../../../dsds/components/avatar.dsds.yaml)
            - → [Icon](../../../dsds/components/icon.dsds.yaml)
        - Text or separator
          - *Is it a keyboard shortcut display?*
            - → **Kbd**
            - Divider or tag
              - *Is it a separator line between sections?*
                - → [Divider](../../../dsds/components/divider.dsds.yaml)
                - → [Tag](../../../dsds/components/tag.dsds.yaml)
    - Low-level utility
      - *Does it render content outside the current DOM hierarchy?*
        - → **Portal**
        - Not a portal
          - *Is it for hiding text visually while keeping it accessible?*
            - → **VisuallyHidden**
            - → **Slot**

## Full tree

All families in one diagram.

![Decision tree (Web) – full tree](assets/decision-tree-web.png)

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
  n2(["Textarea"])
  class n2 comp
  n1 --> n2
  n3{{"Is it for a one-time password / code?"}}
  n4(["InputOTP"])
  class n4 comp
  n3 --> n4
  n5(["Input"])
  class n5 comp
  n3 --> n5
  n1 -->|"Single-line only"| n3
  n0 -->|"A text input field"| n1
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
  n12{{"Are choices shown as a group of toggle buttons?"}}
  n13(["ToggleGroup"])
  class n13 comp
  n12 --> n13
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n10 -->|"Not chips"| n12
  n9 -->|"Multiple items selectable"| n10
  n15{{"Are options always visible (not in a dropdown)?"}}
  n16(["RadioGroup"])
  class n16 comp
  n15 --> n16
  n17{{"Is it searchable / filterable?"}}
  n18(["Combobox"])
  class n18 comp
  n17 --> n18
  n19(["Select"])
  class n19 comp
  n17 --> n19
  n15 -->|"In a dropdown"| n17
  n9 -->|"Single item only"| n15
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
  n0 -->|"Not a text field"| n6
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
  n2(["IconButton"])
  class n2 comp
  n1 --> n2
  n3(["Button"])
  class n3 comp
  n1 --> n3
  n0 -->|"A button"| n1
  n4{{"Does it navigate to a different page or in-page section?"}}
  n5{{"Is it for in-page navigation?"}}
  n6{{"Does it switch between content panels (tabs)?"}}
  n7{{"Is it primary navigation between distinct sections/pages?"}}
  n8(["Tabs"])
  class n8 comp
  n7 --> n8
  n9(["SegmentedControl"])
  class n9 comp
  n7 --> n9
  n6 -->|"Tabs or segmented control"| n7
  n10{{"Does it track steps in a multi-step flow?"}}
  n11(["ProgressTracker"])
  class n11 comp
  n10 --> n11
  n12(["Pagination"])
  class n12 comp
  n10 --> n12
  n6 -->|"Not tabs"| n10
  n5 -->|"In-page"| n6
  n13{{"Is it an inline text hyperlink?"}}
  n14(["TextLink"])
  class n14 comp
  n13 --> n14
  n15{{"Is it a breadcrumb trail?"}}
  n16(["Breadcrumb"])
  class n16 comp
  n15 --> n16
  n17(["LinkBox"])
  class n17 comp
  n15 --> n17
  n13 -->|"Not a text link"| n15
  n5 -->|"Cross-page"| n13
  n4 -->|"Navigation"| n5
  n18{{"Does it cover the full screen (modal)?"}}
  n19{{"Is it specifically for destructive / confirmation actions?"}}
  n20(["AlertDialog"])
  class n20 comp
  n19 --> n20
  n21{{"Does it slide in from the side?"}}
  n22(["Drawer"])
  class n22 comp
  n21 --> n22
  n23(["Dialog"])
  class n23 comp
  n21 --> n23
  n19 -->|"General-purpose modal"| n21
  n18 -->|"Full-screen modal"| n19
  n24{{"Does it open a contextual action menu?"}}
  n25{{"Does it list actions to trigger (not a value to select)?"}}
  n26(["Menu"])
  class n26 comp
  n25 --> n26
  n27(["Dropdown"])
  class n27 comp
  n25 --> n27
  n24 -->|"Contextual menu"| n25
  n28(["Popover"])
  class n28 comp
  n24 --> n28
  n18 -->|"Floating / anchored"| n24
  n4 -->|"Overlay / popup"| n18
  n0 -->|"Navigation or overlay"| n4
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>

<details>
<summary>Status & feedback</summary>

```mermaid
flowchart LR
  n0{{"Is it a temporary notification?"}}
  n1(["Toast"])
  class n1 comp
  n0 --> n1
  n2{{"Is it a small label attached to another element?"}}
  n3(["Badge"])
  class n3 comp
  n2 --> n3
  n4{{"Is it showing a loading / indeterminate state?"}}
  n5{{"Is it a content placeholder skeleton?"}}
  n6(["Skeleton"])
  class n6 comp
  n5 --> n6
  n7{{"Is it a spinning / animated indicator?"}}
  n8(["Spinner"])
  class n8 comp
  n7 --> n8
  n9(["Progress"])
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
  n14{{"Is it a read-only star rating?"}}
  n15(["RatingDisplay"])
  class n15 comp
  n14 --> n15
  n16(["Meter"])
  class n16 comp
  n14 --> n16
  n12 -->|"Linear"| n14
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
  n1{{"Does it show or hide content on demand?"}}
  n2{{"Does it have multiple independent collapsible sections?"}}
  n3(["Accordion"])
  class n3 comp
  n2 --> n3
  n4(["Collapsible"])
  class n4 comp
  n2 --> n4
  n1 -->|"Shows / hides content"| n2
  n5{{"Is it a scrollable list or gallery?"}}
  n6{{"Is it a horizontal media gallery (slides)?"}}
  n7(["Carousel"])
  class n7 comp
  n6 --> n7
  n8(["ScrollingList"])
  class n8 comp
  n6 --> n8
  n5 -->|"Scrollable"| n6
  n9{{"Is it a data grid (rows and columns)?"}}
  n10(["Table"])
  class n10 comp
  n9 --> n10
  n11{{"Is it a content card?"}}
  n12(["Card"])
  class n12 comp
  n11 --> n12
  n13{{"Does it wrap an input with validation and helper text?"}}
  n14(["FormField"])
  class n14 comp
  n13 --> n14
  n15(["Label"])
  class n15 comp
  n13 --> n15
  n11 -->|"Form or label structure"| n13
  n9 -->|"Not a data grid"| n11
  n5 -->|"Static container"| n9
  n1 -->|"Always visible content"| n5
  n0 -->|"Content structure"| n1
  n16{{"Is it a visual / decorative element?"}}
  n17{{"Is it an icon or a user image?"}}
  n18{{"Is it a user profile picture?"}}
  n19(["Avatar"])
  class n19 comp
  n18 --> n19
  n20(["Icon"])
  class n20 comp
  n18 --> n20
  n17 -->|"Icon or image"| n18
  n21{{"Is it a keyboard shortcut display?"}}
  n22(["Kbd"])
  class n22 comp
  n21 --> n22
  n23{{"Is it a separator line between sections?"}}
  n24(["Divider"])
  class n24 comp
  n23 --> n24
  n25(["Tag"])
  class n25 comp
  n23 --> n25
  n21 -->|"Divider or tag"| n23
  n17 -->|"Text or separator"| n21
  n16 -->|"Visual / decorative"| n17
  n26{{"Does it render content outside the current DOM hierarchy?"}}
  n27(["Portal"])
  class n27 comp
  n26 --> n27
  n28{{"Is it for hiding text visually while keeping it accessible?"}}
  n29(["VisuallyHidden"])
  class n29 comp
  n28 --> n29
  n30(["Slot"])
  class n30 comp
  n28 --> n30
  n26 -->|"Not a portal"| n28
  n16 -->|"Low-level utility"| n26
  n0 -->|"Visual element or utility"| n16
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
  n4(["Textarea"])
  class n4 comp
  n3 --> n4
  n5{{"Is it for a one-time password / code?"}}
  n6(["InputOTP"])
  class n6 comp
  n5 --> n6
  n7(["Input"])
  class n7 comp
  n5 --> n7
  n3 -->|"Single-line only"| n5
  n2 -->|"A text input field"| n3
  n8{{"Is it a binary on/off toggle?"}}
  n9(["Switch"])
  class n9 comp
  n8 --> n9
  n10{{"Is it a selection control (choose from options)?"}}
  n11{{"Can the user select multiple items?"}}
  n12{{"Are choices shown as dismissible chips / pills?"}}
  n13(["Chip"])
  class n13 comp
  n12 --> n13
  n14{{"Are choices shown as a group of toggle buttons?"}}
  n15(["ToggleGroup"])
  class n15 comp
  n14 --> n15
  n16(["Checkbox"])
  class n16 comp
  n14 --> n16
  n12 -->|"Not chips"| n14
  n11 -->|"Multiple items selectable"| n12
  n17{{"Are options always visible (not in a dropdown)?"}}
  n18(["RadioGroup"])
  class n18 comp
  n17 --> n18
  n19{{"Is it searchable / filterable?"}}
  n20(["Combobox"])
  class n20 comp
  n19 --> n20
  n21(["Select"])
  class n21 comp
  n19 --> n21
  n17 -->|"In a dropdown"| n19
  n11 -->|"Single item only"| n17
  n10 -->|"A selection control"| n11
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
  n10 -->|"Numeric or file control"| n22
  n8 -->|"Not a toggle"| n10
  n2 -->|"Not a text field"| n8
  n1 -->|"Collects / modifies data"| n2
  n29{{"Does it trigger an action (a button)?"}}
  n30{{"Does it show only an icon (no text label)?"}}
  n31(["IconButton"])
  class n31 comp
  n30 --> n31
  n32(["Button"])
  class n32 comp
  n30 --> n32
  n29 -->|"A button"| n30
  n33{{"Does it navigate to a different page or in-page section?"}}
  n34{{"Is it for in-page navigation?"}}
  n35{{"Does it switch between content panels (tabs)?"}}
  n36{{"Is it primary navigation between distinct sections/pages?"}}
  n37(["Tabs"])
  class n37 comp
  n36 --> n37
  n38(["SegmentedControl"])
  class n38 comp
  n36 --> n38
  n35 -->|"Tabs or segmented control"| n36
  n39{{"Does it track steps in a multi-step flow?"}}
  n40(["ProgressTracker"])
  class n40 comp
  n39 --> n40
  n41(["Pagination"])
  class n41 comp
  n39 --> n41
  n35 -->|"Not tabs"| n39
  n34 -->|"In-page"| n35
  n42{{"Is it an inline text hyperlink?"}}
  n43(["TextLink"])
  class n43 comp
  n42 --> n43
  n44{{"Is it a breadcrumb trail?"}}
  n45(["Breadcrumb"])
  class n45 comp
  n44 --> n45
  n46(["LinkBox"])
  class n46 comp
  n44 --> n46
  n42 -->|"Not a text link"| n44
  n34 -->|"Cross-page"| n42
  n33 -->|"Navigation"| n34
  n47{{"Does it cover the full screen (modal)?"}}
  n48{{"Is it specifically for destructive / confirmation actions?"}}
  n49(["AlertDialog"])
  class n49 comp
  n48 --> n49
  n50{{"Does it slide in from the side?"}}
  n51(["Drawer"])
  class n51 comp
  n50 --> n51
  n52(["Dialog"])
  class n52 comp
  n50 --> n52
  n48 -->|"General-purpose modal"| n50
  n47 -->|"Full-screen modal"| n48
  n53{{"Does it open a contextual action menu?"}}
  n54{{"Does it list actions to trigger (not a value to select)?"}}
  n55(["Menu"])
  class n55 comp
  n54 --> n55
  n56(["Dropdown"])
  class n56 comp
  n54 --> n56
  n53 -->|"Contextual menu"| n54
  n57(["Popover"])
  class n57 comp
  n53 --> n57
  n47 -->|"Floating / anchored"| n53
  n33 -->|"Overlay / popup"| n47
  n29 -->|"Navigation or overlay"| n33
  n1 -->|"Action or navigation"| n29
  n0 -->|"A control (input, action, or navigation)"| n1
  n58{{"Does it communicate status or progress?"}}
  n59{{"Is it a temporary notification?"}}
  n60(["Toast"])
  class n60 comp
  n59 --> n60
  n61{{"Is it a small label attached to another element?"}}
  n62(["Badge"])
  class n62 comp
  n61 --> n62
  n63{{"Is it showing a loading / indeterminate state?"}}
  n64{{"Is it a content placeholder skeleton?"}}
  n65(["Skeleton"])
  class n65 comp
  n64 --> n65
  n66{{"Is it a spinning / animated indicator?"}}
  n67(["Spinner"])
  class n67 comp
  n66 --> n67
  n68(["Progress"])
  class n68 comp
  n66 --> n68
  n64 -->|"Not a skeleton"| n66
  n63 -->|"Loading state"| n64
  n69{{"Is it circular?"}}
  n70(["CircularMeter"])
  class n70 comp
  n69 --> n70
  n71{{"Is it divided into discrete segments?"}}
  n72(["SegmentedGauge"])
  class n72 comp
  n71 --> n72
  n73{{"Is it a read-only star rating?"}}
  n74(["RatingDisplay"])
  class n74 comp
  n73 --> n74
  n75(["Meter"])
  class n75 comp
  n73 --> n75
  n71 -->|"Linear"| n73
  n69 -->|"Linear or segmented"| n71
  n63 -->|"Fixed-value gauge"| n69
  n61 -->|"Progress or gauge"| n63
  n59 -->|"Not a notification"| n61
  n58 -->|"Status or feedback"| n59
  n76{{"Is it structural content (layout or display)?"}}
  n77{{"Does it show or hide content on demand?"}}
  n78{{"Does it have multiple independent collapsible sections?"}}
  n79(["Accordion"])
  class n79 comp
  n78 --> n79
  n80(["Collapsible"])
  class n80 comp
  n78 --> n80
  n77 -->|"Shows / hides content"| n78
  n81{{"Is it a scrollable list or gallery?"}}
  n82{{"Is it a horizontal media gallery (slides)?"}}
  n83(["Carousel"])
  class n83 comp
  n82 --> n83
  n84(["ScrollingList"])
  class n84 comp
  n82 --> n84
  n81 -->|"Scrollable"| n82
  n85{{"Is it a data grid (rows and columns)?"}}
  n86(["Table"])
  class n86 comp
  n85 --> n86
  n87{{"Is it a content card?"}}
  n88(["Card"])
  class n88 comp
  n87 --> n88
  n89{{"Does it wrap an input with validation and helper text?"}}
  n90(["FormField"])
  class n90 comp
  n89 --> n90
  n91(["Label"])
  class n91 comp
  n89 --> n91
  n87 -->|"Form or label structure"| n89
  n85 -->|"Not a data grid"| n87
  n81 -->|"Static container"| n85
  n77 -->|"Always visible content"| n81
  n76 -->|"Content structure"| n77
  n92{{"Is it a visual / decorative element?"}}
  n93{{"Is it an icon or a user image?"}}
  n94{{"Is it a user profile picture?"}}
  n95(["Avatar"])
  class n95 comp
  n94 --> n95
  n96(["Icon"])
  class n96 comp
  n94 --> n96
  n93 -->|"Icon or image"| n94
  n97{{"Is it a keyboard shortcut display?"}}
  n98(["Kbd"])
  class n98 comp
  n97 --> n98
  n99{{"Is it a separator line between sections?"}}
  n100(["Divider"])
  class n100 comp
  n99 --> n100
  n101(["Tag"])
  class n101 comp
  n99 --> n101
  n97 -->|"Divider or tag"| n99
  n93 -->|"Text or separator"| n97
  n92 -->|"Visual / decorative"| n93
  n102{{"Does it render content outside the current DOM hierarchy?"}}
  n103(["Portal"])
  class n103 comp
  n102 --> n103
  n104{{"Is it for hiding text visually while keeping it accessible?"}}
  n105(["VisuallyHidden"])
  class n105 comp
  n104 --> n105
  n106(["Slot"])
  class n106 comp
  n104 --> n106
  n102 -->|"Not a portal"| n104
  n92 -->|"Low-level utility"| n102
  n76 -->|"Visual element or utility"| n92
  n58 -->|"Structure, layout, or utility"| n76
  n0 -->|"Display, structure, or utility component"| n58
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>
