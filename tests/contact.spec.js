const { expect, test } = require('@playwright/test');

test('WET validates the required topic and returns focus to the field', async ({ page, context }) => {
  await page.goto('/contact.html');
  const topic = page.getByRole('combobox', { name: /^Topic/ });
  const program = page.getByRole('combobox', { name: 'Program (optional)' });
  const check = page.getByRole('button', { name: 'Check selections' });
  const result = page.getByRole('status');
  await expect(check).toBeEnabled();
  await expect(topic).toHaveAttribute('required', '');
  await expect(program).not.toHaveAttribute('required');

  const readWebStorage = () => page.evaluate(() => [Object.entries(localStorage), Object.entries(sessionStorage)]);
  const storageBeforeChecking = await readWebStorage();
  const requests = [];
  page.on('request', request => requests.push(request.method()));
  await topic.focus();
  await page.keyboard.press('Tab');
  await expect(program).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(check).toBeFocused();
  await page.keyboard.press('Enter');

  const errorSummary = page.locator('#errors-contact-demo');
  await expect(errorSummary).toBeFocused();
  await expect(errorSummary.getByRole('heading', { level: 3 })).toContainText(/error/i);
  expect(await errorSummary.ariaSnapshot()).not.toMatch(/[\uE000-\uF8FF]/u);
  await expect(topic).toHaveAttribute('aria-invalid', 'true');
  await expect(page.locator('label[for="topic"] strong.error')).toContainText(/required/i);
  const fieldErrorLink = errorSummary.getByRole('link', { name: /topic/i });
  await expect(fieldErrorLink).toHaveAttribute('href', '#topic');
  await fieldErrorLink.press('Enter');
  await expect(topic).toBeFocused();

  await topic.selectOption('hours');
  await check.press('Enter');
  await expect(errorSummary).toHaveCount(0);
  await expect(topic).not.toHaveAttribute('aria-invalid', 'true');
  await expect(result).toHaveText('Selections checked locally.');
  await expect(program).toHaveValue('');

  await program.selectOption('digital-skills');
  await expect(result).toBeEmpty();
  await check.press('Enter');
  await expect(result).toHaveText('Selections checked locally.');
  await expect(page).toHaveURL('/contact.html#topic');
  expect(requests).toEqual([]);
  expect(await context.cookies()).toEqual([]);
  expect(await readWebStorage()).toEqual(storageBeforeChecking);
});

test.describe('contact fallback with JavaScript disabled', () => {
  test.use({ javaScriptEnabled: false });

  test('keeps validation unavailable and sends no form requests', async ({ page }) => {
    await page.goto('/contact.html');
    await expect(page.getByText('JavaScript and interactive form validation are needed to check your selections.')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Check selections' })).toBeDisabled();
    const topic = page.getByRole('combobox', { name: /^Topic/ });

    const requests = [];
    page.on('request', request => requests.push(request.method()));
    await topic.selectOption('hours');
    await topic.press('Enter');
    await expect(page).toHaveURL('/contact.html');
    expect(requests).toEqual([]);
  });
});
