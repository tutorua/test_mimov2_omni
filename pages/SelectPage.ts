import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class SelectPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    single: '/elements/select/single_select',
    multiple: '/elements/select/mult_select',
  };

  private currentTab: 'single' | 'multiple' = 'single';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'single' | 'multiple'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Single select methods
  async getSingleSelect(): Promise<Locator> {
    return this.page.locator('#id_choose_language');
  }

  async getSingleSelectLabel(): Promise<string> {
    const label = await this.page.locator('label[for="id_choose_language"]').textContent();
    return label?.trim().replace('*', '').trim() || '';
  }

  async selectOptionByValue(value: string): Promise<void> {
    await (await this.getSingleSelect()).selectOption(value);
  }

  async selectOptionByLabel(label: string): Promise<void> {
    await (await this.getSingleSelect()).selectOption({ label });
  }

  async getSelectedOptionValue(): Promise<string> {
    return await (await this.getSingleSelect()).inputValue();
  }

  async getSelectedOptionText(): Promise<string> {
    const select = await this.getSingleSelect();
    const selectedOption = select.locator('option:checked');
    return await selectedOption.textContent() || '';
  }

  async getOptions(): Promise<{ value: string; text: string }[]> {
    const select = await this.getSingleSelect();
    const options = await select.locator('option').all();
    const result: { value: string; text: string }[] = [];
    
    for (const option of options) {
      const value = await option.getAttribute('value') || '';
      const text = await option.textContent() || '';
      if (value) { // Skip empty option
        result.push({ value, text: text.trim() });
      }
    }
    return result;
  }

  async isSingleSelectRequired(): Promise<boolean> {
    const required = await (await this.getSingleSelect()).getAttribute('required');
    return required !== null;
  }

  // Multiple selects methods
  async getPlaceSelect(): Promise<Locator> {
    return this.page.locator('#id_choose_the_place_you_want_to_go');
  }

  async getTransportSelect(): Promise<Locator> {
    return this.page.locator('#id_choose_how_you_want_to_get_there');
  }

  async getTimeSelect(): Promise<Locator> {
    return this.page.locator('#id_choose_when_you_want_to_go');
  }

  async selectPlaceByLabel(label: string): Promise<void> {
    await (await this.getPlaceSelect()).selectOption({ label });
  }

  async selectTransportByLabel(label: string): Promise<void> {
    await (await this.getTransportSelect()).selectOption({ label });
  }

  async selectTimeByLabel(label: string): Promise<void> {
    await (await this.getTimeSelect()).selectOption({ label });
  }

  async getPlaceOptions(): Promise<{ value: string; text: string }[]> {
    const select = await this.getPlaceSelect();
    const options = await select.locator('option').all();
    const result: { value: string; text: string }[] = [];
    
    for (const option of options) {
      const value = await option.getAttribute('value') || '';
      const text = await option.textContent() || '';
      if (value) {
        result.push({ value, text: text.trim() });
      }
    }
    return result;
  }

  async getTransportOptions(): Promise<{ value: string; text: string }[]> {
    const select = await this.getTransportSelect();
    const options = await select.locator('option').all();
    const result: { value: string; text: string }[] = [];
    
    for (const option of options) {
      const value = await option.getAttribute('value') || '';
      const text = await option.textContent() || '';
      if (value) {
        result.push({ value, text: text.trim() });
      }
    }
    return result;
  }

  async getTimeOptions(): Promise<{ value: string; text: string }[]> {
    const select = await this.getTimeSelect();
    const options = await select.locator('option').all();
    const result: { value: string; text: string }[] = [];
    
    for (const option of options) {
      const value = await option.getAttribute('value') || '';
      const text = await option.textContent() || '';
      if (value) {
        result.push({ value, text: text.trim() });
      }
    }
    return result;
  }

  async isPlaceRequired(): Promise<boolean> {
    const required = await (await this.getPlaceSelect()).getAttribute('required');
    return required !== null;
  }

  async isTransportRequired(): Promise<boolean> {
    const required = await (await this.getTransportSelect()).getAttribute('required');
    return required !== null;
  }

  async isTimeRequired(): Promise<boolean> {
    const required = await (await this.getTimeSelect()).getAttribute('required');
    return required !== null;
  }

  // Submit button
  async getSubmitButton(): Promise<Locator> {
    return this.page.locator('#submit-id-submit');
  }

  async clickSubmitButton(): Promise<void> {
    await (await this.getSubmitButton()).click();
  }

  async isSubmitButtonEnabled(): Promise<boolean> {
    const button = await this.getSubmitButton();
    return !(await button.isDisabled());
  }

  // Result checking
  async getResultText(): Promise<string> {
    // For single select, result appears after page reload
    const pageText = await this.page.textContent('body');
    if (pageText?.includes('You selected')) {
      return pageText;
    }
    // For multiple selects, check for the phrase
    if (pageText?.includes('to go by')) {
      return pageText;
    }
    return '';
  }

  async hasResult(): Promise<boolean> {
    const resultText = await this.getResultText();
    return resultText.length > 0;
  }

  // Requirements section
  async toggleRequirements(): Promise<void> {
    await this.page.click('#req_header');
    await this.page.waitForSelector('#req_text', { state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async isRequirementsVisible(): Promise<boolean> {
    return await this.page.locator('#req_text').isVisible();
  }

  // Validation checking
  async isFieldInvalid(selector: string): Promise<boolean> {
    return await this.page.evaluate((sel: string) => {
      const el = document.querySelector(sel) as HTMLSelectElement;
      return el && !el.validity.valid;
    }, selector);
  }

  async getValidationMessage(selector: string): Promise<string> {
    return await this.page.evaluate((sel: string) => {
      const el = document.querySelector(sel) as HTMLSelectElement;
      return el ? el.validationMessage : '';
    }, selector);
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