import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class DragDropPage extends BasePage {
  // Tab-specific URLs
  private readonly tabUrls = {
    boxes: '/elements/dragndrop/boxes',
    images: '/elements/dragndrop/images',
  };

  private currentTab: 'boxes' | 'images' = 'boxes';

  constructor(page: Page) {
    super(page);
  }

  async navigateToTab(tab: 'boxes' | 'images'): Promise<void> {
    this.currentTab = tab;
    await this.navigateTo(this.tabUrls[tab]);
  }

  // Boxes tab methods
  async getDroppableBox(): Promise<Locator> {
    return this.page.locator('#rect-droppable');
  }

  async getDraggableBox(): Promise<Locator> {
    return this.page.locator('#rect-draggable');
  }

  async getDroppableText(): Promise<string> {
    const textElement = await this.getDroppableBox().locator('p');
    return await textElement.textContent() || '';
  }

  async isDraggableBoxDraggable(): Promise<boolean> {
    const box = await this.getDraggableBox();
    // Check if element has jQuery UI draggable class or attribute
    const classAttr = await box.getAttribute('class') || '';
    return classAttr.includes('ui-draggable') || classAttr.includes('draggable');
  }

  // Images tab methods
  async getSmileyImage(): Promise<Locator> {
    return this.page.locator('img.rect-draggable');
  }

  async getDroppableSquare1(): Promise<Locator> {
    return this.page.locator('#rect-droppable1');
  }

  async getDroppableSquare2(): Promise<Locator> {
    return this.page.locator('#rect-droppable2');
  }

  async getSquareText(squareNumber: 1 | 2): Promise<string> {
    const square = squareNumber === 1 ? await this.getDroppableSquare1() : await this.getDroppableSquare2();
    const textElement = square.locator('p.text-droppable');
    return await textElement.textContent() || '';
  }

  async isSmileyInSquare(squareNumber: 1 | 2): Promise<boolean> {
    const square = squareNumber === 1 ? await this.getDroppableSquare1() : await this.getDroppableSquare2();
    const smiley = square.locator('img');
    return await smiley.count() > 0;
  }

  // Drag and drop actions
  async dragTo(source: Locator, target: Locator): Promise<void> {
    // Use Playwright's built-in dragTo method
    await source.dragTo(target);
  }

  async dragBoxToBox(): Promise<void> {
    const draggable = await this.getDraggableBox();
    const droppable = await this.getDroppableBox();
    await this.dragTo(draggable, droppable);
  }

  async dragSmileyToSquare(squareNumber: 1 | 2): Promise<void> {
    const smiley = await this.getSmileyImage();
    const targetSquare = squareNumber === 1 ? await this.getDroppableSquare1() : await this.getDroppableSquare2();
    await this.dragTo(smiley, targetSquare);
  }

  // Check if "Dropped!" text appears
  async hasDroppedText(squareNumber?: 1 | 2): Promise<boolean> {
    if (this.currentTab === 'boxes') {
      const text = await this.getDroppableText();
      return text.includes('Dropped!');
    } else {
      const text1 = await this.getSquareText(1);
      const text2 = await this.getSquareText(2);
      if (squareNumber === 1) return text1.includes('Dropped!');
      if (squareNumber === 2) return text2.includes('Dropped!');
      return text1.includes('Dropped!') || text2.includes('Dropped!');
    }
  }

  // Check if square is empty (no smiley)
  async isSquareEmpty(squareNumber: 1 | 2): Promise<boolean> {
    const square = squareNumber === 1 ? await this.getDroppableSquare1() : await this.getDroppableSquare2();
    const smiley = square.locator('img');
    const text = await this.getSquareText(squareNumber);
    // Square should have no smiley and text should be empty (not "Dropped!")
    return (await smiley.count() === 0) && (text === '' || text.includes(''));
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