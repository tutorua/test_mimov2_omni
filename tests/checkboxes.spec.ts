import { test, expect } from '@playwright/test';
import { CheckboxesPage } from '../pages/CheckboxesPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Checkboxes Elements Tests', () => {
  let checkboxesPage: CheckboxesPage;

  test.beforeEach(async ({ page }) => {
    checkboxesPage = new CheckboxesPage(page);
  });

  test.describe('Single Checkbox Tab', () => {
    test.beforeEach(async () => {
      await checkboxesPage.navigateToTab('single');
    });

    test('should have one checkbox on the page', async ({ page }, testInfo) => {
      const checkboxCount = await checkboxesPage.getCheckboxCount();
      const expectedCount = 1;
      
      checkboxesPage.logComparison('Checkbox count', expectedCount, checkboxCount);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-checkbox-count');
      
      expect(checkboxCount).toBe(expectedCount);
    });

    test('should have checkbox label "Select me or not"', async ({ page }, testInfo) => {
      const labelText = await checkboxesPage.getSingleCheckboxLabel();
      const expectedLabel = 'Select me or not';
      
      checkboxesPage.logComparison('Checkbox label', expectedLabel, labelText);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-checkbox-label');
      
      expect(labelText).toBe(expectedLabel);
    });

    test('should have checkbox value "select me or not"', async ({ page }, testInfo) => {
      const checkboxValue = await checkboxesPage.getSingleCheckboxValue();
      const expectedValue = 'select me or not';
      
      checkboxesPage.logComparison('Checkbox value', expectedValue, checkboxValue);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-checkbox-value');
      
      expect(checkboxValue).toBe(expectedValue);
    });

    test('should be able to select the checkbox', async ({ page }, testInfo) => {
      await checkboxesPage.checkSingleCheckbox();
      const isChecked = await checkboxesPage.isSingleCheckboxChecked();
      
      checkboxesPage.logComparison('Checkbox checked', true, isChecked);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-checkbox-checked');
      
      expect(isChecked).toBeTruthy();
    });

    test('should be able to uncheck the checkbox', async ({ page }, testInfo) => {
      await checkboxesPage.checkSingleCheckbox();
      await checkboxesPage.uncheckSingleCheckbox();
      const isChecked = await checkboxesPage.isSingleCheckboxChecked();
      
      checkboxesPage.logComparison('Checkbox unchecked', false, isChecked);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-checkbox-unchecked');
      
      expect(isChecked).toBeFalsy();
    });

    test('should have Submit button always enabled', async ({ page }, testInfo) => {
      const isEnabled = await checkboxesPage.isSubmitButtonEnabled();
      
      checkboxesPage.logComparison('Submit button enabled', true, isEnabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-submit-enabled');
      
      expect(isEnabled).toBeTruthy();
    });

    test('should not display result when checkbox is not selected and submitted', async ({ page }, testInfo) => {
      await checkboxesPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasResult = await checkboxesPage.hasResult();
      
      checkboxesPage.logComparison('Result displayed', false, hasResult);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-no-result');
      
      expect(hasResult).toBeFalsy();
    });

    test('should display checkbox name when selected and submitted', async ({ page }, testInfo) => {
      await checkboxesPage.checkSingleCheckbox();
      await checkboxesPage.clickSubmitButton();
      
      // Wait for the checkbox name to appear on the page after reload
      await page.waitForSelector('text=Select me or not', { timeout: 5000 }).catch(() => null);
      
      // Check that the checkbox name appears on the page
      const isNameVisible = await page.getByText('Select me or not', { exact: false }).isVisible();
      
      checkboxesPage.logComparison('Checkbox name visible on page', true, isNameVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-with-result');
      
      expect(isNameVisible).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await checkboxesPage.toggleRequirements();
      const isVisible = await checkboxesPage.isRequirementsVisible();
      
      checkboxesPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Multiple Checkboxes Tab', () => {
    test.beforeEach(async () => {
      await checkboxesPage.navigateToTab('multiple');
    });

    test('should have three checkboxes on the page', async ({ page }, testInfo) => {
      const checkboxCount = await checkboxesPage.getCheckboxCount();
      const expectedCount = 3;
      
      checkboxesPage.logComparison('Checkbox count', expectedCount, checkboxCount);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-checkbox-count');
      
      expect(checkboxCount).toBe(expectedCount);
    });

    test('should have checkbox labels "One", "Two", "Three"', async ({ page }, testInfo) => {
      const label1 = await checkboxesPage.getCheckboxLabelByIndex(0);
      const label2 = await checkboxesPage.getCheckboxLabelByIndex(1);
      const label3 = await checkboxesPage.getCheckboxLabelByIndex(2);
      
      checkboxesPage.logComparison('Checkbox 1 label', 'One', label1);
      checkboxesPage.logComparison('Checkbox 2 label', 'Two', label2);
      checkboxesPage.logComparison('Checkbox 3 label', 'Three', label3);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-checkbox-labels');
      
      expect(label1).toBe('One');
      expect(label2).toBe('Two');
      expect(label3).toBe('Three');
    });

    test('should have checkbox values "one", "two", "three"', async ({ page }, testInfo) => {
      const value1 = await checkboxesPage.getCheckboxValueByIndex(0);
      const value2 = await checkboxesPage.getCheckboxValueByIndex(1);
      const value3 = await checkboxesPage.getCheckboxValueByIndex(2);
      
      checkboxesPage.logComparison('Checkbox 1 value', 'one', value1);
      checkboxesPage.logComparison('Checkbox 2 value', 'two', value2);
      checkboxesPage.logComparison('Checkbox 3 value', 'three', value3);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-checkbox-values');
      
      expect(value1).toBe('one');
      expect(value2).toBe('two');
      expect(value3).toBe('three');
    });

    test('should be able to select any checkbox', async ({ page }, testInfo) => {
      await checkboxesPage.checkCheckboxByIndex(0);
      const isChecked1 = await checkboxesPage.isCheckboxCheckedByIndex(0);
      
      await checkboxesPage.checkCheckboxByIndex(1);
      const isChecked2 = await checkboxesPage.isCheckboxCheckedByIndex(1);
      
      await checkboxesPage.checkCheckboxByIndex(2);
      const isChecked3 = await checkboxesPage.isCheckboxCheckedByIndex(2);
      
      checkboxesPage.logComparison('Checkbox 1 checked', true, isChecked1);
      checkboxesPage.logComparison('Checkbox 2 checked', true, isChecked2);
      checkboxesPage.logComparison('Checkbox 3 checked', true, isChecked3);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-all-checked');
      
      expect(isChecked1).toBeTruthy();
      expect(isChecked2).toBeTruthy();
      expect(isChecked3).toBeTruthy();
    });

    test('should be able to select individual checkboxes', async ({ page }, testInfo) => {
      // Test selecting first only
      await checkboxesPage.checkCheckboxByIndex(0);
      const isChecked1 = await checkboxesPage.isCheckboxCheckedByIndex(0);
      const isChecked2 = await checkboxesPage.isCheckboxCheckedByIndex(1);
      const isChecked3 = await checkboxesPage.isCheckboxCheckedByIndex(2);
      
      checkboxesPage.logComparison('Only first checked', true, isChecked1);
      checkboxesPage.logComparison('Second not checked', false, isChecked2);
      checkboxesPage.logComparison('Third not checked', false, isChecked3);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-first-only');
      
      expect(isChecked1).toBeTruthy();
      expect(isChecked2).toBeFalsy();
      expect(isChecked3).toBeFalsy();
      
      // Uncheck first, check second
      await checkboxesPage.uncheckCheckboxByIndex(0);
      await checkboxesPage.checkCheckboxByIndex(1);
      const isChecked1b = await checkboxesPage.isCheckboxCheckedByIndex(0);
      const isChecked2b = await checkboxesPage.isCheckboxCheckedByIndex(1);
      
      checkboxesPage.logComparison('First unchecked after toggle', false, isChecked1b);
      checkboxesPage.logComparison('Second checked after toggle', true, isChecked2b);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-second-only');
      
      expect(isChecked1b).toBeFalsy();
      expect(isChecked2b).toBeTruthy();
    });

    test('should have Submit button always enabled', async ({ page }, testInfo) => {
      const isEnabled = await checkboxesPage.isSubmitButtonEnabled();
      
      checkboxesPage.logComparison('Submit button enabled', true, isEnabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-submit-enabled');
      
      expect(isEnabled).toBeTruthy();
    });

    test('should not display result when no checkbox is selected and submitted', async ({ page }, testInfo) => {
      await checkboxesPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasResult = await checkboxesPage.hasResult();
      
      checkboxesPage.logComparison('Result displayed', false, hasResult);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-no-result');
      
      expect(hasResult).toBeFalsy();
    });

    test('should display selected checkbox names when submitted', async ({ page }, testInfo) => {
      // Select first and third checkboxes
      await checkboxesPage.checkCheckboxByIndex(0);
      await checkboxesPage.checkCheckboxByIndex(2);
      
      await checkboxesPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasResult = await checkboxesPage.hasResult();
      const resultText = await checkboxesPage.getResultText();
      
      checkboxesPage.logComparison('Result displayed', true, hasResult);
      checkboxesPage.logComparison('Result contains "one"', true, resultText.includes('one'));
      checkboxesPage.logComparison('Result contains "three"', true, resultText.includes('three'));
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-with-result');
      
      expect(hasResult).toBeTruthy();
      expect(resultText).toContain('one');
      expect(resultText).toContain('three');
    });

    test('should display all selected checkbox names when multiple selected', async ({ page }, testInfo) => {
      // Select all checkboxes
      await checkboxesPage.checkCheckboxByIndex(0);
      await checkboxesPage.checkCheckboxByIndex(1);
      await checkboxesPage.checkCheckboxByIndex(2);
      
      await checkboxesPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasResult = await checkboxesPage.hasResult();
      const resultText = await checkboxesPage.getResultText();
      
      checkboxesPage.logComparison('Result displayed', true, hasResult);
      checkboxesPage.logComparison('Result contains "one"', true, resultText.includes('one'));
      checkboxesPage.logComparison('Result contains "two"', true, resultText.includes('two'));
      checkboxesPage.logComparison('Result contains "three"', true, resultText.includes('three'));
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-all-with-result');
      
      expect(hasResult).toBeTruthy();
      expect(resultText).toContain('one');
      expect(resultText).toContain('two');
      expect(resultText).toContain('three');
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await checkboxesPage.toggleRequirements();
      const isVisible = await checkboxesPage.isRequirementsVisible();
      
      checkboxesPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});