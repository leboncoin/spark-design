# Decision tree (Web)

Answer the questions to find the component to use.

Source: Spark Storybook, *Components list > Decision tree*.

![Decision tree (Web)](assets/decision-tree-web.png)

## Tree

**Does it primarily serve as a control for user input, actions, or navigation?**

- A control (input, action, or navigation)
  - *Does it collect or modify data?*
    - Collects / modifies data
      - *Is it a text input field?*
        - A text input field
          - *Can it hold multiple lines?*
            - → [Textarea](../components/text-area.md)
            - Single-line only
              - *Is it for a one-time password / code?*
                - → [InputOTP](../components/input-otp.md)
                - → [Input](../components/input.md)
        - Not a text field
          - *Is it a binary on/off toggle?*
            - → [Switch](../components/switch.md)
            - Not a toggle
              - *Is it a selection control (choose from options)?*
                - A selection control
                  - *Can the user select multiple items?*
                    - Multiple items selectable
                      - *Are choices shown as dismissible chips / pills?*
                        - → [Chip](../components/chip.md)
                        - → [Checkbox](../components/checkbox.md)
                    - Single item only
                      - *Are options always visible (not in a dropdown)?*
                        - → [RadioGroup](../components/radio-button.md)
                        - In a dropdown
                          - *Is it searchable / filterable?*
                            - → [Combobox](../components/combobox.md)
                            - → [Select](../components/select.md)
                - Numeric or file control
                  - *Is it a continuous range (slider)?*
                    - → [Slider](../components/slider.md)
                    - Not a slider
                      - *Does it increment / decrement a value step by step?*
                        - → [Stepper](../components/stepper.md)
                        - Not a stepper
                          - *Is it for uploading files?*
                            - → [FileUpload](../components/file-upload.md)
                            - → [Rating](../components/rating.md)
    - Action or navigation
      - *Does it trigger an action (a button)?*
        - A button
          - *Does it show only an icon (no text label)?*
            - → [IconButton](../components/icon-button.md)
            - → [Button](../components/button.md)
        - Navigation or overlay
          - *Does it navigate to a different page or in-page section?*
            - Navigation
              - *Is it for in-page navigation?*
                - In-page
                  - *Does it switch between content panels (tabs)?*
                    - Tabs or segmented control
                      - *Is it primary navigation between distinct sections/pages?*
                        - → [Tabs](../components/tab.md)
                        - → [SegmentedControl](../components/segmented-control.md)
                    - Not tabs
                      - *Does it track steps in a multi-step flow?*
                        - → [ProgressTracker](../components/progress-tracker.md)
                        - → [Pagination](../components/pagination.md)
                - Cross-page
                  - *Is it an inline text hyperlink?*
                    - → [TextLink](../components/textlink.md)
                    - Not a text link
                      - *Is it a breadcrumb trail?*
                        - → [Breadcrumb](../components/breadcrumb.md)
                        - → **LinkBox**
            - Overlay / popup
              - *Does it cover the full screen (modal)?*
                - Full-screen modal
                  - *Is it specifically for destructive / confirmation actions?*
                    - → [AlertDialog](../components/alert-dialog.md)
                    - General-purpose modal
                      - *Does it slide in from the side?*
                        - → [Drawer](../components/drawer.md)
                        - → [Dialog](../components/modal-dialog.md)
                - Floating / anchored
                  - *Does it open a contextual action menu?*
                    - → [Dropdown](../components/dropdown.md)
                    - → [Popover](../components/popover.md)
- Display, structure, or utility component
  - *Does it communicate status or progress?*
    - Status or feedback
      - *Is it a temporary notification?*
        - → [Toast](../components/toast-snackbar.md)
        - Not a notification
          - *Is it a small label attached to another element?*
            - → [Badge](../components/badge.md)
            - Progress or gauge
              - *Is it showing a loading / indeterminate state?*
                - Loading state
                  - *Is it a content placeholder skeleton?*
                    - → [Skeleton](../components/skeleton.md)
                    - Not a skeleton
                      - *Is it a spinning / animated indicator?*
                        - → [Spinner](../components/spinner.md)
                        - → **Progress**
                - Fixed-value gauge
                  - *Is it circular?*
                    - → [CircularMeter](../components/circular-meter.md)
                    - Linear or segmented
                      - *Is it divided into discrete segments?*
                        - → [SegmentedGauge](../components/segmented-gauge.md)
                        - → [Meter](../components/meter.md)
    - Structure, layout, or utility
      - *Is it structural content (layout or display)?*
        - Content structure
          - *Does it show or hide content on demand?*
            - Shows / hides content
              - *Does it have multiple independent collapsible sections?*
                - → [Accordion](../components/accordion.md)
                - → **Collapsible**
            - Always visible content
              - *Is it a scrollable list or gallery?*
                - Scrollable
                  - *Is it a horizontal media gallery (slides)?*
                    - → [Carousel](../components/carousel.md)
                    - → [ScrollingList](../components/scrolling-list.md)
                - Static container
                  - *Is it a data grid (rows and columns)?*
                    - → [Table](../components/table.md)
                    - Not a data grid
                      - *Is it a content card?*
                        - → [Card](../components/card.md)
                        - Form or label structure
                          - *Does it wrap an input with validation and helper text?*
                            - → [FormField](../components/form-field.md)
                            - → [Label](../components/label.md)
        - Visual element or utility
          - *Is it a visual / decorative element?*
            - Visual / decorative
              - *Is it an icon or a user image?*
                - Icon or image
                  - *Is it a user profile picture?*
                    - → [Avatar](../components/avatar.md)
                    - → [Icon](../components/icon.md)
                - Text or separator
                  - *Is it a keyboard shortcut display?*
                    - → **Kbd**
                    - Divider or tag
                      - *Is it a separator line between sections?*
                        - → [Divider](../components/divider.md)
                        - → [Tag](../components/tag.md)
            - Low-level utility
              - *Does it render content outside the current DOM hierarchy?*
                - → **Portal**
                - Not a portal
                  - *Is it for hiding text visually while keeping it accessible?*
                    - → **VisuallyHidden**
                    - → **Slot**

## Diagram source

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
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n11 -->|"Multiple items selectable"| n12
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
  n11 -->|"Single item only"| n15
  n10 -->|"A selection control"| n11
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
  n10 -->|"Numeric or file control"| n20
  n8 -->|"Not a toggle"| n10
  n2 -->|"Not a text field"| n8
  n1 -->|"Collects / modifies data"| n2
  n27{{"Does it trigger an action (a button)?"}}
  n28{{"Does it show only an icon (no text label)?"}}
  n29(["IconButton"])
  class n29 comp
  n28 --> n29
  n30(["Button"])
  class n30 comp
  n28 --> n30
  n27 -->|"A button"| n28
  n31{{"Does it navigate to a different page or in-page section?"}}
  n32{{"Is it for in-page navigation?"}}
  n33{{"Does it switch between content panels (tabs)?"}}
  n34{{"Is it primary navigation between distinct sections/pages?"}}
  n35(["Tabs"])
  class n35 comp
  n34 --> n35
  n36(["SegmentedControl"])
  class n36 comp
  n34 --> n36
  n33 -->|"Tabs or segmented control"| n34
  n37{{"Does it track steps in a multi-step flow?"}}
  n38(["ProgressTracker"])
  class n38 comp
  n37 --> n38
  n39(["Pagination"])
  class n39 comp
  n37 --> n39
  n33 -->|"Not tabs"| n37
  n32 -->|"In-page"| n33
  n40{{"Is it an inline text hyperlink?"}}
  n41(["TextLink"])
  class n41 comp
  n40 --> n41
  n42{{"Is it a breadcrumb trail?"}}
  n43(["Breadcrumb"])
  class n43 comp
  n42 --> n43
  n44(["LinkBox"])
  class n44 comp
  n42 --> n44
  n40 -->|"Not a text link"| n42
  n32 -->|"Cross-page"| n40
  n31 -->|"Navigation"| n32
  n45{{"Does it cover the full screen (modal)?"}}
  n46{{"Is it specifically for destructive / confirmation actions?"}}
  n47(["AlertDialog"])
  class n47 comp
  n46 --> n47
  n48{{"Does it slide in from the side?"}}
  n49(["Drawer"])
  class n49 comp
  n48 --> n49
  n50(["Dialog"])
  class n50 comp
  n48 --> n50
  n46 -->|"General-purpose modal"| n48
  n45 -->|"Full-screen modal"| n46
  n51{{"Does it open a contextual action menu?"}}
  n52(["Dropdown"])
  class n52 comp
  n51 --> n52
  n53(["Popover"])
  class n53 comp
  n51 --> n53
  n45 -->|"Floating / anchored"| n51
  n31 -->|"Overlay / popup"| n45
  n27 -->|"Navigation or overlay"| n31
  n1 -->|"Action or navigation"| n27
  n0 -->|"A control (input, action, or navigation)"| n1
  n54{{"Does it communicate status or progress?"}}
  n55{{"Is it a temporary notification?"}}
  n56(["Toast"])
  class n56 comp
  n55 --> n56
  n57{{"Is it a small label attached to another element?"}}
  n58(["Badge"])
  class n58 comp
  n57 --> n58
  n59{{"Is it showing a loading / indeterminate state?"}}
  n60{{"Is it a content placeholder skeleton?"}}
  n61(["Skeleton"])
  class n61 comp
  n60 --> n61
  n62{{"Is it a spinning / animated indicator?"}}
  n63(["Spinner"])
  class n63 comp
  n62 --> n63
  n64(["Progress"])
  class n64 comp
  n62 --> n64
  n60 -->|"Not a skeleton"| n62
  n59 -->|"Loading state"| n60
  n65{{"Is it circular?"}}
  n66(["CircularMeter"])
  class n66 comp
  n65 --> n66
  n67{{"Is it divided into discrete segments?"}}
  n68(["SegmentedGauge"])
  class n68 comp
  n67 --> n68
  n69(["Meter"])
  class n69 comp
  n67 --> n69
  n65 -->|"Linear or segmented"| n67
  n59 -->|"Fixed-value gauge"| n65
  n57 -->|"Progress or gauge"| n59
  n55 -->|"Not a notification"| n57
  n54 -->|"Status or feedback"| n55
  n70{{"Is it structural content (layout or display)?"}}
  n71{{"Does it show or hide content on demand?"}}
  n72{{"Does it have multiple independent collapsible sections?"}}
  n73(["Accordion"])
  class n73 comp
  n72 --> n73
  n74(["Collapsible"])
  class n74 comp
  n72 --> n74
  n71 -->|"Shows / hides content"| n72
  n75{{"Is it a scrollable list or gallery?"}}
  n76{{"Is it a horizontal media gallery (slides)?"}}
  n77(["Carousel"])
  class n77 comp
  n76 --> n77
  n78(["ScrollingList"])
  class n78 comp
  n76 --> n78
  n75 -->|"Scrollable"| n76
  n79{{"Is it a data grid (rows and columns)?"}}
  n80(["Table"])
  class n80 comp
  n79 --> n80
  n81{{"Is it a content card?"}}
  n82(["Card"])
  class n82 comp
  n81 --> n82
  n83{{"Does it wrap an input with validation and helper text?"}}
  n84(["FormField"])
  class n84 comp
  n83 --> n84
  n85(["Label"])
  class n85 comp
  n83 --> n85
  n81 -->|"Form or label structure"| n83
  n79 -->|"Not a data grid"| n81
  n75 -->|"Static container"| n79
  n71 -->|"Always visible content"| n75
  n70 -->|"Content structure"| n71
  n86{{"Is it a visual / decorative element?"}}
  n87{{"Is it an icon or a user image?"}}
  n88{{"Is it a user profile picture?"}}
  n89(["Avatar"])
  class n89 comp
  n88 --> n89
  n90(["Icon"])
  class n90 comp
  n88 --> n90
  n87 -->|"Icon or image"| n88
  n91{{"Is it a keyboard shortcut display?"}}
  n92(["Kbd"])
  class n92 comp
  n91 --> n92
  n93{{"Is it a separator line between sections?"}}
  n94(["Divider"])
  class n94 comp
  n93 --> n94
  n95(["Tag"])
  class n95 comp
  n93 --> n95
  n91 -->|"Divider or tag"| n93
  n87 -->|"Text or separator"| n91
  n86 -->|"Visual / decorative"| n87
  n96{{"Does it render content outside the current DOM hierarchy?"}}
  n97(["Portal"])
  class n97 comp
  n96 --> n97
  n98{{"Is it for hiding text visually while keeping it accessible?"}}
  n99(["VisuallyHidden"])
  class n99 comp
  n98 --> n99
  n100(["Slot"])
  class n100 comp
  n98 --> n100
  n96 -->|"Not a portal"| n98
  n86 -->|"Low-level utility"| n96
  n70 -->|"Visual element or utility"| n86
  n54 -->|"Structure, layout, or utility"| n70
  n0 -->|"Display, structure, or utility component"| n54
  classDef comp fill:#094171,color:#fff,stroke:#094171
```
