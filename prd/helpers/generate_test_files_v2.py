#!/usr/bin/env python3
"""
Generate improved test scenario markup files for QA practice site.
"""

import os
import re

# Data structure: item -> list of tabs -> requirements
items = {
    "Inputs": [
        {
            "tab": "Text input",
            "requirements": [
                "This is a required field",
                "User should be able to enter text into this field",
                "Text should be a valid string consisting of English letters, numbers, underscores or hyphens",
                "Text length limits:",
                "  Max: 25 characters",
                "  Min: 2 characters",
                "User can submit this one-field form by pressing Enter",
                "After submitting the form, the text entered by the user is displayed on the page"
            ]
        },
        {
            "tab": "Email field",
            "requirements": [
                "Entered text should be a valid email address",
                "\"localhost\" domain should be allowed",
                "User can submit this one-field form by pressing Enter",
                "After submitting the form, the text entered by the user is displayed on the page"
            ]
        },
        {
            "tab": "Password field",
            "requirements": [
                "Has minimum 8 characters in length",
                "At least one uppercase English letter",
                "At least one lowercase English letter",
                "At least one digit",
                "At least one special character",
                "User can submit this one-field form by pressing Enter",
                "After submitting the form, the text entered by the user is displayed on the page"
            ]
        }
    ],
    "Buttons": [
        {
            "tab": "Simple button",
            "requirements": [
                "The user should be able to click the button.",
                "The button should be labeled Click.",
                "After pressing the button, the user should be shown confirmation that the button was pressed."
            ]
        },
        {
            "tab": "Looks like a button",
            "requirements": [
                "The user should be able to click the button.",
                "The button should be labeled Click.",
                "After pressing the button, the user should be shown confirmation that the button was pressed."
            ]
        },
        {
            "tab": "Disabled",
            "requirements": [
                "Submit button should be disabled by default.",
                "User should be able to enable and then disable the button using the options of the Select state dropdown.",
                "The option selected in the dropdown should be applied to the button immediately.",
                "After pressing the button, the user should be shown confirmation that the button was pressed."
            ]
        }
    ],
    "Checkbox": [
        {
            "tab": "Single checkbox",
            "requirements": [
                "There should be one checkbox on the page.",
                "The label of the checkbox should be \"Select me or not\"",
                "The user should be able to select the checkbox",
                "The Submit button should always be enabled",
                "After submitting the user should get the following result:",
                "  if the checkbox was not selected, then the result is not displayed",
                "  if a checkbox has been selected, the name of the selected checkbox is displayed to the user"
            ]
        },
        {
            "tab": "Multiple checkboxes",
            "requirements": [
                "There should be three checkboxes on the page.",
                "The label of the checkboxes should be:",
                "  \"One\"",
                "  \"Two\"",
                "  \"Three\"",
                "The user should be able to select any checkbox",
                "The Submit button should always be enabled",
                "After submitting the user should get the following result:",
                "  if no checkbox was selected, then the result is not displayed",
                "  if a checkbox has been selected, the name(s) of the selected checkbox(es) is(are) displayed to the user"
            ]
        }
    ],
    "Select": [
        {
            "tab": "Single select",
            "requirements": [
                "Field name is \"Choose language\"",
                "This is a required field",
                "User should be able to select any option",
                "The result can be sent using the Submit button",
                "After submitting the form, the option selected by the user is displayed on the page"
            ]
        },
        {
            "tab": "Multiple selects",
            "requirements": [
                "There should be 3 fields:",
                "  Choose the place you want to go",
                "  Choose how you want to get there",
                "  Choose when you want to go",
                "All the fields are required",
                "User should be able to select any option in each field",
                "The result can be sent using the Submit button",
                "After submitting the form, the option selected by the user should be placed into the resulting phrase and displayed to the user",
                "Resulting phrase template: \"to go by <transport> to the <destination> <when>\""
            ]
        }
    ],
    "New tab": [
        {
            "tab": "New tab link",
            "requirements": [
                "The link should open the page /elements/new_tab/new_page",
                "New page should be opened in a new tab"
            ]
        },
        {
            "tab": "New tab button",
            "requirements": [
                "The button should open the page /elements/new_tab/new_page",
                "New page should be opened in a new tab"
            ]
        }
    ],
    "Text area": [
        {
            "tab": "Textarea",
            "requirements": [
                "Field name is \"Text area\"",
                "This is a required field",
                "User should be able to enter any text into this field",
                "The result can be sent using the Submit button",
                "After submitting the form, the text entered by the user is displayed on the page"
            ]
        },
        {
            "tab": "Multiple textareas",
            "requirements": [
                "There should be 3 fields:",
                "  First chapter",
                "  Second chapter",
                "  Third chapter",
                "The field First chapter is required",
                "User should be able to enter any text in each field",
                "The result can be sent using the Submit button",
                "After submitting the form, the text entered by the user into all fields is displayed on the page"
            ]
        }
    ],
    "Alerts": [
        {
            "tab": "Alert box",
            "requirements": [
                "The page should have a Click button",
                "When the button is clicked, an alert is displayed to the user",
                "Alert window should display text \"I am an alert!\"",
                "The alert should have an OK button",
                "After clicking on the OK button, the alert should be closed"
            ]
        },
        {
            "tab": "Confirmation box",
            "requirements": [
                "The page should have a Click button",
                "When the button is clicked, an alert is displayed to the user",
                "Alert window should display text \"I am an alert!\"",
                "The alert should have an OK and Cancel buttons",
                "After clicking on the OK or Cancel button, the alert should be closed",
                "The user's choice should be displayed on the page"
            ]
        },
        {
            "tab": "Prompt box",
            "requirements": [
                "The page should have a Click button",
                "When the button is clicked, an alert is displayed to the user",
                "Alert window should display text \"I am an alert!\"",
                "The alert should have an OK, Cancel buttons and a text input field",
                "After clicking on the OK or Cancel button, the alert should be closed",
                "The user's input should be displayed on the page"
            ]
        }
    ],
    "Drag and Drop": [
        {
            "tab": "Boxes",
            "requirements": [
                "There should be two squares on the page",
                "The bottom square must be draggable",
                "When dragging the bottom square to the top one, the text \"Dropped!\" should appear in the top square.",
                "The bottom square can only be dragged once"
            ]
        },
        {
            "tab": "Images",
            "requirements": [
                "There should be two squares on the page",
                "There should be a smiley in the bottom square",
                "The smiley can be dragged from square to square an infinite number of times",
                "When dropping the smiley into any of the squares, the text is \"Dropped!\" should appear in this square",
                "A square without a smiley must be completely empty"
            ]
        }
    ],
    "Iframes": [
        {
            "tab": "Iframe",
            "requirements": [
                "There should be an iframe with a sample page"
            ]
        }
    ],
    "Pop-Up": [
        {
            "tab": "Modal",
            "requirements": [
                "There should be a button named \"Launch Pop-Up\"",
                "The button should open the Pop-Up",
                "The Pop-Up:",
                "  The Pop-Up title should be \"I am a Pop-Up\"",
                "  There should be a checkckbox \"Select me or not\" on the Pop-Up",
                "  There should be two buttons: \"Cancel\" and \"Send\"",
                "  Send button should send the value selected in the checkbox",
                "The value sent from the Pop-Up should be displayed on the page in the \"Selected checkboxes\" section",
                "The section \"Selected checkboxes\" should appear on the page only after sending a value from the Pop-Up"
            ]
        },
        {
            "tab": "Iframe Pop-Up",
            "requirements": [
                "There should be a button named \"Launch Pop-Up\"",
                "The button should open the Pop-Up",
                "The Pop-Up:",
                "  There should be an iframe page in the Pop-Up",
                "  The page title should be \"Iframe page title\"",
                "  There should be a text to copy \"I am the text you want to copy\"",
                "  There should be two buttons: \"Cancel\" and \"Check\"",
                "  the \"Check\" button should open the input form",
                "The form should consist of one input field and a submit button",
                "After submitting the form, the user input should be validated and the result should be displayed on the page",
                "If the user entered the correct text, a green element with the text \"Correct!\" should be displayed.",
                "If the user entered incorrect text, a yellow element with the text \"Nope. Better luck next time!\" should be displayed."
            ]
        }
    ]
}

def generate_test_cases(requirements):
    """Generate specific positive, negative, and suggested test cases based on requirements."""
    positive = []
    negative = []
    suggested = []
    
    for req in requirements:
        req_lower = req.lower()
        # Positive test cases
        if "should be able to" in req_lower:
            positive.append(f"Verify that {req}")
        elif "should be labeled" in req_lower:
            positive.append(f"Check button label matches expected text")
        elif "should be shown confirmation" in req_lower:
            positive.append(f"Click button and verify confirmation appears")
        elif "should be required field" in req_lower or "required field" in req_lower:
            positive.append(f"Leave field empty and attempt to submit - verify validation error")
        elif "length limits" in req_lower or "max:" in req_lower or "min:" in req_lower:
            positive.append(f"Enter text with length exactly at min and max boundaries")
        elif "valid email address" in req_lower:
            positive.append(f"Enter valid email address (e.g., user@example.com)")
        elif "localhost" in req_lower:
            positive.append(f"Enter email with localhost domain (e.g., user@localhost)")
        elif "uppercase" in req_lower:
            positive.append(f"Enter password with at least one uppercase letter")
        elif "lowercase" in req_lower:
            positive.append(f"Enter password with at least one lowercase letter")
        elif "digit" in req_lower:
            positive.append(f"Enter password with at least one digit")
        elif "special character" in req_lower:
            positive.append(f"Enter password with at least one special character")
        elif "checkbox" in req_lower and "label" in req_lower:
            positive.append(f"Verify checkbox label matches expected text")
        elif "select" in req_lower and "option" in req_lower:
            positive.append(f"Select each option from dropdown and submit")
        elif "drag" in req_lower:
            positive.append(f"Drag element to target area and verify drop success")
        elif "alert" in req_lower and "text" in req_lower:
            positive.append(f"Trigger alert and verify displayed text")
        elif "pop-up" in req_lower:
            positive.append(f"Open pop-up and verify content")
        else:
            positive.append(f"Verify requirement: {req}")
    
    # Negative test cases
    for req in requirements:
        req_lower = req.lower()
        if "required field" in req_lower:
            negative.append(f"Leave required field empty and submit - expect validation error")
        elif "length" in req_lower or "max:" in req_lower or "min:" in req_lower:
            negative.append(f"Enter text shorter than min length (1 char)")
            negative.append(f"Enter text longer than max length (26 chars)")
        elif "valid email" in req_lower:
            negative.append(f"Enter invalid email format (e.g., 'invalid-email')")
        elif "uppercase" in req_lower:
            negative.append(f"Enter password without uppercase letter")
        elif "lowercase" in req_lower:
            negative.append(f"Enter password without lowercase letter")
        elif "digit" in req_lower:
            negative.append(f"Enter password without digit")
        elif "special character" in req_lower:
            negative.append(f"Enter password without special character")
        elif "checkbox" in req_lower:
            negative.append(f"Do not select checkbox and submit - verify no result displayed")
        elif "drag" in req_lower and "only once" in req_lower:
            negative.append(f"Attempt to drag element a second time - verify it fails")
        else:
            negative.append(f"Verify opposite condition fails for: {req}")
    
    # Suggested additional tests (specific to common UI testing)
    suggested = [
        "Test with boundary values (min, max, edge cases)",
        "Test with special characters, Unicode, spaces",
        "Test accessibility (keyboard navigation, screen reader)",
        "Test responsiveness on different screen sizes",
        "Test performance under load",
        "Test security (XSS, SQL injection, CSRF)",
        "Test cross-browser compatibility",
        "Test mobile compatibility",
        "Test with JavaScript disabled",
        "Test with slow network conditions"
    ]
    
    # Remove duplicates while preserving order
    positive = list(dict.fromkeys(positive))
    negative = list(dict.fromkeys(negative))
    
    return positive[:5], negative[:5], suggested[:5]  # Limit to 5 each

def write_item_file(item_name, tabs):
    """Write a markdown file for a single UI element item."""
    filename = f"{item_name.replace(' ', '_').replace('-', '_')}.md"
    with open(filename, 'w', encoding='utf-8') as f:
        f.write(f"# {item_name}\n\n")
        
        for tab_data in tabs:
            tab_name = tab_data['tab']
            reqs = tab_data['requirements']
            
            f.write(f"## Tab: {tab_name}\n")
            f.write("### Requirements\n")
            for req in reqs:
                f.write(f"- {req}\n")
            f.write("\n")
            
            positive, negative, suggested = generate_test_cases(reqs)
            
            f.write("### Test Cases\n")
            f.write("#### Positive\n")
            for i, tc in enumerate(positive, 1):
                f.write(f"{i}. {tc}\n")
            f.write("\n")
            
            f.write("#### Negative\n")
            for i, tc in enumerate(negative, 1):
                f.write(f"{i}. {tc}\n")
            f.write("\n")
            
            f.write("#### Suggested Additional Tests\n")
            for i, tc in enumerate(suggested, 1):
                f.write(f"{i}. {tc}\n")
            f.write("\n---\n\n")
        
    print(f"Created {filename}")

def main():
    os.chdir(os.path.dirname(os.path.abspath(__file__)))
    
    for item_name, tabs in items.items():
        write_item_file(item_name, tabs)
    
    print(f"\nGenerated {len(items)} test scenario files in {os.getcwd()}")

if __name__ == "__main__":
    main()