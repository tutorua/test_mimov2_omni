# Checkbox

## Tab: Single checkbox
### Requirements
- There should be one checkbox on the page.
- The label of the checkbox should be "Select me or not"
- The user should be able to select the checkbox
- The Submit button should always be enabled
- After submitting the user should get the following result:
-   if the checkbox was not selected, then the result is not displayed
-   if a checkbox has been selected, the name of the selected checkbox is displayed to the user

### Test Cases
#### Positive
1. Verify requirement: There should be one checkbox on the page.
2. Verify checkbox label matches expected text
3. Verify that The user should be able to select the checkbox
4. Verify requirement: The Submit button should always be enabled
5. Verify requirement: After submitting the user should get the following result:

#### Negative
1. Do not select checkbox and submit - verify no result displayed
2. Verify opposite condition fails for: The Submit button should always be enabled
3. Verify opposite condition fails for: After submitting the user should get the following result:

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Multiple checkboxes
### Requirements
- There should be three checkboxes on the page.
- The label of the checkboxes should be:
-   "One"
-   "Two"
-   "Three"
- The user should be able to select any checkbox
- The Submit button should always be enabled
- After submitting the user should get the following result:
-   if no checkbox was selected, then the result is not displayed
-   if a checkbox has been selected, the name(s) of the selected checkbox(es) is(are) displayed to the user

### Test Cases
#### Positive
1. Verify requirement: There should be three checkboxes on the page.
2. Verify checkbox label matches expected text
3. Verify requirement:   "One"
4. Verify requirement:   "Two"
5. Verify requirement:   "Three"

#### Negative
1. Do not select checkbox and submit - verify no result displayed
2. Verify opposite condition fails for:   "One"
3. Verify opposite condition fails for:   "Two"
4. Verify opposite condition fails for:   "Three"
5. Verify opposite condition fails for: The Submit button should always be enabled

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

