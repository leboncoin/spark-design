# Decision tree (iOS)

Answer the questions to find the component to use.

Adapted from the web decision tree (Spark Storybook). Components not available on iOS are removed and components use their iOS name (without the `Spark` prefix).

![Decision tree (iOS)](assets/decision-tree-ios.png)

## Tree

**Does it primarily serve as a control for user input, actions, or navigation?**

- A control (input, action, or navigation)
  - *Does it collect or modify data?*
    - Collects / modifies data
      - *Is it a text input field?*
        - A text input field
          - *Can it hold multiple lines?*
            - → [TextEditor](../components/text-area.md)
            - Single-line only
              - *Is it for a one-time password / code?*
                - → [InputOTP](../components/input-otp.md)
                - → [TextField](../components/input.md)
        - Not a text field
          - *Is it a binary on/off toggle?*
            - → [Toggle](../components/switch.md)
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
                        - In a dropdown → [BottomSheet](../components/bottom-sheet.md)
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
                        - → [Tab](../components/tab.md)
                        - → [SegmentedControl](../components/segmented-control.md)
                    - Not tabs
                      - *Does it track steps in a multi-step flow?*
                        - → [ProgressTracker](../components/progress-tracker.md)
                        - → [DotsIndicator](../components/dots-indicator.md)
                - Cross-page
                  - *Is it an inline text hyperlink?*
                    - → [TextLink](../components/textlink.md)
                    - Not a text link → [Button](../components/button.md)
            - Overlay / popup
              - *Does it cover the full screen (modal)?*
                - Full-screen modal → [BottomSheet](../components/bottom-sheet.md)
                - Floating / anchored
                  - *Does it open a contextual action menu?*
                    - → [BottomSheet](../components/bottom-sheet.md)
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
                  - *Is it a spinning / animated indicator?*
                    - → [Spinner](../components/spinner.md)
                    - → [ProgressBar](../components/progress-bar.md)
                - Fixed-value gauge
                  - *Is it circular?*
                    - → [CircularMeter](../components/circular-meter.md)
                    - Linear or segmented → [SegmentedGauge](../components/segmented-gauge.md)
    - Structure, layout, or utility
      - *Is it structural content (layout or display)?*
        - Content structure
          - *Is it a content card?*
            - → [Card](../components/card.md)
            - Form or label structure → [FormField](../components/form-field.md)
        - Visual element or utility
          - *Is it an icon or a user image?*
            - Icon or image
              - *Is it a user profile picture?*
                - → [Avatar](../components/avatar.md)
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
  n14(["Checkbox"])
  class n14 comp
  n12 --> n14
  n11 -->|"Multiple items selectable"| n12
  n15{{"Are options always visible (not in a dropdown)?"}}
  n16(["RadioButton"])
  class n16 comp
  n15 --> n16
  n17(["BottomSheet"])
  class n17 comp
  n15 --> n17
  n11 -->|"Single item only"| n15
  n10 -->|"A selection control"| n11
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
  n10 -->|"Numeric or file control"| n18
  n8 -->|"Not a toggle"| n10
  n2 -->|"Not a text field"| n8
  n1 -->|"Collects / modifies data"| n2
  n25{{"Does it trigger an action (a button)?"}}
  n26{{"Does it show only an icon (no text label)?"}}
  n27(["IconButton"])
  class n27 comp
  n26 --> n27
  n28(["Button"])
  class n28 comp
  n26 --> n28
  n25 -->|"A button"| n26
  n29{{"Does it navigate to a different page or in-page section?"}}
  n30{{"Is it for in-page navigation?"}}
  n31{{"Does it switch between content panels (tabs)?"}}
  n32{{"Is it primary navigation between distinct sections/pages?"}}
  n33(["Tab"])
  class n33 comp
  n32 --> n33
  n34(["SegmentedControl"])
  class n34 comp
  n32 --> n34
  n31 -->|"Tabs or segmented control"| n32
  n35{{"Does it track steps in a multi-step flow?"}}
  n36(["ProgressTracker"])
  class n36 comp
  n35 --> n36
  n37(["DotsIndicator"])
  class n37 comp
  n35 --> n37
  n31 -->|"Not tabs"| n35
  n30 -->|"In-page"| n31
  n38{{"Is it an inline text hyperlink?"}}
  n39(["TextLink"])
  class n39 comp
  n38 --> n39
  n40(["Button"])
  class n40 comp
  n38 --> n40
  n30 -->|"Cross-page"| n38
  n29 -->|"Navigation"| n30
  n41{{"Does it cover the full screen (modal)?"}}
  n42(["BottomSheet"])
  class n42 comp
  n41 --> n42
  n43{{"Does it open a contextual action menu?"}}
  n44(["BottomSheet"])
  class n44 comp
  n43 --> n44
  n45(["Popover"])
  class n45 comp
  n43 --> n45
  n41 -->|"Floating / anchored"| n43
  n29 -->|"Overlay / popup"| n41
  n25 -->|"Navigation or overlay"| n29
  n1 -->|"Action or navigation"| n25
  n0 -->|"A control (input, action, or navigation)"| n1
  n46{{"Does it communicate status or progress?"}}
  n47{{"Is it a temporary notification?"}}
  n48(["Snackbar"])
  class n48 comp
  n47 --> n48
  n49{{"Is it a small label attached to another element?"}}
  n50(["Badge"])
  class n50 comp
  n49 --> n50
  n51{{"Is it showing a loading / indeterminate state?"}}
  n52{{"Is it a spinning / animated indicator?"}}
  n53(["Spinner"])
  class n53 comp
  n52 --> n53
  n54(["ProgressBar"])
  class n54 comp
  n52 --> n54
  n51 -->|"Loading state"| n52
  n55{{"Is it circular?"}}
  n56(["CircularMeter"])
  class n56 comp
  n55 --> n56
  n57(["SegmentedGauge"])
  class n57 comp
  n55 --> n57
  n51 -->|"Fixed-value gauge"| n55
  n49 -->|"Progress or gauge"| n51
  n47 -->|"Not a notification"| n49
  n46 -->|"Status or feedback"| n47
  n58{{"Is it structural content (layout or display)?"}}
  n59{{"Is it a content card?"}}
  n60(["Card"])
  class n60 comp
  n59 --> n60
  n61(["FormField"])
  class n61 comp
  n59 --> n61
  n58 -->|"Content structure"| n59
  n62{{"Is it an icon or a user image?"}}
  n63{{"Is it a user profile picture?"}}
  n64(["Avatar"])
  class n64 comp
  n63 --> n64
  n65(["Icon"])
  class n65 comp
  n63 --> n65
  n62 -->|"Icon or image"| n63
  n66{{"Is it a separator line between sections?"}}
  n67(["Divider"])
  class n67 comp
  n66 --> n67
  n68(["Tag"])
  class n68 comp
  n66 --> n68
  n62 -->|"Text or separator"| n66
  n58 -->|"Visual element or utility"| n62
  n46 -->|"Structure, layout, or utility"| n58
  n0 -->|"Display, structure, or utility component"| n46
  classDef comp fill:#094171,color:#fff,stroke:#094171
```
