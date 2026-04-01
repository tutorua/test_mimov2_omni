import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class InputPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    text: '/elements/input/simple',
    email: '/elements/input/email',
    password: '/elements/input/passwd',
  };

  // Tab-specific input IDs
  private readonly inputIds = {
    text: '#id_text_string',
    email: '#id_email',
    password: '#id_password',
  };

  private currentTab: 'text' | 'email' | 'password' = 'text';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'text' | 'email' | 'password'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  private getCurrentInput(): Locator {
    return this.page.locator(this.inputIds[this.currentTab]);
  }

  async fillInput(text: string): Promise<void> {
    await this.getCurrentInput().fill(text);
  }

  async clearInput(): Promise<void> {
    await this.getCurrentInput().clear();
  }

  async submitFormByEnter(): Promise<void> {
    await this.getCurrentInput().press('Enter');
  }

  async getInputValue(): Promise<string> {
    return await this.getCurrentInput().inputValue();
  }

  async isInputRequired(): Promise<boolean> {
    return await this.getCurrentInput().getAttribute('required') !== null;
  }

  async getPlaceholder(): Promise<string> {
    return await this.getCurrentInput().getAttribute('placeholder') || '';
  }

  async getInputType(): Promise<string> {
    return await this.getCurrentInput().getAttribute('type') || '';
  }

  // Requirements section
  async toggleRequirements(): Promise<void> {
    await this.page.click('#req_header');
    // Wait for the collapse to become visible (if it was hidden)
    await this.page.waitForSelector('#req_text', { state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async isRequirementsVisible(): Promise<boolean> {
    return await this.page.locator('#req_text').isVisible();
  }

  async getRequirementsText(): Promise<string> {
    return await this.page.locator('#req_text').textContent() || '';
  }

  // Validation error messages (if any)
  async getValidationMessage(): Promise<string> {
    // The site may show validation via HTML5 or custom messages
    return await this.getCurrentInput().evaluate((el: HTMLInputElement) => el.validationMessage);
  }

  async isFieldInvalid(): Promise<boolean> {
    return await this.getCurrentInput().evaluate((el: HTMLInputElement) => !el.validity.valid);
  }

  async hasInvalidClass(): Promise<boolean> {
    const classAttr = await this.getCurrentInput().getAttribute('class') || '';
    return classAttr.includes('is-invalid');
  }

  async getErrorMessage(): Promise<string> {
    // Error message is in a sibling span with class invalid-feedback
    const errorSpan = this.getCurrentInput().locator('xpath=following-sibling::span[contains(@class, "invalid-feedback")]');
    if (await errorSpan.count() > 0) {
      return await errorSpan.textContent() || '';
    }
    return '';
  }

  // Submit and check result
  async submitAndWaitForError(): Promise<void> {
    await this.submitFormByEnter();
    // Wait for error message to appear (if any)
    await this.page.waitForSelector('.invalid-feedback', { timeout: 5000 }).catch(() => {});
  }

  async submitAndCheckResult(): Promise<boolean> {
    // After submission, the page may show the entered text
    // We need to check if the entered text appears somewhere on the page
    const enteredText = await this.getInputValue();
    await this.submitFormByEnter();
    // Wait for page to possibly reload/update
    await this.page.waitForTimeout(500);
    // Check if the text appears in the page content
    return await this.page.locator(`text=${enteredText}`).isVisible();
  }
}