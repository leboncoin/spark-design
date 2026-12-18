# Decision tree (iOS)

Answer the questions to find the component to use.

Adapted from the web decision tree (Spark Storybook). Components not available on iOS are removed and components use their iOS name (without the `Spark` prefix). Menu has no iOS name: on iOS, a `SparkButton` opens the menu.

Each link opens the DSDS entry of the component, a YAML file in French. A name in bold has no DSDS entry yet.

## Overview

Start here, then go to the family section.

![Decision tree (iOS) – overview](assets/decision-tree-ios-overview.png)

- [Data entry](#data-entry)
- [Actions & navigation](#actions--navigation)
- [Status & feedback](#status--feedback)
- [Structure & utility](#structure--utility)

## Data entry

*Does it primarily serve as a control for user input, actions, or navigation?* → A control (input, action, or navigation)  
*Does it collect or modify data?* → Collects / modifies data

![Decision tree (iOS) – Data entry](assets/decision-tree-ios-data-entry.png)

**Is it a text input field?**

- A text input field
  - *Can it hold multiple lines?*
    - → [TextEditor](../../../dsds/components/textarea.dsds.yaml)
    - Single-line only
      - *Is it for a one-time password / code?*
        - → [InputOTP](../../../dsds/components/input-otp.dsds.yaml)
        - → [TextField](../../../dsds/components/input.dsds.yaml)
- Not a text field
  - *Is it a binary on/off toggle?*
    - → [Toggle](../../../dsds/components/switch.dsds.yaml)
    - Not a toggle
      - *Is it a selection control (choose from options)?*
        - A selection control
          - *Can the user select multiple items?*
            - Multiple items selectable
              - *Are choices shown as dismissible chips / pills?*
                - → [Chip](../../../dsds/components/chip.dsds.yaml)
                - Checkbox
                  - *Are options shown as large selectable cards?*
                    - → [CheckboxCard](../../../dsds/components/checkbox.dsds.yaml)
                    - Not cards → [Checkbox](../../../dsds/components/checkbox.dsds.yaml)
            - Single item only
              - *Are options always visible (not in a dropdown)?*
                - RadioButton
                  - *Are options shown as large selectable cards?*
                    - → [RadioCard](../../../dsds/components/radio-group.dsds.yaml)
                    - Not cards → [RadioButton](../../../dsds/components/radio-group.dsds.yaml)
                - In a dropdown → [BottomSheet](../../../dsds/components/bottom-sheet.dsds.yaml)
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

![Decision tree (iOS) – Actions & navigation](assets/decision-tree-ios-action-or-nav.png)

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
                - → [Tab](../../../dsds/components/tabs.dsds.yaml)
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
        - Full-screen modal → [BottomSheet](../../../dsds/components/bottom-sheet.dsds.yaml)
        - Floating / anchored
          - *Does it open a contextual action menu?*
            - Contextual menu
              - *Does it list actions to trigger (not a value to select)?*
                - SparkButton with a menu → [Menu](../../../dsds/components/menu.dsds.yaml)
                - Not an action menu → [BottomSheet](../../../dsds/components/bottom-sheet.dsds.yaml)
            - → [Popover](../../../dsds/components/popover.dsds.yaml)

## Status & feedback

*Does it primarily serve as a control for user input, actions, or navigation?* → Display, structure, or utility component  
*Does it communicate status or progress?* → Status or feedback

![Decision tree (iOS) – Status & feedback](assets/decision-tree-ios-feedback.png)

**Is it a temporary notification?**

- → [Snackbar](../../../dsds/components/toast.dsds.yaml)
- Not a notification
  - *Is it a small label attached to another element?*
    - → [Badge](../../../dsds/components/badge.dsds.yaml)
    - Progress or gauge
      - *Is it showing a loading / indeterminate state?*
        - Loading state
          - *Is it a spinning / animated indicator?*
            - → [Spinner](../../../dsds/components/spinner.dsds.yaml)
            - → [ProgressBar](../../../dsds/components/progress.dsds.yaml)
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

![Decision tree (iOS) – Structure & utility](assets/decision-tree-ios-structure-utility.png)

**Is it structural content (layout or display)?**

- Content structure
  - *Is it a content card?*
    - → [Card](../../../dsds/components/card.dsds.yaml)
    - Form or label structure → [FormField](../../../dsds/components/form-field.dsds.yaml)
- Visual element or utility
  - *Is it an icon or a user image?*
    - Icon or image
      - *Is it a user profile picture?*
        - → [Avatar](../../../dsds/components/avatar.dsds.yaml)
        - → [Icon](../../../dsds/components/icon.dsds.yaml)
    - Text or separator
      - *Is it a separator line between sections?*
        - → [Divider](../../../dsds/components/divider.dsds.yaml)
        - → [Tag](../../../dsds/components/tag.dsds.yaml)

## Not on this platform

The platform adapter removes these web components from this tree.

- [Accordion](../../../dsds/components/accordion.dsds.yaml)
- [AlertDialog](../../../dsds/components/alert-dialog.dsds.yaml)
- [Breadcrumb](../../../dsds/components/breadcrumb.dsds.yaml)
- [Carousel](../../../dsds/components/carousel.dsds.yaml)
- **Collapsible**
- [Dialog](../../../dsds/components/dialog.dsds.yaml)
- **Kbd**
- [Label](../../../dsds/components/label.dsds.yaml)
- [Meter](../../../dsds/components/meter.dsds.yaml)
- **Portal**
- [ScrollingList](../../../dsds/components/scrolling-list.dsds.yaml)
- [Skeleton](../../../dsds/components/skeleton.dsds.yaml)
- **Slot**
- [Table](../../../dsds/components/table.dsds.yaml)
- **VisuallyHidden**

## Full tree

All families in one diagram.

![Decision tree (iOS) – full tree](assets/decision-tree-ios.png)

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
  n2(["TextEditor"])
  class n2 comp
  n1 --> n2
  n3{{"Is it for a one-time password / code?"}}
  n4(["InputOTP"])
  class n4 comp
  n3 --> n4
  n5(["TextField"])
  class n5 comp
  n3 --> n5
  n1 -->|"Single-line only"| n3
  n0 -->|"A text input field"| n1
  n6{{"Is it a binary on/off toggle?"}}
  n7(["Toggle"])
  class n7 comp
  n6 --> n7
  n8{{"Is it a selection control (choose from options)?"}}
  n9{{"Can the user select multiple items?"}}
  n10{{"Are choices shown as dismissible chips / pills?"}}
  n11(["Chip"])
  class n11 comp
  n10 --> n11
  n12{{"Are options shown as large selectable cards?"}}
  n13(["CheckboxCard"])
  class n13 comp
  n12 --> n13
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n10 -->|"Checkbox"| n12
  n9 -->|"Multiple items selectable"| n10
  n15{{"Are options always visible (not in a dropdown)?"}}
  n16{{"Are options shown as large selectable cards?"}}
  n17(["RadioCard"])
  class n17 comp
  n16 --> n17
  n18(["RadioButton"])
  class n18 comp
  n16 --> n18
  n15 -->|"RadioButton"| n16
  n19(["BottomSheet"])
  class n19 comp
  n15 --> n19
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
  n8(["Tab"])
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
  n12(["DotsIndicator"])
  class n12 comp
  n10 --> n12
  n6 -->|"Not tabs"| n10
  n5 -->|"In-page"| n6
  n13{{"Is it an inline text hyperlink?"}}
  n14(["TextLink"])
  class n14 comp
  n13 --> n14
  n15(["Button"])
  class n15 comp
  n13 --> n15
  n5 -->|"Cross-page"| n13
  n4 -->|"Navigation"| n5
  n16{{"Does it cover the full screen (modal)?"}}
  n17(["BottomSheet"])
  class n17 comp
  n16 --> n17
  n18{{"Does it open a contextual action menu?"}}
  n19{{"Does it list actions to trigger (not a value to select)?"}}
  n20(["Menu"])
  class n20 comp
  n19 --> n20
  n21(["BottomSheet"])
  class n21 comp
  n19 --> n21
  n18 -->|"Contextual menu"| n19
  n22(["Popover"])
  class n22 comp
  n18 --> n22
  n16 -->|"Floating / anchored"| n18
  n4 -->|"Overlay / popup"| n16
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
  n1(["Snackbar"])
  class n1 comp
  n0 --> n1
  n2{{"Is it a small label attached to another element?"}}
  n3(["Badge"])
  class n3 comp
  n2 --> n3
  n4{{"Is it showing a loading / indeterminate state?"}}
  n5{{"Is it a spinning / animated indicator?"}}
  n6(["Spinner"])
  class n6 comp
  n5 --> n6
  n7(["ProgressBar"])
  class n7 comp
  n5 --> n7
  n4 -->|"Loading state"| n5
  n8{{"Is it circular?"}}
  n9(["CircularMeter"])
  class n9 comp
  n8 --> n9
  n10{{"Is it a read-only star rating?"}}
  n11(["RatingDisplay"])
  class n11 comp
  n10 --> n11
  n12(["SegmentedGauge"])
  class n12 comp
  n10 --> n12
  n8 -->|"Linear or segmented"| n10
  n4 -->|"Fixed-value gauge"| n8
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
  n1{{"Is it a content card?"}}
  n2(["Card"])
  class n2 comp
  n1 --> n2
  n3(["FormField"])
  class n3 comp
  n1 --> n3
  n0 -->|"Content structure"| n1
  n4{{"Is it an icon or a user image?"}}
  n5{{"Is it a user profile picture?"}}
  n6(["Avatar"])
  class n6 comp
  n5 --> n6
  n7(["Icon"])
  class n7 comp
  n5 --> n7
  n4 -->|"Icon or image"| n5
  n8{{"Is it a separator line between sections?"}}
  n9(["Divider"])
  class n9 comp
  n8 --> n9
  n10(["Tag"])
  class n10 comp
  n8 --> n10
  n4 -->|"Text or separator"| n8
  n0 -->|"Visual element or utility"| n4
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
  n4(["TextEditor"])
  class n4 comp
  n3 --> n4
  n5{{"Is it for a one-time password / code?"}}
  n6(["InputOTP"])
  class n6 comp
  n5 --> n6
  n7(["TextField"])
  class n7 comp
  n5 --> n7
  n3 -->|"Single-line only"| n5
  n2 -->|"A text input field"| n3
  n8{{"Is it a binary on/off toggle?"}}
  n9(["Toggle"])
  class n9 comp
  n8 --> n9
  n10{{"Is it a selection control (choose from options)?"}}
  n11{{"Can the user select multiple items?"}}
  n12{{"Are choices shown as dismissible chips / pills?"}}
  n13(["Chip"])
  class n13 comp
  n12 --> n13
  n14{{"Are options shown as large selectable cards?"}}
  n15(["CheckboxCard"])
  class n15 comp
  n14 --> n15
  n16(["Checkbox"])
  class n16 comp
  n14 --> n16
  n12 -->|"Checkbox"| n14
  n11 -->|"Multiple items selectable"| n12
  n17{{"Are options always visible (not in a dropdown)?"}}
  n18{{"Are options shown as large selectable cards?"}}
  n19(["RadioCard"])
  class n19 comp
  n18 --> n19
  n20(["RadioButton"])
  class n20 comp
  n18 --> n20
  n17 -->|"RadioButton"| n18
  n21(["BottomSheet"])
  class n21 comp
  n17 --> n21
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
  n37(["Tab"])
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
  n41(["DotsIndicator"])
  class n41 comp
  n39 --> n41
  n35 -->|"Not tabs"| n39
  n34 -->|"In-page"| n35
  n42{{"Is it an inline text hyperlink?"}}
  n43(["TextLink"])
  class n43 comp
  n42 --> n43
  n44(["Button"])
  class n44 comp
  n42 --> n44
  n34 -->|"Cross-page"| n42
  n33 -->|"Navigation"| n34
  n45{{"Does it cover the full screen (modal)?"}}
  n46(["BottomSheet"])
  class n46 comp
  n45 --> n46
  n47{{"Does it open a contextual action menu?"}}
  n48{{"Does it list actions to trigger (not a value to select)?"}}
  n49(["Menu"])
  class n49 comp
  n48 --> n49
  n50(["BottomSheet"])
  class n50 comp
  n48 --> n50
  n47 -->|"Contextual menu"| n48
  n51(["Popover"])
  class n51 comp
  n47 --> n51
  n45 -->|"Floating / anchored"| n47
  n33 -->|"Overlay / popup"| n45
  n29 -->|"Navigation or overlay"| n33
  n1 -->|"Action or navigation"| n29
  n0 -->|"A control (input, action, or navigation)"| n1
  n52{{"Does it communicate status or progress?"}}
  n53{{"Is it a temporary notification?"}}
  n54(["Snackbar"])
  class n54 comp
  n53 --> n54
  n55{{"Is it a small label attached to another element?"}}
  n56(["Badge"])
  class n56 comp
  n55 --> n56
  n57{{"Is it showing a loading / indeterminate state?"}}
  n58{{"Is it a spinning / animated indicator?"}}
  n59(["Spinner"])
  class n59 comp
  n58 --> n59
  n60(["ProgressBar"])
  class n60 comp
  n58 --> n60
  n57 -->|"Loading state"| n58
  n61{{"Is it circular?"}}
  n62(["CircularMeter"])
  class n62 comp
  n61 --> n62
  n63{{"Is it a read-only star rating?"}}
  n64(["RatingDisplay"])
  class n64 comp
  n63 --> n64
  n65(["SegmentedGauge"])
  class n65 comp
  n63 --> n65
  n61 -->|"Linear or segmented"| n63
  n57 -->|"Fixed-value gauge"| n61
  n55 -->|"Progress or gauge"| n57
  n53 -->|"Not a notification"| n55
  n52 -->|"Status or feedback"| n53
  n66{{"Is it structural content (layout or display)?"}}
  n67{{"Is it a content card?"}}
  n68(["Card"])
  class n68 comp
  n67 --> n68
  n69(["FormField"])
  class n69 comp
  n67 --> n69
  n66 -->|"Content structure"| n67
  n70{{"Is it an icon or a user image?"}}
  n71{{"Is it a user profile picture?"}}
  n72(["Avatar"])
  class n72 comp
  n71 --> n72
  n73(["Icon"])
  class n73 comp
  n71 --> n73
  n70 -->|"Icon or image"| n71
  n74{{"Is it a separator line between sections?"}}
  n75(["Divider"])
  class n75 comp
  n74 --> n75
  n76(["Tag"])
  class n76 comp
  n74 --> n76
  n70 -->|"Text or separator"| n74
  n66 -->|"Visual element or utility"| n70
  n52 -->|"Structure, layout, or utility"| n66
  n0 -->|"Display, structure, or utility component"| n52
  classDef comp fill:#094171,color:#fff,stroke:#094171
  classDef family fill:#fff,color:#094171,stroke:#094171,stroke-width:2px
```

</details>
