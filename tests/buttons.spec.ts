import { test, expect } from '@playwright/test';
import { ButtonsPage } from '../pages/ButtonsPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Buttons Elements Tests', () => {
  let buttonsPage: ButtonsPage;

  test.beforeEach(async ({ page }) => {
    buttonsPage = new ButtonsPage(page);
  });

  test.describe('Simple Button Tab', () => {
    test.beforeEach(async () => {
      await buttonsPage.navigateToTab('simple');
    });

    test('should have a button labeled "Click"', async ({ page }, testInfo) => {
      const buttonText = await buttonsPage.getSimpleButtonText();
      const expectedText = 'Click';
      
      buttonsPage.logComparison('Button text', expectedText, buttonText);
      
      await takeAndAttachScreenshot(page, testInfo, 'simple-button-text');
      
      expect(buttonText).toBe(expectedText);
    });

    test('should be able to click the button', async ({ page }, testInfo) => {
      const isEnabled = await buttonsPage.isSimpleButtonEnabled();
      
      buttonsPage.logComparison('Button enabled', true, isEnabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'simple-button-enabled');
      
      expect(isEnabled).toBeTruthy();
    });

    test('should show confirmation after clicking the button', async ({ page }, testInfo) => {
      await buttonsPage.clickSimpleButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasConfirmation = await buttonsPage.hasConfirmation();
      const confirmationText = await buttonsPage.getConfirmationText();
      
      console.log(`[DEBUG] Confirmation text: "${confirmationText}"`);
      
      buttonsPage.logComparison('Confirmation shown', true, hasConfirmation);
      buttonsPage.logComparison('Confirmation text contains "Submitted"', true, confirmationText.includes('Submitted'));
      
      await takeAndAttachScreenshot(page, testInfo, 'simple-button-confirmation');
      
      expect(hasConfirmation).toBeTruthy();
      expect(confirmationText).toContain('Submitted');
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await buttonsPage.toggleRequirements();
      const isVisible = await buttonsPage.isRequirementsVisible();
      
      buttonsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'simple-button-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Looks Like a Button Tab', () => {
    test.beforeEach(async () => {
      await buttonsPage.navigateToTab('like_a_button');
    });

    test('should have a button labeled "Click"', async ({ page }, testInfo) => {
      const buttonText = await buttonsPage.getAnchorButtonText();
      const expectedText = 'Click';
      
      buttonsPage.logComparison('Anchor button text', expectedText, buttonText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'anchor-button-text');
      
      expect(buttonText.trim()).toBe(expectedText);
    });

    test('should be able to click the anchor button', async ({ page }, testInfo) => {
      const anchorButton = await buttonsPage.getAnchorButton();
      const isVisible = await anchorButton.isVisible();
      
      buttonsPage.logComparison('Anchor button visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'anchor-button-visible');
      
      expect(isVisible).toBeTruthy();
    });

    test('should show confirmation after clicking the anchor button', async ({ page }, testInfo) => {
      await buttonsPage.clickAnchorButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasConfirmation = await buttonsPage.hasConfirmation();
      const confirmationText = await buttonsPage.getConfirmationText();
      
      console.log(`[DEBUG] Anchor confirmation text: "${confirmationText}"`);
      
      buttonsPage.logComparison('Confirmation shown', true, hasConfirmation);
      buttonsPage.logComparison('Confirmation text contains "Submitted"', true, confirmationText.includes('Submitted'));
      
      await takeAndAttachScreenshot(page, testInfo, 'anchor-button-confirmation');
      
      expect(hasConfirmation).toBeTruthy();
      expect(confirmationText).toContain('Submitted');
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await buttonsPage.toggleRequirements();
      const isVisible = await buttonsPage.isRequirementsVisible();
      
      buttonsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'anchor-button-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Disabled Button Tab', () => {
    test.beforeEach(async () => {
      await buttonsPage.navigateToTab('disabled');
    });

    test('should have submit button disabled by default', async ({ page }, testInfo) => {
      const isDisabled = await buttonsPage.isSubmitButtonDisabled();
      
      buttonsPage.logComparison('Submit button disabled by default', true, isDisabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-button-default');
      
      expect(isDisabled).toBeTruthy();
    });

    test('should have a Select state dropdown', async ({ page }, testInfo) => {
      const dropdown = await buttonsPage.getSelectDropdown();
      const isVisible = await dropdown.isVisible();
      
      buttonsPage.logComparison('Select dropdown visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-dropdown');
      
      expect(isVisible).toBeTruthy();
    });

    test('should enable button when selecting "Enabled" from dropdown', async ({ page }, testInfo) => {
      await buttonsPage.selectState('enabled');
      const isDisabled = await buttonsPage.isSubmitButtonDisabled();
      
      buttonsPage.logComparison('Button disabled after selecting Enabled', false, isDisabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-button-enabled');
      
      expect(isDisabled).toBeFalsy();
    });

    test('should disable button when selecting "Disabled" from dropdown', async ({ page }, testInfo) => {
      // First enable
      await buttonsPage.selectState('enabled');
      // Then disable
      await buttonsPage.selectState('disabled');
      const isDisabled = await buttonsPage.isSubmitButtonDisabled();
      
      buttonsPage.logComparison('Button disabled after selecting Disabled', true, isDisabled);
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-button-disabled');
      
      expect(isDisabled).toBeTruthy();
    });

    test('should show confirmation after clicking enabled button', async ({ page }, testInfo) => {
      await buttonsPage.selectState('enabled');
      await buttonsPage.clickSubmitButton();
      await page.waitForTimeout(1000); // Wait for page reload
      
      const hasConfirmation = await buttonsPage.hasConfirmation();
      const confirmationText = await buttonsPage.getConfirmationText();
      
      console.log(`[DEBUG] Disabled button confirmation text: "${confirmationText}"`);
      
      buttonsPage.logComparison('Confirmation shown', true, hasConfirmation);
      buttonsPage.logComparison('Confirmation text contains "Submitted"', true, confirmationText.includes('Submitted'));
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-button-confirmation');
      
      expect(hasConfirmation).toBeTruthy();
      expect(confirmationText).toContain('Submitted');
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await buttonsPage.toggleRequirements();
      const isVisible = await buttonsPage.isRequirementsVisible();
      
      buttonsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'disabled-button-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});