import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class PopupPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    modal: '/elements/popup/modal',
    iframe: '/elements/popup/iframe_popup',
  };

  private currentTab: 'modal' | 'iframe' = 'modal';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'modal' | 'iframe'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Common methods for both tabs
  async getLaunchButton(): Promise<Locator> {
    return this.page.locator('button:has-text("Launch Pop-Up")');
  }

  async clickLaunchButton(): Promise<void> {
    await (await this.getLaunchButton()).click();
    // Wait for modal to be visible
    await this.page.waitForSelector('.modal.show', { timeout: 5000 });
  }

  async getModal(): Promise<Locator> {
    return this.page.locator('#exampleModal');
  }

  async isModalVisible(): Promise<boolean> {
    const modal = await this.getModal();
    return await modal.isVisible();
  }

  async closeModal(): Promise<void> {
    // Click close button (works for both tabs)
    await this.page.locator('.modal .btn-secondary:has-text("Close"), .modal .btn-close').first().click();
    // Wait for modal to be hidden
    await this.page.waitForSelector('.modal.show', { state: 'hidden', timeout: 5000 }).catch(() => {});
  }

  // Modal tab specific methods
  async getModalTitle(): Promise<string> {
    const title = await this.page.locator('.modal-title').textContent();
    return title?.trim() || '';
  }

  async getCheckbox(): Promise<Locator> {
    return this.page.locator('#id_checkbox_0');
  }

  async getCheckboxLabel(): Promise<string> {
    const label = await this.page.locator('label[for="id_checkbox_0"]').textContent();
    return label?.trim() || '';
  }

  async checkCheckbox(): Promise<void> {
    await (await this.getCheckbox()).check();
  }

  async uncheckCheckbox(): Promise<void> {
    await (await this.getCheckbox()).uncheck();
  }

  async isCheckboxChecked(): Promise<boolean> {
    return await (await this.getCheckbox()).isChecked();
  }

  async getCheckboxValue(): Promise<string> {
    return await (await this.getCheckbox()).getAttribute('value') || '';
  }

  async getCancelButton(): Promise<Locator> {
    return this.page.locator('.modal .btn-secondary:has-text("Close")');
  }

  async getSendButton(): Promise<Locator> {
    return this.page.locator('.modal .btn-primary:has-text("Send")');
  }

  async clickSendButton(): Promise<void> {
    await (await this.getSendButton()).click();
  }

  async getSelectedCheckboxesSection(): Promise<Locator> {
    return this.page.locator('#selected-checkboxes, .result, :text("Selected checkboxes")');
  }

  async getSelectedCheckboxesText(): Promise<string> {
    const section = await this.getSelectedCheckboxesSection();
    if (await section.count() > 0) {
      return await section.first().textContent() || '';
    }
    return '';
  }

  async isSelectedCheckboxesVisible(): Promise<boolean> {
    const section = await this.getSelectedCheckboxesSection();
    return await section.first().isVisible();
  }

  // Iframe Pop-Up tab specific methods
  async getIframe(): Promise<Locator> {
    return this.page.locator('.modal iframe.embed-responsive-item');
  }

  async getIframeSrc(): Promise<string> {
    const iframe = await this.getIframe();
    return await iframe.getAttribute('src') || '';
  }

  async getIframePageTitle(): Promise<string> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      await frame.waitForLoadState('domcontentloaded');
      return await frame.title() || '';
    }
    return '';
  }

  async getCopyText(): Promise<string> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      await frame.waitForLoadState('domcontentloaded');
      const textElement = await frame.locator('.copy-text, :text("I am the text you want to copy")');
      return await textElement.textContent() || '';
    }
    return '';
  }

  async getCheckButton(): Promise<Locator> {
    return this.page.locator('.modal .btn-primary:has-text("Check")');
  }

  async clickCheckButton(): Promise<void> {
    await (await this.getCheckButton()).click();
  }

  async getInputElement(): Promise<Locator> {
    // This might be inside the iframe or in the modal
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      return frame.locator('input[type="text"], input[type="search"]');
    }
    return this.page.locator('.modal input[type="text"]');
  }

  async fillInputField(text: string): Promise<void> {
    const input = await this.getInputElement();
    await input.fill(text);
  }

  async getSubmitButtonInIframe(): Promise<Locator> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      return frame.locator('button[type="submit"], input[type="submit"]');
    }
    return this.page.locator('.modal button[type="submit"]');
  }

  async clickSubmitInIframe(): Promise<void> {
    const submit = await this.getSubmitButtonInIframe();
    await submit.click();
  }

  async getResultElement(): Promise<Locator> {
    return this.page.locator('.result, .alert, :text("Correct!"), :text("Nope. Better luck next time!")');
  }

  async getResultText(): Promise<string> {
    const result = await this.getResultElement();
    if (await result.count() > 0) {
      return await result.first().textContent() || '';
    }
    return '';
  }

  async isResultCorrect(): Promise<boolean> {
    const text = await this.getResultText();
    return text.includes('Correct!');
  }

  async isResultIncorrect(): Promise<boolean> {
    const text = await this.getResultText();
    return text.includes('Nope. Better luck next time!');
  }

  // Requirements section
  async toggleRequirements(): Promise<void> {
    await this.page.click('#req_header');
    await this.page.waitForSelector('#req_text', { state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async isRequirementsVisible(): Promise<boolean> {
    return await this.page.locator('#req_text').isVisible();
  }

  // Screenshot utility
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ path: `screenshots/${name}.png` });
  }

  // Log expected vs actual
  logComparison(testName: string, expected: any, actual: any): void {
    console.log(`[${testName}] Expected: ${JSON.stringify(expected)}, Actual: ${JSON.stringify(actual)}`);
  }
}