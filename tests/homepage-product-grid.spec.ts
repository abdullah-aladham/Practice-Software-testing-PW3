// spec: Homepage Product Grid Tests

import { test, expect} from '@playwright/test';
import HomePage from './pom/pages/homepage.pom';

test.describe('Homepage Product Grid - POM', () => {
  test('renders product grid with cards, names, and prices', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const total = await home.productCount();
    expect(total).toBeGreaterThan(0);

    const names = await home.productNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names[0].trim().length).toBeGreaterThan(0);

    const firstProduct = home.productCards.first();
    await expect(firstProduct.locator('h5.card-title')).toBeVisible();
    await expect(firstProduct.locator('div.card-footer span.text-muted')).toBeVisible();
    await expect(firstProduct).toHaveAttribute('href', /\/product\//);
  });

  test('searches products by query and filters grid results', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.search('Pliers');
    const names = await home.productNames();
    expect(names.length).toBeGreaterThan(0);
    names.forEach((name) => expect(name.toLowerCase()).toContain('pliers'));
  });

  test('sorts products by name descending in the grid', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.sortBy('Name (Z - A)');
    const names = await home.productNames();
    const sorted = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(sorted);
  });

  test('filters products by category and updates visible cards', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.selectCategory('Hammer');
    const names = await home.productNames();
    expect(names.length).toBeGreaterThan(0);
    expect(names.some((name) => /hammer/i.test(name))).toBeTruthy();
  });

  test('marks out of stock products in the grid', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const outOfStock = await home.isProductOutOfStock('Long Nose Pliers');
    expect(outOfStock).toBeTruthy();
  });

  test('navigates to product detail page from a product card', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    await home.clickProduct('Combination Pliers');
    await expect(page).toHaveURL(/\/product\//);
    await expect(page.locator('h5.card-title, h1, h2')).toContainText(/Combination Pliers/i);
  });
});
