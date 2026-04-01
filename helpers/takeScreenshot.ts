import { Page, Locator, TestInfo } from '@playwright/test';
import { SCRSHT_DELAY } from '../playwright.config';

// Take page screenshot
//    await takeAndAttachScreenshot(page, testInfo, 'homepage');    
// Take element screenshot
//    await takeAndAttachScreenshot(headerElements.cartCount, testInfo, 'cart-count');   
// Take full page screenshot
//    await takeAndAttachScreenshot(page, testInfo, 'full-page', { fullPage: true });


export async function takeAndAttachScreenshot(
        pageOrLocator: Page | Locator,
        testInfo: TestInfo,
        screenshotName: string,
        options?: { fullPage?: boolean; delay?: number }
    ) {
    const delayMs = options?.delay ?? SCRSHT_DELAY;
    if (delayMs > 0) {
        await new Promise(resolve => setTimeout(resolve, delayMs));
    }
    
    const screenshotPath = testInfo.outputPath(`${screenshotName}.png`);
    await pageOrLocator.screenshot({ 
        path: screenshotPath, 
        fullPage: options?.fullPage ?? false 
    });
    
    await testInfo.attach(screenshotName, {
        path: screenshotPath,
        contentType: 'image/png',
    });
}
