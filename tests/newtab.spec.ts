import { test, expect } from '@playwright/test';
import { NewTabPage } from '../pages/NewTabPage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('New Tab Elements Tests', () => {
  let newTabPage: NewTabPage;

  test.beforeEach(async ({ page }) => {
    newTabPage = new NewTabPage(page);
  });

  test.describe('New Tab Link Tab', () => {
    test.beforeEach(async () => {
      await newTabPage.navigateToTab('link');
    });

    test('should have a link with correct href', async ({ page }, testInfo) => {
      const href = await newTabPage.getLinkHref();
      const expectedHref = '/elements/new_tab/new_page';
      
      newTabPage.logComparison('Link href', expectedHref, href);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-link-href');
      
      expect(href).toBe(expectedHref);
    });

    test('should have a link with target="_blank"', async ({ page }, testInfo) => {
      const target = await newTabPage.getLinkTarget();
      const expectedTarget = '_blank';
      
      newTabPage.logComparison('Link target', expectedTarget, target);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-link-target');
      
      expect(target).toBe(expectedTarget);
    });

    test('should have a link with appropriate text', async ({ page }, testInfo) => {
      const linkText = await newTabPage.getLinkText();
      const expectedText = 'New page will be opened on a new tab';
      
      newTabPage.logComparison('Link text', expectedText, linkText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-link-text');
      
      expect(linkText.trim()).toBe(expectedText);
    });

    test('should open new page in a new tab when clicked', async ({ page }, testInfo) => {
      const newPage = await newTabPage.clickLink();
      
      const newPageUrl = await newTabPage.getNewPageUrl(newPage);
      const expectedUrlPart = '/elements/new_tab/new_page';
      
      newTabPage.logComparison('New page URL contains', expectedUrlPart, newPageUrl.includes(expectedUrlPart));
      
      await takeAndAttachScreenshot(newPage, testInfo, 'new-tab-page-opened');
      
      expect(newPageUrl).toContain(expectedUrlPart);
      
      await newTabPage.closeNewPage(newPage);
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await newTabPage.toggleRequirements();
      const isVisible = await newTabPage.isRequirementsVisible();
      
      newTabPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-link-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });

  test.describe('New Tab Button Tab', () => {
    test.beforeEach(async () => {
      await newTabPage.navigateToTab('button');
    });

    test('should have a button with correct href', async ({ page }, testInfo) => {
      const href = await newTabPage.getButtonHref();
      const expectedHref = '/elements/new_tab/new_page';
      
      newTabPage.logComparison('Button href', expectedHref, href);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-button-href');
      
      expect(href).toBe(expectedHref);
    });

    test('should have a button with target="_blank"', async ({ page }, testInfo) => {
      const target = await newTabPage.getButtonTarget();
      const expectedTarget = '_blank';
      
      newTabPage.logComparison('Button target', expectedTarget, target);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-button-target');
      
      expect(target).toBe(expectedTarget);
    });

    test('should have a button with text "Click"', async ({ page }, testInfo) => {
      const buttonText = await newTabPage.getButtonText();
      const expectedText = 'Click';
      
      newTabPage.logComparison('Button text', expectedText, buttonText.trim());
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-button-text');
      
      expect(buttonText.trim()).toBe(expectedText);
    });

    test('should open new page in a new tab when clicked', async ({ page }, testInfo) => {
      const newPage = await newTabPage.clickButton();
      
      const newPageUrl = await newTabPage.getNewPageUrl(newPage);
      const expectedUrlPart = '/elements/new_tab/new_page';
      
      newTabPage.logComparison('New page URL contains', expectedUrlPart, newPageUrl.includes(expectedUrlPart));
      
      await takeAndAttachScreenshot(newPage, testInfo, 'new-tab-button-page-opened');
      
      expect(newPageUrl).toContain(expectedUrlPart);
      
      await newTabPage.closeNewPage(newPage);
    });

    test('should show requirements section when toggled', async ({ page }, testInfo) => {
      await newTabPage.toggleRequirements();
      const isVisible = await newTabPage.isRequirementsVisible();
      
      newTabPage.logComparison('Requirements visible', true, isVisible);
      
      await takeAndAttachScreenshot(page, testInfo, 'new-tab-button-requirements');
      
      expect(isVisible).toBeTruthy();
    });
  });
});