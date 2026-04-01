import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class NewTabPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    link: '/elements/new_tab/link',
    button: '/elements/new_tab/button',
  };

  private currentTab: 'link' | 'button' = 'link';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'link' | 'button'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Link methods
  async getLink(): Promise<Locator> {
    return this.page.locator('#new-page-link');
  }

  async getLinkText(): Promise<string> {
    const link = await this.getLink();
    return await link.textContent() || '';
  }

  async getLinkHref(): Promise<string> {
    const link = await this.getLink();
    return await link.getAttribute('href') || '';
  }

  async getLinkTarget(): Promise<string> {
    const link = await this.getLink();
    return await link.getAttribute('target') || '';
  }

  async clickLink(): Promise<Page> {
    // Wait for popup (new tab)
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      (await this.getLink()).click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }

  // Button methods
  async getButton(): Promise<Locator> {
    return this.page.locator('#new-page-button');
  }

  async getButtonText(): Promise<string> {
    const button = await this.getButton();
    return await button.textContent() || '';
  }

  async getButtonHref(): Promise<string> {
    const button = await this.getButton();
    return await button.getAttribute('href') || '';
  }

  async getButtonTarget(): Promise<string> {
    const button = await this.getButton();
    return await button.getAttribute('target') || '';
  }

  async clickButton(): Promise<Page> {
    // Wait for popup (new tab)
    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page'),
      (await this.getButton()).click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    return newPage;
  }

  // New page verification
  async getNewPageUrl(newPage: Page): Promise<string> {
    return newPage.url();
  }

  async getNewPageTitle(newPage: Page): Promise<string> {
    return await newPage.title();
  }

  async getNewPageContent(newPage: Page): Promise<string> {
    return await newPage.textContent('body') || '';
  }

  async closeNewPage(newPage: Page): Promise<void> {
    await newPage.close();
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