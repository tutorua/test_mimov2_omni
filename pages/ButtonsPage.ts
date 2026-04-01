import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ButtonsPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    simple: '/elements/button/simple',
    like_a_button: '/elements/button/like_a_button',
    disabled: '/elements/button/disabled',
  };

  private currentTab: 'simple' | 'like_a_button' | 'disabled' = 'simple';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'simple' | 'like_a_button' | 'disabled'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Simple button methods
  async getSimpleButton(): Promise<Locator> {
    return this.page.locator('#submit-id-submit');
  }

  async clickSimpleButton(): Promise<void> {
    await (await this.getSimpleButton()).click();
  }

  async getSimpleButtonText(): Promise<string> {
    const button = await this.getSimpleButton();
    return await button.getAttribute('value') || '';
  }

  async isSimpleButtonEnabled(): Promise<boolean> {
    const button = await this.getSimpleButton();
    return !(await button.isDisabled());
  }

  // Looks like a button methods
  async getAnchorButton(): Promise<Locator> {
    return this.page.locator('a.a-button');
  }

  async clickAnchorButton(): Promise<void> {
    await (await this.getAnchorButton()).click();
  }

  async getAnchorButtonText(): Promise<string> {
    const anchor = await this.getAnchorButton();
    return await anchor.textContent() || '';
  }

  // Disabled button methods
  async getSelectDropdown(): Promise<Locator> {
    return this.page.locator('#id_select_state');
  }

  async selectState(state: 'disabled' | 'enabled'): Promise<void> {
    await (await this.getSelectDropdown()).selectOption(state);
  }

  async getSelectedState(): Promise<string> {
    const dropdown = await this.getSelectDropdown();
    return await dropdown.inputValue();
  }

  async getSubmitButton(): Promise<Locator> {
    return this.page.locator('#submit-id-submit');
  }

  async isSubmitButtonDisabled(): Promise<boolean> {
    const button = await this.getSubmitButton();
    return await button.isDisabled();
  }

  async clickSubmitButton(): Promise<void> {
    await (await this.getSubmitButton()).click();
  }

  async getSubmitButtonText(): Promise<string> {
    const button = await this.getSubmitButton();
    return await button.getAttribute('value') || '';
  }

  // Common result checking (confirmation after button press)
  async getConfirmationText(): Promise<string> {
    // The confirmation might appear as text on page after submission
    // For simple button and like a button, the page reloads with confirmation
    // Let's check for any confirmation message
    const resultLoc = this.page.locator('.result, .confirmation, .message');
    if (await resultLoc.count() > 0) {
      return await resultLoc.first().textContent() || '';
    }
    // Check for generic success message
    const pageText = await this.page.textContent('body');
    if (pageText?.includes('You submitted')) {
      return 'You submitted';
    }
    if (pageText?.includes('Submitted')) {
      return 'Submitted';
    }
    return '';
  }

  async hasConfirmation(): Promise<boolean> {
    const confirmationText = await this.getConfirmationText();
    return confirmationText.length > 0;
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