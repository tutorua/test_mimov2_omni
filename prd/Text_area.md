# Text area

## Tab: Textarea
### Requirements
- Field name is "Text area"
- This is a required field
- User should be able to enter any text into this field
- The result can be sent using the Submit button
- After submitting the form, the text entered by the user is displayed on the page

### Test Cases
#### Positive
1. Verify requirement: Field name is "Text area"
2. Leave field empty and attempt to submit - verify validation error
3. Verify that User should be able to enter any text into this field
4. Verify requirement: The result can be sent using the Submit button
5. Verify requirement: After submitting the form, the text entered by the user is displayed on the page

#### Negative
1. Verify opposite condition fails for: Field name is "Text area"
2. Leave required field empty and submit - expect validation error
3. Verify opposite condition fails for: User should be able to enter any text into this field
4. Verify opposite condition fails for: The result can be sent using the Submit button
5. Verify opposite condition fails for: After submitting the form, the text entered by the user is displayed on the page

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Multiple textareas
### Requirements
- There should be 3 fields:
-   First chapter
-   Second chapter
-   Third chapter
- The field First chapter is required
- User should be able to enter any text in each field
- The result can be sent using the Submit button
- After submitting the form, the text entered by the user into all fields is displayed on the page

### Test Cases
#### Positive
1. Verify requirement: There should be 3 fields:
2. Verify requirement:   First chapter
3. Verify requirement:   Second chapter
4. Verify requirement:   Third chapter
5. Verify requirement: The field First chapter is required

#### Negative
1. Verify opposite condition fails for: There should be 3 fields:
2. Verify opposite condition fails for:   First chapter
3. Verify opposite condition fails for:   Second chapter
4. Verify opposite condition fails for:   Third chapter
5. Verify opposite condition fails for: The field First chapter is required

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

