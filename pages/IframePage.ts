import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class IframePage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    iframe: '/elements/iframe/iframe_page',
  };

  constructor(page: Page) {
    super(page);
  }

  async navigateToIframeTab(): Promise<void> {
    await this.navigateTo(this.tabUrls.iframe);
  }

  async getIframe(): Promise<Locator> {
    return this.page.locator('iframe.embed-responsive-item');
  }

  async getIframeSrc(): Promise<string> {
    const iframe = await this.getIframe();
    return await iframe.getAttribute('src') || '';
  }

  async getIframeHeight(): Promise<string> {
    const iframe = await this.getIframe();
    return await iframe.getAttribute('height') || '';
  }

  async isIframeVisible(): Promise<boolean> {
    const iframe = await this.getIframe();
    return await iframe.isVisible();
  }

  async switchToIframe(): Promise<void> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      // Switch context to iframe
      await frame.waitForLoadState('domcontentloaded');
    }
  }

  async waitForIframeLoad(): Promise<void> {
    const iframe = await this.getIframe();
    await expect(iframe).toBeVisible();
    // Wait for the iframe to load its content
    await this.page.waitForLoadState('networkidle');
    // Additional wait for frame content
    const frame = await iframe.contentFrame();
    if (frame) {
      await frame.waitForLoadState('domcontentloaded');
    }
  }

  async getIframeContent(): Promise<string> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      return await frame.textContent('body') || '';
    }
    return '';
  }

  async getIframeTitle(): Promise<string> {
    const iframe = await this.getIframe();
    const frame = await iframe.contentFrame();
    if (frame) {
      return await frame.title() || '';
    }
    return '';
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