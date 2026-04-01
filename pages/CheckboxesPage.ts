import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CheckboxesPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    single: '/elements/checkbox/single_checkbox',
    multiple: '/elements/checkbox/mult_checkbox',
  };

  private currentTab: 'single' | 'multiple' = 'single';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'single' | 'multiple'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Single checkbox methods
  async getSingleCheckbox(): Promise<Locator> {
    return this.page.locator('#id_checkbox_0');
  }

  async checkSingleCheckbox(): Promise<void> {
    await (await this.getSingleCheckbox()).check();
  }

  async uncheckSingleCheckbox(): Promise<void> {
    await (await this.getSingleCheckbox()).uncheck();
  }

  async isSingleCheckboxChecked(): Promise<boolean> {
    return await (await this.getSingleCheckbox()).isChecked();
  }

  async getSingleCheckboxLabel(): Promise<string> {
    const label = await this.page.locator('label[for="id_checkbox_0"]').textContent();
    return label?.trim() || '';
  }

  async getSingleCheckboxValue(): Promise<string> {
    return await (await this.getSingleCheckbox()).getAttribute('value') || '';
  }

  // Multiple checkboxes methods
  async getCheckboxByIndex(index: number): Promise<Locator> {
    return this.page.locator(`#id_checkboxes_${index}`);
  }

  async getCheckboxByLabel(label: string): Promise<Locator> {
    // Find checkbox with specific label text
    return this.page.locator(`label.form-check-label:has-text("${label}")`).locator('..').locator('input[type="checkbox"]');
  }

  async checkCheckboxByIndex(index: number): Promise<void> {
    await (await this.getCheckboxByIndex(index)).check();
  }

  async uncheckCheckboxByIndex(index: number): Promise<void> {
    await (await this.getCheckboxByIndex(index)).uncheck();
  }

  async isCheckboxCheckedByIndex(index: number): Promise<boolean> {
    return await (await this.getCheckboxByIndex(index)).isChecked();
  }

  async getCheckboxLabelByIndex(index: number): Promise<string> {
    const label = await this.page.locator(`label[for="id_checkboxes_${index}"]`).textContent();
    return label?.trim() || '';
  }

  async getCheckboxValueByIndex(index: number): Promise<string> {
    return await (await this.getCheckboxByIndex(index)).getAttribute('value') || '';
  }

  async getCheckboxCount(): Promise<number> {
    return await this.page.locator('input[type="checkbox"]').count();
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
    // The result may appear after page reload
    const resultLoc = this.page.locator('.result, .confirmation, #result');
    if (await resultLoc.count() > 0) {
      return await resultLoc.first().textContent() || '';
    }
    // Check for any text that indicates result
    const pageText = await this.page.textContent('body');
    if (pageText?.includes('Selected checkboxes')) {
      return pageText;
    }
    if (pageText?.includes('You selected')) {
      return pageText;
    }
    return '';
  }

  async hasResult(): Promise<boolean> {
    const resultText = await this.getResultText();
    return resultText.includes('Selected checkboxes') || resultText.includes('You selected');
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