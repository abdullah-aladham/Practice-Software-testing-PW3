import { expect, Page } from "@playwright/test";

class ChatAssistantPage {
  readonly page: Page;
    elements={
        chatWindow:()=>this.page.locator('div[class="chat-window"]'),
        FindProductBtn:()=>this.page.locator('button[data-test="chat-action-find-product"]'),
        OrderAProductBtn:()=>this.page.locator('button[data-test="chat-action-order-product"]'),
        CheckoutBtn:()=>this.page.locator('button[data-test="chat-action-start-checkout"]'),
        CreateSupportTicketBtn:()=>this.page.locator('button[data-test="chat-action-support-ticket"]'),
        CloseChatBtn:()=>this.page.locator('button[aria-label="Close chat"]'),
        FindProductResponse:()=>this.page.locator('div[class="message-content"]'),
        BackToMenuBtn:()=>this.page.locator('button[data-test="chat-action-back-to-menu"]'),
        MsgInputField:()=>this.page.locator('input[name="userInput"]'),
    }
    constructor(page: Page) {
        this.page = page;
    }
    async ClickFindProductBtn() {
        await this.elements.FindProductBtn().click();
    }
    async ClickOrderAProductBtn() {
        await this.elements.OrderAProductBtn().click();
    }
    async ClickCheckoutBtn() {
        await this.elements.CheckoutBtn().click();
    }
    async ClickCreateSupportTicketBtn() {
        await this.elements.CreateSupportTicketBtn().click();
    }
    async ClickCloseChatBtn() {
        await this.elements.CloseChatBtn().click();
    }
    async GetFindProductResponseText() {
         await expect(this.elements.FindProductResponse()).toHaveText(' What product are you looking for? ');
        await expect(this.elements.BackToMenuBtn()).toBeVisible();
    }
    async CheckBackToMenuBtn() {
        await expect(this.elements.BackToMenuBtn()).toBeVisible();
    }
    async ClickBackToMenuBtn() {
        await this.elements.BackToMenuBtn().click();
    }
    async EnterMessageInInputField(message: string) {
        await this.elements.MsgInputField().fill(message);
        await this.elements.MsgInputField().press('Enter');
    }
}
export default ChatAssistantPage;