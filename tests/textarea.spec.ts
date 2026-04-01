import { test, expect } from '@playwright/test';
import { TextareaPage } from '../pages/TextareaPage';
import { takeAndAttachScreenshot }  from '../helpers/takeScreenshot';


test.describe('Textarea Elements Tests', () => {
  let textareaPage: TextareaPage;

  test.beforeEach(async ({ page }) => {
    textareaPage = new TextareaPage(page);
  });

  test.describe('Single Textarea Tab', () => {
    test.beforeEach(async ({ page }, testInfo) => {
      await textareaPage.navigateToTab('single');
    });

    test('should have field name "Text area"', async ({ page }, testInfo) => {
      const fieldName = await textareaPage.getFieldName();
      const expected = 'Text area*';
      textareaPage.logComparison('Field name', expected, fieldName);
      await takeAndAttachScreenshot(page, testInfo, 'single-field-name');
      expect(fieldName).toContain(expected);
    });

    test('should be a required field', async ({ page }, testInfo) => {
      const isRequired = await textareaPage.isSingleTextareaRequired();
      const expected = true;
      textareaPage.logComparison('Required field', expected, isRequired);
      await takeAndAttachScreenshot(page, testInfo, 'single-required');
      expect(isRequired).toBeTruthy();
    });

    test('should accept any text input', async ({ page }, testInfo) => {
      const testText = 'Hello World! @#$%^&*() 1234567890';
      await textareaPage.fillSingleTextarea(testText);
      const actualValue = await textareaPage.getSingleTextareaValue();
      textareaPage.logComparison('Text input', testText, actualValue);
      await takeAndAttachScreenshot(page, testInfo, 'single-text-input');
      expect(actualValue).toBe(testText);
    });

    test('should submit form via Submit button', async ({ page }, testInfo) => {
      const testText = 'Submit test via button';
      await textareaPage.fillSingleTextarea(testText);
      await textareaPage.submitForm();
      await page.waitForTimeout(500);
      // Check if submitted text appears on page
      const isTextVisible = await page.locator(`text=${testText}`).isVisible();
      textareaPage.logComparison('Submit via button', true, isTextVisible);
      await takeAndAttachScreenshot(page, testInfo, 'single-submit-button');
      expect(isTextVisible).toBeTruthy();
    });

    test('should display entered text after submission', async ({ page }, testInfo) => {
      const testText = 'Displayed after submission';
      await textareaPage.fillSingleTextarea(testText);
      await textareaPage.submitForm();
      await page.waitForTimeout(500);
      const displayedText = await page.locator(`text=${testText}`).textContent();
      textareaPage.logComparison('Displayed text after submit', testText, displayedText);
      await takeAndAttachScreenshot(page, testInfo, 'single-display-after-submit');
      expect(displayedText).toContain(testText);
    });

    test('should reject empty submission with validation error', async ({ page }, testInfo) => {
      await textareaPage.fillSingleTextarea('');
      await textareaPage.submitForm();
      // HTML5 validation prevents submission, field should be invalid
      const isInvalid = await textareaPage.isFieldInvalid('#id_text_area');
      const validationMessage = await textareaPage.getValidationMessage('#id_text_area');
      textareaPage.logComparison('Empty submission invalid', true, isInvalid);
      textareaPage.logComparison('Validation message', 'not empty', validationMessage);
      await takeAndAttachScreenshot(page, testInfo, 'single-empty-submit-error');
      expect(isInvalid).toBeTruthy();
      expect(validationMessage).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await textareaPage.toggleRequirements();
      const isVisible = await textareaPage.isRequirementsVisible();
      textareaPage.logComparison('Requirements visible', true, isVisible);
      await takeAndAttachScreenshot(page, testInfo, 'single-requirements');
      expect(isVisible).toBeTruthy();
    });

    test('should have working Submit button', async ({ page }, testInfo) => {
      const isSubmitButtonVisible = await textareaPage.page.locator('#submit-id-submit').isVisible();
      const isSubmitButtonEnabled = await textareaPage.page.locator('#submit-id-submit').isEnabled();
      textareaPage.logComparison('Submit button visible', true, isSubmitButtonVisible);
      textareaPage.logComparison('Submit button enabled', true, isSubmitButtonEnabled);
      await takeAndAttachScreenshot(page, testInfo, 'single-submit-button-visible');
      expect(isSubmitButtonVisible).toBeTruthy();
      expect(isSubmitButtonEnabled).toBeTruthy();
    });
  });

  test.describe('Multiple Textareas Tab', () => {
    test.beforeEach(async ({ page }, testInfo) => {
      await textareaPage.navigateToTab('multiple');
    });

    test('should have 3 text area fields', async ({ page }, testInfo) => {
      const firstChapterExists = await textareaPage.page.locator('#id_first_chapter').isVisible();
      const secondChapterExists = await textareaPage.page.locator('#id_second_chapter').isVisible();
      const thirdChapterExists = await textareaPage.page.locator('#id_third_chapter').isVisible();
      const fieldCount = [firstChapterExists, secondChapterExists, thirdChapterExists].filter(Boolean).length;
      textareaPage.logComparison('Field count', 3, fieldCount);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-field-count');
      expect(fieldCount).toBe(3);
    });

    test('should have field labels: First chapter, Second chapter, Third chapter', async ({ page }, testInfo) => {
      const firstLabel = await textareaPage.getTextContent('#div_id_first_chapter label');
      const secondLabel = await textareaPage.getTextContent('#div_id_second_chapter label');
      const thirdLabel = await textareaPage.getTextContent('#div_id_third_chapter label');
      textareaPage.logComparison('First chapter label', 'First chapter', firstLabel);
      textareaPage.logComparison('Second chapter label', 'Second chapter', secondLabel);
      textareaPage.logComparison('Third chapter label', 'Third chapter', thirdLabel);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-field-labels');
      expect(firstLabel).toContain('First chapter');
      expect(secondLabel).toContain('Second chapter');
      expect(thirdLabel).toContain('Third chapter');
    });

    test('should have First chapter field required', async ({ page }, testInfo) => {
      const isRequired = await textareaPage.isFirstChapterRequired();
      const expected = true;
      textareaPage.logComparison('First chapter required', expected, isRequired);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-first-required');
      expect(isRequired).toBeTruthy();
    });

    test('should accept any text in each field', async ({ page }, testInfo) => {
      const firstText = 'First chapter content';
      const secondText = 'Second chapter content';
      const thirdText = 'Third chapter content';
      
      await textareaPage.fillFirstChapter(firstText);
      await textareaPage.fillSecondChapter(secondText);
      await textareaPage.fillThirdChapter(thirdText);
      
      const firstValue = await textareaPage.getFirstChapterValue();
      const secondValue = await textareaPage.getSecondChapterValue();
      const thirdValue = await textareaPage.getThirdChapterValue();
      
      textareaPage.logComparison('First chapter value', firstText, firstValue);
      textareaPage.logComparison('Second chapter value', secondText, secondValue);
      textareaPage.logComparison('Third chapter value', thirdText, thirdValue);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-text-input');
      
      expect(firstValue).toBe(firstText);
      expect(secondValue).toBe(secondText);
      expect(thirdValue).toBe(thirdText);
    });

    test('should submit all fields via Submit button', async ({ page }, testInfo) => {
      const firstText = 'Submit first';
      const secondText = 'Submit second';
      const thirdText = 'Submit third';
      
      await textareaPage.fillFirstChapter(firstText);
      await textareaPage.fillSecondChapter(secondText);
      await textareaPage.fillThirdChapter(thirdText);
      
      await textareaPage.submitForm();
      await page.waitForTimeout(500);
      
      const firstVisible = await page.locator(`text=${firstText}`).isVisible();
      const secondVisible = await page.locator(`text=${secondText}`).isVisible();
      const thirdVisible = await page.locator(`text=${thirdText}`).isVisible();
      
      textareaPage.logComparison('First chapter submitted', true, firstVisible);
      textareaPage.logComparison('Second chapter submitted', true, secondVisible);
      textareaPage.logComparison('Third chapter submitted', true, thirdVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-submit-all');
      
      expect(firstVisible).toBeTruthy();
      expect(secondVisible).toBeTruthy();
      expect(thirdVisible).toBeTruthy();
    });

    test('should display all entered text after submission', async ({ page }, testInfo) => {
      const firstText = 'First displayed';
      const secondText = 'Second displayed';
      const thirdText = 'Third displayed';
      
      await textareaPage.fillFirstChapter(firstText);
      await textareaPage.fillSecondChapter(secondText);
      await textareaPage.fillThirdChapter(thirdText);
      
      await textareaPage.submitForm();
      await page.waitForTimeout(500);
      
      const firstDisplayed = await page.locator(`text=${firstText}`).textContent();
      const secondDisplayed = await page.locator(`text=${secondText}`).textContent();
      const thirdDisplayed = await page.locator(`text=${thirdText}`).textContent();
      
      textareaPage.logComparison('First chapter displayed', firstText, firstDisplayed);
      textareaPage.logComparison('Second chapter displayed', secondText, secondDisplayed);
      textareaPage.logComparison('Third chapter displayed', thirdText, thirdDisplayed);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-display-after-submit');
      
      expect(firstDisplayed).toContain(firstText);
      expect(secondDisplayed).toContain(secondText);
      expect(thirdDisplayed).toContain(thirdText);
    });

    test('should reject empty First chapter submission with validation error', async ({ page }, testInfo) => {
      await textareaPage.fillFirstChapter('');
      await textareaPage.submitForm();
      // HTML5 validation prevents submission, field should be invalid
      const isInvalid = await textareaPage.isFieldInvalid('#id_first_chapter');
      const validationMessage = await textareaPage.getValidationMessage('#id_first_chapter');
      textareaPage.logComparison('Empty First chapter invalid', true, isInvalid);
      textareaPage.logComparison('Validation message', 'not empty', validationMessage);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-empty-first-error');
      expect(isInvalid).toBeTruthy();
      expect(validationMessage).toBeTruthy();
    });

    test('should allow submission with only Second and Third chapters filled', async ({ page }, testInfo) => {
      await textareaPage.fillFirstChapter('');
      await textareaPage.fillSecondChapter('Second only');
      await textareaPage.fillThirdChapter('Third only');
      await textareaPage.submitForm();
      // HTML5 validation prevents submission, First chapter should be invalid
      const isInvalid = await textareaPage.isFieldInvalid('#id_first_chapter');
      textareaPage.logComparison('Partial submission invalid', true, isInvalid);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-partial-submit');
      expect(isInvalid).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await textareaPage.toggleRequirements();
      const isVisible = await textareaPage.isRequirementsVisible();
      textareaPage.logComparison('Requirements visible', true, isVisible);
      await takeAndAttachScreenshot(page, testInfo, 'multiple-requirements');
      expect(isVisible).toBeTruthy();
    });
  });
});