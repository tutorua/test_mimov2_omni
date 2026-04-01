import { test, expect } from '@playwright/test';
import { SelectPage } from '../pages/SelectPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Select Elements Tests', () => {
  let selectPage: SelectPage;

  test.beforeEach(async ({ page }) => {
    selectPage = new SelectPage(page);
  });

  test.describe('Single Select Tab', () => {
    test.beforeEach(async () => {
      await selectPage.navigateToTab('single');
    });

    test('should have field name "Choose language"', async ({ page }, testInfo) => {
      const label = await selectPage.getSingleSelectLabel();
      const expectedLabel = 'Choose language';
      
      selectPage.logComparison('Field name', expectedLabel, label);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-label');
      
      expect(label).toBe(expectedLabel);
    });

    test('should be a required field', async ({ page }, testInfo) => {
      const isRequired = await selectPage.isSingleSelectRequired();
      
      selectPage.logComparison('Field required', true, isRequired);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-required');
      
      expect(isRequired).toBeTruthy();
    });

    test('should have 5 language options', async ({ page }, testInfo) => {
      const options = await selectPage.getOptions();
      const expectedCount = 5;
      
      selectPage.logComparison('Number of options', expectedCount, options.length);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-options');
      
      expect(options.length).toBe(expectedCount);
    });

    test('should have correct language options', async ({ page }, testInfo) => {
      const options = await selectPage.getOptions();
      const expectedOptions = [
        { value: '1', text: 'Python' },
        { value: '2', text: 'Ruby' },
        { value: '3', text: 'JavaScript' },
        { value: '4', text: 'Java' },
        { value: '5', text: 'C#' },
      ];
      
      selectPage.logComparison('Options match', true, JSON.stringify(options) === JSON.stringify(expectedOptions));
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-options-detail');
      
      expect(options).toEqual(expectedOptions);
    });

    test('should be able to select any option', async ({ page }, testInfo) => {
      // Test selecting each option
      const options = await selectPage.getOptions();
      
      for (const option of options) {
        await selectPage.selectOptionByValue(option.value);
        const selectedValue = await selectPage.getSelectedOptionValue();
        const selectedText = await selectPage.getSelectedOptionText();
        
        selectPage.logComparison(`Selected value for ${option.text}`, option.value, selectedValue);
        selectPage.logComparison(`Selected text`, option.text, selectedText);
        
        expect(selectedValue).toBe(option.value);
        expect(selectedText).toBe(option.text);
      }
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-all-options');
    });

    test('should submit form and display selected option', async ({ page }, testInfo) => {
      // Select an option
      await selectPage.selectOptionByLabel('JavaScript');
      
      // Submit form
      await selectPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      // Check if result is displayed
      const hasResult = await selectPage.hasResult();
      const resultText = await selectPage.getResultText();
      
      selectPage.logComparison('Result displayed', true, hasResult);
      selectPage.logComparison('Result contains "JavaScript"', true, resultText.includes('JavaScript'));
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-result');
      
      expect(hasResult).toBeTruthy();
      expect(resultText).toContain('JavaScript');
    });

    test('should not submit when no option selected', async ({ page }, testInfo) => {
      // Ensure no option is selected (default empty option)
      await selectPage.selectOptionByValue('');
      
      // Check validation
      const isInvalid = await selectPage.isFieldInvalid('#id_choose_language');
      const validationMessage = await selectPage.getValidationMessage('#id_choose_language');
      
      selectPage.logComparison('Field invalid when empty', true, isInvalid);
      selectPage.logComparison('Validation message present', true, validationMessage.length > 0);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-validation');
      
      expect(isInvalid).toBeTruthy();
      expect(validationMessage).toBeTruthy();
    });

    test('should have Submit button always enabled', async ({ page }, testInfo) => {
      const isEnabled = await selectPage.isSubmitButtonEnabled();
      
      selectPage.logComparison('Submit button enabled', true, isEnabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-submit-enabled');
      
      expect(isEnabled).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await selectPage.toggleRequirements();
      const isVisible = await selectPage.isRequirementsVisible();
      
      selectPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'single-select-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Multiple Selects Tab', () => {
    test.beforeEach(async () => {
      await selectPage.navigateToTab('multiple');
    });

    test('should have 3 fields', async ({ page }, testInfo) => {
      const placeSelect = await selectPage.getPlaceSelect();
      const transportSelect = await selectPage.getTransportSelect();
      const timeSelect = await selectPage.getTimeSelect();
      
      const placeVisible = await placeSelect.isVisible();
      const transportVisible = await transportSelect.isVisible();
      const timeVisible = await timeSelect.isVisible();
      
      selectPage.logComparison('Place field visible', true, placeVisible);
      selectPage.logComparison('Transport field visible', true, transportVisible);
      selectPage.logComparison('Time field visible', true, timeVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-three-fields');
      
      expect(placeVisible).toBeTruthy();
      expect(transportVisible).toBeTruthy();
      expect(timeVisible).toBeTruthy();
    });

    test('should have field label "Choose the place you want to go"', async ({ page }, testInfo) => {
      const label = await selectPage.getPlaceSelect().then(async (select) => {
        return await select.locator('..').locator('label').textContent() || '';
      });
      const expectedLabel = 'Choose the place you want to go';
      
      selectPage.logComparison('Place field label', expectedLabel, label.trim().replace('*', '').trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-place-label');
      
      expect(label.trim().replace('*', '').trim()).toBe(expectedLabel);
    });

    test('should have field label "Choose how you want to get there"', async ({ page }, testInfo) => {
      const label = await selectPage.getTransportSelect().then(async (select) => {
        return await select.locator('..').locator('label').textContent() || '';
      });
      const expectedLabel = 'Choose how you want to get there';
      
      selectPage.logComparison('Transport field label', expectedLabel, label.trim().replace('*', '').trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-transport-label');
      
      expect(label.trim().replace('*', '').trim()).toBe(expectedLabel);
    });

    test('should have field label "Choose when you want to go"', async ({ page }, testInfo) => {
      const label = await selectPage.getTimeSelect().then(async (select) => {
        return await select.locator('..').locator('label').textContent() || '';
      });
      const expectedLabel = 'Choose when you want to go';
      
      selectPage.logComparison('Time field label', expectedLabel, label.trim().replace('*', '').trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-time-label');
      
      expect(label.trim().replace('*', '').trim()).toBe(expectedLabel);
    });

    test('should have all fields required', async ({ page }, testInfo) => {
      const placeRequired = await selectPage.isPlaceRequired();
      const transportRequired = await selectPage.isTransportRequired();
      const timeRequired = await selectPage.isTimeRequired();
      
      selectPage.logComparison('Place field required', true, placeRequired);
      selectPage.logComparison('Transport field required', true, transportRequired);
      selectPage.logComparison('Time field required', true, timeRequired);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-required');
      
      expect(placeRequired).toBeTruthy();
      expect(transportRequired).toBeTruthy();
      expect(timeRequired).toBeTruthy();
    });

    test('should have 5 place options', async ({ page }, testInfo) => {
      const options = await selectPage.getPlaceOptions();
      const expectedCount = 5;
      
      selectPage.logComparison('Number of place options', expectedCount, options.length);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-place-options');
      
      expect(options.length).toBe(expectedCount);
    });

    test('should have 4 transport options', async ({ page }, testInfo) => {
      const options = await selectPage.getTransportOptions();
      const expectedCount = 4;
      
      selectPage.logComparison('Number of transport options', expectedCount, options.length);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-transport-options');
      
      expect(options.length).toBe(expectedCount);
    });

    test('should have 3 time options', async ({ page }, testInfo) => {
      const options = await selectPage.getTimeOptions();
      const expectedCount = 3;
      
      selectPage.logComparison('Number of time options', expectedCount, options.length);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-time-options');
      
      expect(options.length).toBe(expectedCount);
    });

    test('should be able to select options in each field', async ({ page }, testInfo) => {
      // Select options
      await selectPage.selectPlaceByLabel('Mountains');
      await selectPage.selectTransportByLabel('Train');
      await selectPage.selectTimeByLabel('Tomorrow');
      
      // Verify selections
      const placeValue = await selectPage.getPlaceSelect().then(async (select) => await select.inputValue());
      const transportValue = await selectPage.getTransportSelect().then(async (select) => await select.inputValue());
      const timeValue = await selectPage.getTimeSelect().then(async (select) => await select.inputValue());
      
      selectPage.logComparison('Place selected', '2', placeValue);
      selectPage.logComparison('Transport selected', '3', transportValue);
      selectPage.logComparison('Time selected', '2', timeValue);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-all-selected');
      
      expect(placeValue).toBe('2');
      expect(transportValue).toBe('3');
      expect(timeValue).toBe('2');
    });

    test.skip('should submit form and display resulting phrase', async ({ page }, testInfo) => {
      // Select options
      await selectPage.selectPlaceByLabel('Ocean');
      await selectPage.selectTransportByLabel('Air');
      await selectPage.selectTimeByLabel('Next week');
      
      // Submit form
      await selectPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      // Check if result is displayed with correct phrase
      const hasResult = await selectPage.hasResult();
      const resultText = await selectPage.getResultText();
      
      selectPage.logComparison('Result displayed', true, hasResult);
      selectPage.logComparison('Result contains phrase', true, resultText.includes('to go by Air to the Ocean Next week'));
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-result');
      
      expect(hasResult).toBeTruthy();
      expect(resultText).toContain('to go by Air to the Ocean Next week');
    });

    test.skip('should not submit when any required field is empty', async ({ page }, testInfo) => {
      // Leave all fields empty
      await selectPage.selectPlaceByValue('');
      await selectPage.selectTransportByValue('');
      await selectPage.selectTimeByValue('');
      
      // Check validation
      const placeInvalid = await selectPage.isFieldInvalid('#id_choose_the_place_you_want_to_go');
      const transportInvalid = await selectPage.isFieldInvalid('#id_choose_how_you_want_to_get_there');
      const timeInvalid = await selectPage.isFieldInvalid('#id_choose_when_you_want_to_go');
      
      selectPage.logComparison('Place field invalid', true, placeInvalid);
      selectPage.logComparison('Transport field invalid', true, transportInvalid);
      selectPage.logComparison('Time field invalid', true, timeInvalid);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-validation');
      
      expect(placeInvalid).toBeTruthy();
      expect(transportInvalid).toBeTruthy();
      expect(timeInvalid).toBeTruthy();
    });

    test('should have Submit button always enabled', async ({ page }, testInfo) => {
      const isEnabled = await selectPage.isSubmitButtonEnabled();
      
      selectPage.logComparison('Submit button enabled', true, isEnabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-submit-enabled');
      
      expect(isEnabled).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await selectPage.toggleRequirements();
      const isVisible = await selectPage.isRequirementsVisible();
      
      selectPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'multiple-selects-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});