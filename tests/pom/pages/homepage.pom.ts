import { expect, Locator, Page } from '@playwright/test';
class HomePage {
  readonly page: Page;
  readonly productCards: Locator;
  readonly searchInput: Locator;
  readonly sortSelect: Locator;
  readonly assistantchatbtn: Locator;
  readonly chatwindow: Locator;
  constructor(page: Page) {
    this.page = page;
    this.productCards = page.locator('div.col-md-9 .container a.card');
    this.searchInput = page.locator('#search-query');
    this.sortSelect = page.locator('select[data-test="sort"], select.form-select');
    this.assistantchatbtn = page.locator('button[aria-label="Open chat"]');
    this.chatwindow = page.locator('div[class="chat-window"]');
  }

  async goto() {
    await this.page.goto('/');
    await expect(this.productCards.first()).toBeVisible();
  }

  productCardByName(name: string) {
    return this.page.locator('a.card', {
      has: this.page.locator('h5.card-title', { hasText: name }),
    });
  }

  async productNames() {
    return this.productCards.locator('h5.card-title').allTextContents();
  }

  async productCount() {
    return this.productCards.count();
  }

  async search(term: string) {
    await this.searchInput.fill(term);
    await this.searchInput.press('Enter');
  }

  async sortBy(label: string) {
    await this.sortSelect.selectOption({ label });
  }

  categoryCheckbox(category: string) {
    return this.page.locator('.checkbox label', { hasText: category });
  }

  async selectCategory(category: string) {
    await this.categoryCheckbox(category).click();
    await expect(this.productCards.first()).toBeVisible();
  }

  async getProductPrice(name: string) {
    return this.productCardByName(name).locator('div.card-footer span.text-muted').textContent();
  }

  async isProductOutOfStock(name: string) {
    return (await this.productCardByName(name).locator('text=Out of stock').count()) > 0;
  }

  async clickProduct(name: string) {
    await this.productCardByName(name).click();
  }
  async clickAssistantChatButton() {
    await this.assistantchatbtn.click();
    await expect(this.chatwindow).toBeVisible();
  }
}
export default HomePage;