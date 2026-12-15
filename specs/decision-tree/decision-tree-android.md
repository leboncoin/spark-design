# Decision tree (Android)

Answer the questions to find the component to use.

Adapted from the web decision tree (Spark Storybook). Components not available on Android are removed, components use their Android name (without the `Spark` prefix) and Android-only components are added.

![Decision tree (Android)](assets/decision-tree-android.png)

## Tree

**Does it primarily serve as a control for user input, actions, or navigation?**

- A control (input, action, or navigation)
  - *Does it collect or modify data?*
    - Collects / modifies data
      - *Is it a text input field?*
        - A text input field
          - *Can it hold multiple lines?*
            - → [MultilineTextField](../components/text-area.md)
            - Single-line only → [TextField](../components/input.md)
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
                        - → [RadioButton](../components/radio-button.md)
                        - In a dropdown
                          - *Is it searchable / filterable?*
                            - → [ComboBox](../components/combobox.md)
                            - → [Dropdown](../components/dropdown.md)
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
            - Has a text label
              - *Is it a floating main action of the screen?*
                - → [FloatingActionButton](../components/button.md)
                - → [Button](../components/button.md)
        - Navigation or overlay
          - *Does it navigate to a different page or in-page section?*
            - Navigation
              - *Is it for in-page navigation?*
                - In-page
                  - *Does it switch between content panels (tabs)?*
                    - Tabs or segmented control → [Tab](../components/tab.md)
                    - Not tabs → [ProgressTracker](../components/progress-tracker.md)
                - Cross-page
                  - *Is it an inline text hyperlink?*
                    - → [TextLink](../components/textlink.md)
                    - Not a text link → [Button](../components/button.md)
            - Overlay / popup
              - *Does it cover the full screen (modal)?*
                - Full-screen modal
                  - *Is it specifically for destructive / confirmation actions?*
                    - → [AlertDialog](../components/alert-dialog.md)
                    - General-purpose modal
                      - *Does it slide in from the side?*
                        - → [BottomSheet](../components/bottom-sheet.md)
                        - → [ModalScaffold](../components/modal-dialog.md)
                - Floating / anchored
                  - *Does it open a contextual action menu?*
                    - → [DropdownMenu](../components/menu.md)
                    - → [Popover](../components/popover.md)
- Display, structure, or utility component
  - *Does it communicate status or progress?*
    - Status or feedback
      - *Is it a temporary notification?*
        - → [Snackbar](../components/toast-snackbar.md)
        - Not a notification
          - *Is it a small label attached to another element?*
            - → [Badge](../components/badge.md)
            - Progress or gauge
              - *Is it showing a loading / indeterminate state?*
                - Loading state
                  - *Is it a content placeholder skeleton?*
                    - → [Placeholder](../components/skeleton.md)
                    - Not a skeleton
                      - *Is it a spinning / animated indicator?*
                        - → [Spinner](../components/spinner.md)
                        - → [Progressbar](../components/progress-bar.md)
                - Fixed-value gauge → [SegmentedGauge](../components/segmented-gauge.md)
    - Structure, layout, or utility
      - *Is it structural content (layout or display)?*
        - Content structure → [Card](../components/card.md)
        - Visual element or utility
          - *Is it an icon or a user image?*
            - Icon or image
              - *Is it a user profile picture?*
                - → [Avatar](../components/avatar.md)
                - Not a profile picture
                  - *Is it a picture or an illustration?*
                    - → [Image](../components/image.md)
                    - → [Icon](../components/icon.md)
            - Text or separator
              - *Is it a separator line between sections?*
                - → [Divider](../components/divider.md)
                - → [Tag](../components/tag.md)

## Diagram source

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
  n8 -->|"A selection control"| n9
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
  n8 -->|"Numeric or file control"| n18
  n6 -->|"Not a toggle"| n8
  n2 -->|"Not a text field"| n6
  n1 -->|"Collects / modifies data"| n2
  n25{{"Does it trigger an action (a button)?"}}
  n26{{"Does it show only an icon (no text label)?"}}
  n27(["IconButton"])
  class n27 comp
  n26 --> n27
  n28{{"Is it a floating main action of the screen?"}}
  n29(["FloatingActionButton"])
  class n29 comp
  n28 --> n29
  n30(["Button"])
  class n30 comp
  n28 --> n30
  n26 -->|"Has a text label"| n28
  n25 -->|"A button"| n26
  n31{{"Does it navigate to a different page or in-page section?"}}
  n32{{"Is it for in-page navigation?"}}
  n33{{"Does it switch between content panels (tabs)?"}}
  n34(["Tab"])
  class n34 comp
  n33 --> n34
  n35(["ProgressTracker"])
  class n35 comp
  n33 --> n35
  n32 -->|"In-page"| n33
  n36{{"Is it an inline text hyperlink?"}}
  n37(["TextLink"])
  class n37 comp
  n36 --> n37
  n38(["Button"])
  class n38 comp
  n36 --> n38
  n32 -->|"Cross-page"| n36
  n31 -->|"Navigation"| n32
  n39{{"Does it cover the full screen (modal)?"}}
  n40{{"Is it specifically for destructive / confirmation actions?"}}
  n41(["AlertDialog"])
  class n41 comp
  n40 --> n41
  n42{{"Does it slide in from the side?"}}
  n43(["BottomSheet"])
  class n43 comp
  n42 --> n43
  n44(["ModalScaffold"])
  class n44 comp
  n42 --> n44
  n40 -->|"General-purpose modal"| n42
  n39 -->|"Full-screen modal"| n40
  n45{{"Does it open a contextual action menu?"}}
  n46(["DropdownMenu"])
  class n46 comp
  n45 --> n46
  n47(["Popover"])
  class n47 comp
  n45 --> n47
  n39 -->|"Floating / anchored"| n45
  n31 -->|"Overlay / popup"| n39
  n25 -->|"Navigation or overlay"| n31
  n1 -->|"Action or navigation"| n25
  n0 -->|"A control (input, action, or navigation)"| n1
  n48{{"Does it communicate status or progress?"}}
  n49{{"Is it a temporary notification?"}}
  n50(["Snackbar"])
  class n50 comp
  n49 --> n50
  n51{{"Is it a small label attached to another element?"}}
  n52(["Badge"])
  class n52 comp
  n51 --> n52
  n53{{"Is it showing a loading / indeterminate state?"}}
  n54{{"Is it a content placeholder skeleton?"}}
  n55(["Placeholder"])
  class n55 comp
  n54 --> n55
  n56{{"Is it a spinning / animated indicator?"}}
  n57(["Spinner"])
  class n57 comp
  n56 --> n57
  n58(["Progressbar"])
  class n58 comp
  n56 --> n58
  n54 -->|"Not a skeleton"| n56
  n53 -->|"Loading state"| n54
  n59(["SegmentedGauge"])
  class n59 comp
  n53 --> n59
  n51 -->|"Progress or gauge"| n53
  n49 -->|"Not a notification"| n51
  n48 -->|"Status or feedback"| n49
  n60{{"Is it structural content (layout or display)?"}}
  n61(["Card"])
  class n61 comp
  n60 --> n61
  n62{{"Is it an icon or a user image?"}}
  n63{{"Is it a user profile picture?"}}
  n64(["Avatar"])
  class n64 comp
  n63 --> n64
  n65{{"Is it a picture or an illustration?"}}
  n66(["Image"])
  class n66 comp
  n65 --> n66
  n67(["Icon"])
  class n67 comp
  n65 --> n67
  n63 -->|"Not a profile picture"| n65
  n62 -->|"Icon or image"| n63
  n68{{"Is it a separator line between sections?"}}
  n69(["Divider"])
  class n69 comp
  n68 --> n69
  n70(["Tag"])
  class n70 comp
  n68 --> n70
  n62 -->|"Text or separator"| n68
  n60 -->|"Visual element or utility"| n62
  n48 -->|"Structure, layout, or utility"| n60
  n0 -->|"Display, structure, or utility component"| n48
  classDef comp fill:#094171,color:#fff,stroke:#094171
```
