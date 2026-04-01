import { Page, Locator, Dialog } from '@playwright/test';
import { BasePage } from './BasePage';

export class AlertsPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    alert: '/elements/alert/alert',
    confirm: '/elements/alert/confirm',
    prompt: '/elements/alert/prompt',
  };

  private currentTab: 'alert' | 'confirm' | 'prompt' = 'alert';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'alert' | 'confirm' | 'prompt'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Click button locator
  async getClickButton(): Promise<Locator> {
    return this.page.locator('a.a-button');
  }

  async clickButton(): Promise<void> {
    await (await this.getClickButton()).click();
  }

  // Handle dialog based on current tab
  async handleDialog(options: {
    accept?: boolean;
    text?: string;
  } = {}): Promise<void> {
    const { accept = true, text } = options;
    
    this.page.on('dialog', async (dialog: Dialog) => {
      console.log(`[Dialog] Type: ${dialog.type()}, Message: ${dialog.message()}`);
      
      if (text && dialog.type() === 'prompt') {
        await dialog.accept(text);
      } else if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  // For alert box: just accept
  async handleAlert(): Promise<void> {
    this.page.on('dialog', async (dialog: Dialog) => {
      console.log(`[Alert] Message: ${dialog.message()}`);
      await dialog.accept();
    });
  }

  // For confirmation box: accept or dismiss
  async handleConfirmation(accept: boolean = true): Promise<void> {
    this.page.on('dialog', async (dialog: Dialog) => {
      console.log(`[Confirmation] Message: ${dialog.message()}`);
      if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  // For prompt box: enter text and accept, or dismiss
  async handlePrompt(text: string | null = null): Promise<void> {
    this.page.on('dialog', async (dialog: Dialog) => {
      console.log(`[Prompt] Message: ${dialog.message()}`);
      if (text === null) {
        await dialog.dismiss();
      } else {
        await dialog.accept(text);
      }
    });
  }

  // Get result text after dialog
  async getResultText(): Promise<string> {
    const resultLoc = this.page.locator('#result-text');
    if (await resultLoc.count() > 0) {
      return await resultLoc.textContent() || '';
    }
    return '';
  }

  async getResultHeadText(): Promise<string> {
    const resultHead = this.page.locator('#result-head');
    if (await resultHead.count() > 0) {
      return await resultHead.textContent() || '';
    }
    return '';
  }

  async isResultVisible(): Promise<boolean> {
    return await this.page.locator('#result').isVisible();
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