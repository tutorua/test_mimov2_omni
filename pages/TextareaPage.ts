import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class TextareaPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    single: '/elements/textarea/single',
    multiple: '/elements/textarea/textareas',
  };

  // Single textarea selectors
  private readonly singleTextareaSelector = '#id_text_area';
  private readonly submitButtonSelector = '#submit-id-submit';
  
  // Multiple textareas selectors
  private readonly firstChapterSelector = '#id_first_chapter';
  private readonly secondChapterSelector = '#id_second_chapter';
  private readonly thirdChapterSelector = '#id_third_chapter';
  
  private currentTab: 'single' | 'multiple' = 'single';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'single' | 'multiple'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Single textarea methods
  async fillSingleTextarea(text: string): Promise<void> {
    await this.page.fill(this.singleTextareaSelector, text);
  }

  async getSingleTextareaValue(): Promise<string> {
    return await this.page.inputValue(this.singleTextareaSelector);
  }

  async isSingleTextareaRequired(): Promise<boolean> {
    const required = await this.page.getAttribute(this.singleTextareaSelector, 'required');
    return required !== null;
  }

  // Multiple textareas methods
  async fillFirstChapter(text: string): Promise<void> {
    await this.page.fill(this.firstChapterSelector, text);
  }

  async fillSecondChapter(text: string): Promise<void> {
    await this.page.fill(this.secondChapterSelector, text);
  }

  async fillThirdChapter(text: string): Promise<void> {
    await this.page.fill(this.thirdChapterSelector, text);
  }

  async getFirstChapterValue(): Promise<string> {
    return await this.page.inputValue(this.firstChapterSelector);
  }

  async getSecondChapterValue(): Promise<string> {
    return await this.page.inputValue(this.secondChapterSelector);
  }

  async getThirdChapterValue(): Promise<string> {
    return await this.page.inputValue(this.thirdChapterSelector);
  }

  async isFirstChapterRequired(): Promise<boolean> {
    const required = await this.page.getAttribute(this.firstChapterSelector, 'required');
    return required !== null;
  }

  // Common methods
  async submitForm(): Promise<void> {
    await this.page.click(this.submitButtonSelector);
  }

  async getLabelText(selector: string): Promise<string> {
    const label = await this.page.locator(`label[for="${selector.replace('#', '')}"]`).textContent();
    return label || '';
  }

  async getFieldName(): Promise<string> {
    let text: string;
    if (this.currentTab === 'single') {
      text = await this.getTextContent('#div_id_text_area label');
    } else {
      // For multiple, we can check first chapter label
      text = await this.getTextContent('#div_id_first_chapter label');
    }
    // Remove asterisk and extra spaces
    //return text.replace('*', '').trim(); // asteric denotes required field
    return text;
  }

  async getTextContent(selector: string): Promise<string> {
    const text = await this.page.locator(selector).textContent() || '';
    return text.replace(/\s+/g, ' ').trim();
  }

  // Requirements section
  async toggleRequirements(): Promise<void> {
    await this.page.click('#req_header');
    await this.page.waitForSelector('#req_text', { state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async isRequirementsVisible(): Promise<boolean> {
    return await this.page.locator('#req_text').isVisible();
  }

  // Validation
  async hasInvalidClass(selector: string): Promise<boolean> {
    const classAttr = await this.page.getAttribute(selector, 'class') || '';
    return classAttr.includes('is-invalid');
  }

  async getErrorMessage(selector: string): Promise<string> {
    // Look for error message within the same container div.mb-3
    const errorSpan = this.page.locator(`div.mb-3:has(${selector}) .invalid-feedback`);
    if (await errorSpan.count() > 0) {
      return await errorSpan.textContent() || '';
    }
    // Fallback to sibling selector
    const siblingError = this.page.locator(`${selector} ~ .invalid-feedback`);
    if (await siblingError.count() > 0) {
      return await siblingError.textContent() || '';
    }
    return '';
  }

  async waitForValidationError(selector: string): Promise<void> {
    // Wait for error message to appear (if any)
    await this.page.waitForSelector(`div.mb-3:has(${selector}) .invalid-feedback`, { state: 'visible', timeout: 5000 }).catch(() => {});
  }

  async isFieldInvalid(selector: string): Promise<boolean> {
    return await this.page.evaluate((sel: string) => {
      const el = document.querySelector(sel) as HTMLInputElement;
      return el && !el.validity.valid;
    }, selector);
  }

  async getValidationMessage(selector: string): Promise<string> {
    return await this.page.evaluate((sel: string) => {
      const el = document.querySelector(sel) as HTMLInputElement;
      return el ? el.validationMessage : '';
    }, selector);
  }


  // Log expected vs actual
  logComparison(testName: string, expected: any, actual: any): void {
    console.log(`[${testName}]`);
    console.log(`Expected: ${JSON.stringify(expected)}`);
    console.log(`  Actual: ${JSON.stringify(actual)}`);
  }
}