import { test, expect } from '@playwright/test';
import { PopupPage } from '../pages/PopupPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Pop-Up Elements Tests', () => {
  let popupPage: PopupPage;

  test.beforeEach(async ({ page }) => {
    popupPage = new PopupPage(page);
  });

  test.describe('Modal Tab', () => {
    test.beforeEach(async () => {
      await popupPage.navigateToTab('modal');
    });

    test('should have a button named "Launch Pop-Up"', async ({ page }, testInfo) => {
      const launchButton = await popupPage.getLaunchButton();
      const buttonText = await launchButton.textContent();
      
      popupPage.logComparison('Launch Pop-Up button text', 'Launch Pop-Up', buttonText?.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-launch-button');
      
      expect(buttonText?.trim()).toBe('Launch Pop-Up');
    });

    test('should open Pop-Up when Launch Pop-Up button is clicked', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      const isModalVisible = await popupPage.isModalVisible();
      
      popupPage.logComparison('Modal visible after click', true, isModalVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-opened');
      
      expect(isModalVisible).toBeTruthy();
    });

    test('should have Pop-Up title "I am a Pop-Up"', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      const modalTitle = await popupPage.getModalTitle();
      
      popupPage.logComparison('Modal title', 'I am a Pop-Up', modalTitle);
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-title');
      
      expect(modalTitle).toBe('I am a Pop-Up');
    });

    test('should have checkbox "Select me or not" on the Pop-Up', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      const checkboxLabel = await popupPage.getCheckboxLabel();
      
      popupPage.logComparison('Checkbox label', 'Select me or not', checkboxLabel);
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-checkbox');
      
      expect(checkboxLabel).toBe('Select me or not');
    });

    test('should have two buttons: "Cancel" and "Send"', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      
      const cancelButton = await popupPage.getCancelButton();
      const sendButton = await popupPage.getSendButton();
      
      const cancelVisible = await cancelButton.isVisible();
      const sendVisible = await sendButton.isVisible();
      
      popupPage.logComparison('Cancel button visible', true, cancelVisible);
      popupPage.logComparison('Send button visible', true, sendVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-buttons');
      
      expect(cancelVisible).toBeTruthy();
      expect(sendVisible).toBeTruthy();
    });

    test('should be able to check and uncheck the checkbox', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      
      // Initially unchecked
      let isChecked = await popupPage.isCheckboxChecked();
      popupPage.logComparison('Checkbox initially unchecked', false, isChecked);
      expect(isChecked).toBeFalsy();
      
      // Check
      await popupPage.checkCheckbox();
      isChecked = await popupPage.isCheckboxChecked();
      popupPage.logComparison('Checkbox checked after check', true, isChecked);
      expect(isChecked).toBeTruthy();
      
      // Uncheck
      await popupPage.uncheckCheckbox();
      isChecked = await popupPage.isCheckboxChecked();
      popupPage.logComparison('Checkbox unchecked after uncheck', false, isChecked);
      expect(isChecked).toBeFalsy();
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-checkbox-toggle');
    });

    test('should send checkbox value when Send button is clicked', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      
      // Check the checkbox
      await popupPage.checkCheckbox();
      
      // Click Send
      await popupPage.clickSendButton();
      
      // Wait for page to update
      await page.waitForTimeout(1000);
      
      // Check if "Selected checkboxes" section appears
      const isVisible = await popupPage.isSelectedCheckboxesVisible();
      const text = await popupPage.getSelectedCheckboxesText();
      
      popupPage.logComparison('Selected checkboxes section visible', true, isVisible);
      popupPage.logComparison('Selected checkboxes contains checkbox value', true, text.includes('select me or not'));
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-after-send');
      
      expect(isVisible).toBeTruthy();
      expect(text).toContain('select me or not');
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await popupPage.toggleRequirements();
      const isVisible = await popupPage.isRequirementsVisible();
      
      popupPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'modal-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Iframe Pop-Up Tab', () => {
    test.beforeEach(async () => {
      await popupPage.navigateToTab('iframe');
    });

    test('should have a button named "Launch Pop-Up"', async ({ page }, testInfo) => {
      const launchButton = await popupPage.getLaunchButton();
      const buttonText = await launchButton.textContent();
      
      popupPage.logComparison('Launch Pop-Up button text', 'Launch Pop-Up', buttonText?.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'iframe-launch-button');
      
      expect(buttonText?.trim()).toBe('Launch Pop-Up');
    });

    test('should open Pop-Up with iframe when Launch Pop-Up button is clicked', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      const isModalVisible = await popupPage.isModalVisible();
      
      popupPage.logComparison('Modal visible after click', true, isModalVisible);
      
      // Check iframe exists
      const iframe = await popupPage.getIframe();
      const iframeVisible = await iframe.isVisible();
      
      popupPage.logComparison('Iframe visible in modal', true, iframeVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'iframe-popup-opened');
      
      expect(isModalVisible).toBeTruthy();
      expect(iframeVisible).toBeTruthy();
    });

    test('should have iframe with correct src', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      const src = await popupPage.getIframeSrc();
      const expectedSrc = '/elements/popup/iframe_copy';
      
      popupPage.logComparison('Iframe src', expectedSrc, src);
      
      await takeAndAttachScreenshot(page, testInfo, 'iframe-src');
      
      expect(src).toBe(expectedSrc);
    });

    test('should have two buttons: "Cancel" and "Check"', async ({ page }, testInfo) => {
      await popupPage.clickLaunchButton();
      
      const cancelButton = await popupPage.getCancelButton();
      const checkButton = await popupPage.getCheckButton();
      
      const cancelVisible = await cancelButton.isVisible();
      const checkVisible = await checkButton.isVisible();
      
      popupPage.logComparison('Cancel button visible', true, cancelVisible);
      popupPage.logComparison('Check button visible', true, checkVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'iframe-buttons');
      
      expect(cancelVisible).toBeTruthy();
      expect(checkVisible).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await popupPage.toggleRequirements();
      const isVisible = await popupPage.isRequirementsVisible();
      
      popupPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'iframe-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});