# Accessibility and input

| Input | Expected behavior |
| --- | --- |
| Tab | Focus the native folder button; focus is visible. |
| Enter or Space | Pin open or close an already pinned folder. |
| Escape | Close the folder and keep focus on its trigger. |
| Mouse entry and exit | Preview and fold away unless pinned. |
| Tap | Toggle the pin. Touch does not depend on mouse hover. |

The button reports its disclosure state through aria-expanded and references the semantic list through aria-controls. The picture layer is decorative and does not double-announce labels. Hidden contents are unavailable to assistive technology when closed. Reduced motion uses final poses without scheduling a stagger. Visible focus styling remains available in forced-color mode. Keep strong text contrast when changing component colors, and test the embedding page at the narrowest width you support.
