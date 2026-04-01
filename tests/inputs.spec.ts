import { test, expect } from '@playwright/test';
import { InputPage } from '../pages/InputPage';

test.describe('Input Elements Tests', () => {
  let inputPage: InputPage;

  test.beforeEach(async ({ page }) => {
    inputPage = new InputPage(page);
  });

  test.describe('Text Input Tab', () => {
    test.beforeEach(async () => {
      await inputPage.navigateToTab('text');
    });

    test('should have required field', async () => {
      const isRequired = await inputPage.isInputRequired();
      expect(isRequired).toBeTruthy();
    });

    test('should accept valid text (letters, numbers, underscores, hyphens)', async () => {
      const validText = 'test_123-abc';
      await inputPage.fillInput(validText);
      const value = await inputPage.getInputValue();
      expect(value).toBe(validText);
    });

    test('should reject text shorter than min length (1 char)', async () => {
      await inputPage.fillInput('a');
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('2 or more characters');
    });

    test('should reject text longer than max length (26 chars)', async () => {
      const longText = 'a'.repeat(26);
      await inputPage.fillInput(longText);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('no more than 25 characters');
    });

    test('should accept text at min boundary (2 chars)', async () => {
      const minText = 'ab';
      await inputPage.fillInput(minText);
      const value = await inputPage.getInputValue();
      expect(value).toBe(minText);
    });

    test('should accept text at max boundary (25 chars)', async () => {
      const maxText = 'a'.repeat(25);
      await inputPage.fillInput(maxText);
      const value = await inputPage.getInputValue();
      expect(value).toBe(maxText);
    });

    test('should reject invalid characters (space, special chars)', async () => {
      const invalidText = 'test @#$';
      await inputPage.fillInput(invalidText);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('valid string consisting of letters, numbers, underscores or hyphens');
    });

    test('should submit form by pressing Enter and display text', async ({ page }) => {
      const text = 'submitTest';
      await inputPage.fillInput(text);
      await inputPage.submitFormByEnter();
      // Wait for possible page reload/update
      await page.waitForTimeout(500);
      // The entered text should appear somewhere on the page
      await expect(page.locator(`text=${text}`)).toBeVisible();
    });

    test('should show requirements section when toggled', async () => {
      await inputPage.toggleRequirements();
      const isVisible = await inputPage.isRequirementsVisible();
      expect(isVisible).toBeTruthy();
    });

    test('should have placeholder "Submit me"', async () => {
      const placeholder = await inputPage.getPlaceholder();
      expect(placeholder).toBe('Submit me');
    });

    test('should have input type text', async () => {
      const type = await inputPage.getInputType();
      expect(type).toBe('text');
    });
  });

  test.describe('Email Input Tab', () => {
    test.beforeEach(async () => {
      await inputPage.navigateToTab('email');
    });

    test('should accept valid email address', async () => {
      const validEmail = 'user@example.com';
      await inputPage.fillInput(validEmail);
      const value = await inputPage.getInputValue();
      expect(value).toBe(validEmail);
    });

    test('should accept email with localhost domain', async () => {
      const localhostEmail = 'user@localhost';
      await inputPage.fillInput(localhostEmail);
      const value = await inputPage.getInputValue();
      expect(value).toBe(localhostEmail);
    });

    test('should reject invalid email format', async () => {
      const invalidEmail = 'invalid-email';
      await inputPage.fillInput(invalidEmail);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('valid email');
    });

    test('should submit email by pressing Enter', async ({ page }) => {
      const email = 'test@qa-practice.com';
      await inputPage.fillInput(email);
      await inputPage.submitFormByEnter();
      await page.waitForTimeout(500);
      await expect(page.locator(`text=${email}`)).toBeVisible();
    });

    test('should have placeholder "Submit me"', async () => {
      const placeholder = await inputPage.getPlaceholder();
      expect(placeholder).toBe('Submit me');
    });

    test('should have input type text (not email)', async () => {
      const type = await inputPage.getInputType();
      expect(type).toBe('text');
    });

    test('should be required field', async () => {
      const isRequired = await inputPage.isInputRequired();
      expect(isRequired).toBeTruthy();
    });
  });

  test.describe('Password Input Tab', () => {
    test.beforeEach(async () => {
      await inputPage.navigateToTab('password');
    });

    test('should accept valid password with all requirements', async () => {
      const validPassword = 'Password123!';
      await inputPage.fillInput(validPassword);
      const value = await inputPage.getInputValue();
      expect(value).toBe(validPassword);
    });

    test('should reject password shorter than 8 characters', async () => {
      const shortPassword = 'Pass1!';
      await inputPage.fillInput(shortPassword);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('Low password complexity');
    });

    test('should reject password without uppercase letter', async () => {
      const noUpper = 'password123!';
      await inputPage.fillInput(noUpper);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('Low password complexity');
    });

    test('should reject password without lowercase letter', async () => {
      const noLower = 'PASSWORD123!';
      await inputPage.fillInput(noLower);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('Low password complexity');
    });

    test('should reject password without digit', async () => {
      const noDigit = 'Password!';
      await inputPage.fillInput(noDigit);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('Low password complexity');
    });

    test('should reject password without special character', async () => {
      const noSpecial = 'Password123';
      await inputPage.fillInput(noSpecial);
      await inputPage.submitAndWaitForError();
      const hasErrorClass = await inputPage.hasInvalidClass();
      expect(hasErrorClass).toBeTruthy();
      const errorMessage = await inputPage.getErrorMessage();
      expect(errorMessage).toContain('Low password complexity');
    });

    test('should submit password by pressing Enter', async ({ page }) => {
      const password = 'TestPass123!';
      await inputPage.fillInput(password);
      await inputPage.submitFormByEnter();
      await page.waitForTimeout(500);
      await expect(page.locator(`text=${password}`)).toBeVisible();
    });

    test('should have password field masked', async () => {
      const type = await inputPage.getInputType();
      expect(type).toBe('password');
    });

    test('should be required field', async () => {
      const isRequired = await inputPage.isInputRequired();
      expect(isRequired).toBeTruthy();
    });

    test('should have placeholder "Submit me"', async () => {
      const placeholder = await inputPage.getPlaceholder();
      expect(placeholder).toBe('Submit me');
    });
  });
});