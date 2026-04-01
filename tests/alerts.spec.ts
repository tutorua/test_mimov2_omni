import { test, expect } from '@playwright/test';
import { AlertsPage } from '../pages/AlertsPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Alerts Elements Tests', () => {
  let alertsPage: AlertsPage;

  test.beforeEach(async ({ page }) => {
    alertsPage = new AlertsPage(page);
  });

  test.describe('Alert Box Tab', () => {
    test.beforeEach(async () => {
      await alertsPage.navigateToTab('alert');
    });

    test('should have a Click button', async ({ page }, testInfo) => {
      const clickButton = await alertsPage.getClickButton();
      const isButtonVisible = await clickButton.isVisible();
      const buttonText = await clickButton.textContent();
      
      alertsPage.logComparison('Click button visible', true, isButtonVisible);
      alertsPage.logComparison('Click button text', 'Click', buttonText?.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'alert-click-button');
      
      expect(isButtonVisible).toBeTruthy();
      expect(buttonText?.trim()).toBe('Click');
    });

    test('should display alert with text "I am an alert!" when clicked', async ({ page }, testInfo) => {
      let dialogMessage = '';
      let dialogAccepted = false;
      
      page.on('dialog', async dialog => {
        dialogMessage = dialog.message();
        console.log(`[Dialog] Type: ${dialog.type()}, Message: ${dialogMessage}`);
        await dialog.accept();
        dialogAccepted = true;
      });
      
      await alertsPage.clickButton();
      
      // Wait a bit for dialog to be handled
      await page.waitForTimeout(500);
      
      const expectedMessage = 'I am an alert!';
      alertsPage.logComparison('Alert message', expectedMessage, dialogMessage);
      alertsPage.logComparison('Dialog accepted', true, dialogAccepted);
      
      await takeAndAttachScreenshot(page, testInfo, 'alert-message');
      
      expect(dialogMessage).toBe(expectedMessage);
      expect(dialogAccepted).toBeTruthy();
    });

    test('should close alert after clicking OK', async ({ page }, testInfo) => {
      let dialogClosed = false;
      
      page.on('dialog', async dialog => {
        console.log(`[Dialog] Closing dialog`);
        await dialog.accept();
        dialogClosed = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      alertsPage.logComparison('Dialog closed after OK', true, dialogClosed);
      
      await takeAndAttachScreenshot(page, testInfo, 'alert-closed');
      
      expect(dialogClosed).toBeTruthy();
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await alertsPage.toggleRequirements();
      const isVisible = await alertsPage.isRequirementsVisible();
      
      alertsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'alert-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Confirmation Box Tab', () => {
    test.beforeEach(async () => {
      await alertsPage.navigateToTab('confirm');
    });

    test('should have a Click button', async ({ page }, testInfo) => {
      const clickButton = await alertsPage.getClickButton();
      const isButtonVisible = await clickButton.isVisible();
      const buttonText = await clickButton.textContent();
      
      alertsPage.logComparison('Click button visible', true, isButtonVisible);
      alertsPage.logComparison('Click button text', 'Click', buttonText?.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'confirm-click-button');
      
      expect(isButtonVisible).toBeTruthy();
      expect(buttonText?.trim()).toBe('Click');
    });

    test('should display confirmation dialog with text "Select Ok or Cancel"', async ({ page }, testInfo) => {
      let dialogMessage = '';
      
      page.on('dialog', async dialog => {
        dialogMessage = dialog.message();
        console.log(`[Confirmation] Message: ${dialogMessage}`);
        await dialog.accept();
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      const expectedMessage = 'Select Ok or Cancel';
      alertsPage.logComparison('Confirmation message', expectedMessage, dialogMessage);
      
      await takeAndAttachScreenshot(page, testInfo, 'confirm-message');
      
      expect(dialogMessage).toBe(expectedMessage);
    });

    test('should close confirmation after clicking OK and show "Ok" result', async ({ page }, testInfo) => {
      let dialogHandled = false;
      
      page.on('dialog', async dialog => {
        console.log(`[Confirmation] Accepting dialog`);
        await dialog.accept();
        dialogHandled = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      // Check result text
      const resultText = await alertsPage.getResultText();
      const expectedText = 'Ok';
      
      alertsPage.logComparison('Dialog handled', true, dialogHandled);
      alertsPage.logComparison('Result text after OK', expectedText, resultText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'confirm-ok-result');
      
      expect(dialogHandled).toBeTruthy();
      expect(resultText.trim()).toBe(expectedText);
    });

    test('should close confirmation after clicking Cancel and show "Cancel" result', async ({ page }, testInfo) => {
      let dialogHandled = false;
      
      page.on('dialog', async dialog => {
        console.log(`[Confirmation] Dismissing dialog`);
        await dialog.dismiss();
        dialogHandled = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      // Check result text
      const resultText = await alertsPage.getResultText();
      const expectedText = 'Cancel';
      
      alertsPage.logComparison('Dialog handled', true, dialogHandled);
      alertsPage.logComparison('Result text after Cancel', expectedText, resultText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'confirm-cancel-result');
      
      expect(dialogHandled).toBeTruthy();
      expect(resultText.trim()).toBe(expectedText);
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await alertsPage.toggleRequirements();
      const isVisible = await alertsPage.isRequirementsVisible();
      
      alertsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'confirm-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('Prompt Box Tab', () => {
    test.beforeEach(async () => {
      await alertsPage.navigateToTab('prompt');
    });

    test('should have a Click button', async ({ page }, testInfo) => {
      const clickButton = await alertsPage.getClickButton();
      const isButtonVisible = await clickButton.isVisible();
      const buttonText = await clickButton.textContent();
      
      alertsPage.logComparison('Click button visible', true, isButtonVisible);
      alertsPage.logComparison('Click button text', 'Click', buttonText?.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-click-button');
      
      expect(isButtonVisible).toBeTruthy();
      expect(buttonText?.trim()).toBe('Click');
    });

    test('should display prompt dialog with text "Please enter some text"', async ({ page }, testInfo) => {
      let dialogMessage = '';
      
      page.on('dialog', async dialog => {
        dialogMessage = dialog.message();
        console.log(`[Prompt] Message: ${dialogMessage}`);
        await dialog.dismiss();
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      const expectedMessage = 'Please enter some text';
      alertsPage.logComparison('Prompt message', expectedMessage, dialogMessage);
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-message');
      
      expect(dialogMessage).toBe(expectedMessage);
    });

    test('should close prompt after entering text and clicking OK', async ({ page }, testInfo) => {
      const testText = 'Test input from Playwright';
      let dialogHandled = false;
      let enteredText = '';
      
      page.on('dialog', async dialog => {
        console.log(`[Prompt] Entering text: ${testText}`);
        enteredText = testText;
        await dialog.accept(testText);
        dialogHandled = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      // Check result text
      const resultText = await alertsPage.getResultText();
      const resultHead = await alertsPage.getResultHeadText();
      
      alertsPage.logComparison('Dialog handled', true, dialogHandled);
      alertsPage.logComparison('Entered text', testText, enteredText);
      alertsPage.logComparison('Result head', 'You entered', resultHead.trim());
      alertsPage.logComparison('Result text', testText, resultText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-ok-result');
      
      expect(dialogHandled).toBeTruthy();
      expect(resultHead.trim()).toBe('You entered');
      expect(resultText.trim()).toBe(testText);
    });

    test('should show "You canceled the prompt" when Cancel is clicked', async ({ page }, testInfo) => {
      let dialogHandled = false;
      
      page.on('dialog', async dialog => {
        console.log(`[Prompt] Dismissing dialog`);
        await dialog.dismiss();
        dialogHandled = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      // Check result text
      const resultText = await alertsPage.getResultText();
      const expectedText = 'You canceled the prompt';
      
      alertsPage.logComparison('Dialog handled', true, dialogHandled);
      alertsPage.logComparison('Result text after cancel', expectedText, resultText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-cancel-result');
      
      expect(dialogHandled).toBeTruthy();
      expect(resultText.trim()).toBe(expectedText);
    });

    test('should show "You entered nothing" when empty text is entered', async ({ page }, testInfo) => {
      let dialogHandled = false;
      
      page.on('dialog', async dialog => {
        console.log(`[Prompt] Entering empty text`);
        await dialog.accept('');
        dialogHandled = true;
      });
      
      await alertsPage.clickButton();
      await page.waitForTimeout(500);
      
      // Check result text
      const resultText = await alertsPage.getResultText();
      const expectedText = 'You entered nothing';
      
      alertsPage.logComparison('Dialog handled', true, dialogHandled);
      alertsPage.logComparison('Result text after empty input', expectedText, resultText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-empty-result');
      
      expect(dialogHandled).toBeTruthy();
      expect(resultText.trim()).toBe(expectedText);
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await alertsPage.toggleRequirements();
      const isVisible = await alertsPage.isRequirementsVisible();
      
      alertsPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'prompt-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});