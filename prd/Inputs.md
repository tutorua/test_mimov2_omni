# Inputs

## Tab: Text input
### Requirements
- This is a required field
- User should be able to enter text into this field
- Text should be a valid string consisting of English letters, numbers, underscores or hyphens
- Text length limits:
-   Max: 25 characters
-   Min: 2 characters
- User can submit this one-field form by pressing Enter
- After submitting the form, the text entered by the user is displayed on the page

### Test Cases
#### Positive
1. Leave field empty and attempt to submit - verify validation error
2. Verify that User should be able to enter text into this field
3. Verify requirement: Text should be a valid string consisting of English letters, numbers, underscores or hyphens
4. Enter text with length exactly at min and max boundaries
5. Verify requirement: User can submit this one-field form by pressing Enter

#### Negative
1. Leave required field empty and submit - expect validation error
2. Verify opposite condition fails for: User should be able to enter text into this field
3. Verify opposite condition fails for: Text should be a valid string consisting of English letters, numbers, underscores or hyphens
4. Enter text shorter than min length (1 char)
5. Enter text longer than max length (26 chars)

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Email field
### Requirements
- Entered text should be a valid email address
- "localhost" domain should be allowed
- User can submit this one-field form by pressing Enter
- After submitting the form, the text entered by the user is displayed on the page

### Test Cases
#### Positive
1. Enter valid email address (e.g., user@example.com)
2. Enter email with localhost domain (e.g., user@localhost)
3. Verify requirement: User can submit this one-field form by pressing Enter
4. Verify requirement: After submitting the form, the text entered by the user is displayed on the page

#### Negative
1. Enter invalid email format (e.g., 'invalid-email')
2. Verify opposite condition fails for: "localhost" domain should be allowed
3. Verify opposite condition fails for: User can submit this one-field form by pressing Enter
4. Verify opposite condition fails for: After submitting the form, the text entered by the user is displayed on the page

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

## Tab: Password field
### Requirements
- Has minimum 8 characters in length
- At least one uppercase English letter
- At least one lowercase English letter
- At least one digit
- At least one special character
- User can submit this one-field form by pressing Enter
- After submitting the form, the text entered by the user is displayed on the page

### Test Cases
#### Positive
1. Verify requirement: Has minimum 8 characters in length
2. Enter password with at least one uppercase letter
3. Enter password with at least one lowercase letter
4. Enter password with at least one digit
5. Enter password with at least one special character

#### Negative
1. Enter text shorter than min length (1 char)
2. Enter text longer than max length (26 chars)
3. Enter password without uppercase letter
4. Enter password without lowercase letter
5. Enter password without digit

#### Suggested Additional Tests
1. Test with boundary values (min, max, edge cases)
2. Test with special characters, Unicode, spaces
3. Test accessibility (keyboard navigation, screen reader)
4. Test responsiveness on different screen sizes
5. Test performance under load

---

