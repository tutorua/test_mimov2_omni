# Select

## Tab: Single select
### Requirements
- Field name is "Choose language"
- This is a required field
- User should be able to select any option
- The result can be sent using the Submit button
- After submitting the form, the option selected by the user is displayed on the page

### Test Cases
#### Positive
1. Verify requirement: Field name is "Choose language"
2. Leave field empty and attempt to submit - verify validation error
3. Verify that User should be able to select any option
4. Verify requirement: The result can be sent using the Submit button
5. Select each option from dropdown and submit

#### Negative
1. Verify opposite condition fails for: Field name is "Choose language"
2. Leave required field empty and submit - expect validation error
3. Verify opposite condition fails for: User should be able to select any option
4. Verify opposite condition fails for: The result can be sent using the Submit button
5. Verify opposite condition fails for: After submitting the form, the option selected by the user is displayed on the page

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Multiple selects
### Requirements
- There should be 3 fields:
-   Choose the place you want to go
-   Choose how you want to get there
-   Choose when you want to go
- All the fields are required
- User should be able to select any option in each field
- The result can be sent using the Submit button
- After submitting the form, the option selected by the user should be placed into the resulting phrase and displayed to the user
- Resulting phrase template: "to go by <transport> to the <destination> <when>"

### Test Cases
#### Positive
1. Verify requirement: There should be 3 fields:
2. Verify requirement:   Choose the place you want to go
3. Verify requirement:   Choose how you want to get there
4. Verify requirement:   Choose when you want to go
5. Verify requirement: All the fields are required

#### Negative
1. Verify opposite condition fails for: There should be 3 fields:
2. Verify opposite condition fails for:   Choose the place you want to go
3. Verify opposite condition fails for:   Choose how you want to get there
4. Verify opposite condition fails for:   Choose when you want to go
5. Verify opposite condition fails for: All the fields are required

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

