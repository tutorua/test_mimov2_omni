# Pop-Up

## Tab: Modal
### Requirements
- There should be a button named "Launch Pop-Up"
- The button should open the Pop-Up
- The Pop-Up:
-   The Pop-Up title should be "I am a Pop-Up"
-   There should be a checkckbox "Select me or not" on the Pop-Up
-   There should be two buttons: "Cancel" and "Send"
-   Send button should send the value selected in the checkbox
- The value sent from the Pop-Up should be displayed on the page in the "Selected checkboxes" section
- The section "Selected checkboxes" should appear on the page only after sending a value from the Pop-Up

### Test Cases
#### Positive
1. Open pop-up and verify content
2. Verify requirement:   There should be two buttons: "Cancel" and "Send"
3. Verify requirement:   Send button should send the value selected in the checkbox

#### Negative
1. Verify opposite condition fails for: There should be a button named "Launch Pop-Up"
2. Verify opposite condition fails for: The button should open the Pop-Up
3. Verify opposite condition fails for: The Pop-Up:
4. Verify opposite condition fails for:   The Pop-Up title should be "I am a Pop-Up"
5. Verify opposite condition fails for:   There should be a checkckbox "Select me or not" on the Pop-Up

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Iframe Pop-Up
### Requirements
- There should be a button named "Launch Pop-Up"
- The button should open the Pop-Up
- The Pop-Up:
-   There should be an iframe page in the Pop-Up
-   The page title should be "Iframe page title"
-   There should be a text to copy "I am the text you want to copy"
-   There should be two buttons: "Cancel" and "Check"
-   the "Check" button should open the input form
- The form should consist of one input field and a submit button
- After submitting the form, the user input should be validated and the result should be displayed on the page
- If the user entered the correct text, a green element with the text "Correct!" should be displayed.
- If the user entered incorrect text, a yellow element with the text "Nope. Better luck next time!" should be displayed.

### Test Cases
#### Positive
1. Open pop-up and verify content
2. Verify requirement:   The page title should be "Iframe page title"
3. Verify requirement:   There should be a text to copy "I am the text you want to copy"
4. Verify requirement:   There should be two buttons: "Cancel" and "Check"
5. Verify requirement:   the "Check" button should open the input form

#### Negative
1. Verify opposite condition fails for: There should be a button named "Launch Pop-Up"
2. Verify opposite condition fails for: The button should open the Pop-Up
3. Verify opposite condition fails for: The Pop-Up:
4. Verify opposite condition fails for:   There should be an iframe page in the Pop-Up
5. Verify opposite condition fails for:   The page title should be "Iframe page title"

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

