import { test, expect } from '@playwright/test';
import { IframePage } from '../pages/IframePage';
import { takeAndAttachScreenshot } from '../helpers/takeScreenshot';

test.describe('Iframe Elements Tests', () => {
  let iframePage: IframePage;

  test.beforeEach(async ({ page }) => {
    iframePage = new IframePage(page);
    await iframePage.navigateToIframeTab();
  });

  test('should have an iframe on the page', async ({ page }, testInfo) => {
    const iframe = await iframePage.getIframe();
    const isVisible = await iframe.isVisible();
    
    iframePage.logComparison('Iframe visible', true, isVisible);
    
    await takeAndAttachScreenshot(page, testInfo, 'iframe-visible');
    
    expect(isVisible).toBeTruthy();
  });

  test('should have iframe with src attribute pointing to sample page', async ({ page }, testInfo) => {
    const src = await iframePage.getIframeSrc();
    const expectedSrc = '/elements/iframe/iframe_album';
    
    iframePage.logComparison('Iframe src', expectedSrc, src);
    
    await takeAndAttachScreenshot(page, testInfo, 'iframe-src');
    
    expect(src).toBe(expectedSrc);
  });

  test('should have iframe with height attribute set to 700', async ({ page }, testInfo) => {
    const height = await iframePage.getIframeHeight();
    const expectedHeight = '700';
    
    iframePage.logComparison('Iframe height', expectedHeight, height);
    
    await takeAndAttachScreenshot(page, testInfo, 'iframe-height');
    
    expect(height).toBe(expectedHeight);
  });

  test('should have iframe with class embed-responsive-item', async ({ page }, testInfo) => {
    const iframe = await iframePage.getIframe();
    const classAttr = await iframe.getAttribute('class');
    const expectedClass = 'embed-responsive-item';
    
    iframePage.logComparison('Iframe class', expectedClass, classAttr);
    
    await takeAndAttachScreenshot(page, testInfo, 'iframe-class');
    
    expect(classAttr).toBe(expectedClass);
  });

  test('should show requirements section when toggled', async ({ page }, testInfo) => {
    await iframePage.toggleRequirements();
    const isVisible = await iframePage.isRequirementsVisible();
    
    iframePage.logComparison('Requirements visible', true, isVisible);
    
    await takeAndAttachScreenshot(page, testInfo, 'iframe-requirements');
    
    expect(isVisible).toBeTruthy();
  });
});