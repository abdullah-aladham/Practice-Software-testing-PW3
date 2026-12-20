import { expect, Page } from "@playwright/test";

class ChatAssistantPage {
  readonly page: Page;
    elements={
        chatWindow:()=>this.page.locator('div[class="chat-window"]'),
        WelcomeMessage:()=>this.page.getByText('Hi! How can I help you today?'),
        FindProductBtn:()=>this.page.locator('button[data-test="chat-action-find-product"]'),
        OrderAProductBtn:()=>this.page.locator('button[data-test="chat-action-order-product"]'),
        CheckoutBtn:()=>this.page.locator('button[data-test="chat-action-start-checkout"]'),
        CreateSupportTicketBtn:()=>this.page.locator('button[data-test="chat-action-support-ticket"]'),
        CloseChatBtn:()=>this.page.locator('button[aria-label="Close chat"]'),
        FindProductResponse:()=>this.page.locator('div[class="message-content"]').last(),
        BackToMenuBtn:()=>this.page.locator('button[data-test="chat-action-back-to-menu"]'),
        MsgInputField:()=>this.page.locator('input[name="userInput"]'),
        MsgContentLoading:()=>this.page.locator('div[class="message-content loading"]'),
        FirstProductFromSearchResults:()=>this.page.locator('[data-test="chat-product"]').first()
    }
    constructor(page: Page) {
        this.page = page;
    }
    async WelcomeMessageIsVisible() {
        await expect(this.elements.WelcomeMessage()).toBeVisible();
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
         await expect(this.elements.FindProductResponse()).toBeVisible();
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
    async AssertUserMessageInChatWindow(message: string) {
        await expect(this.elements.chatWindow().locator(`div[class="chat-message user-message"]:has-text("${message}")`)).toBeVisible();
    }
    async ChooseFirstProductFromSearchResults() {
        await expect(this.elements.FirstProductFromSearchResults()).toBeVisible();
        await this.elements.FirstProductFromSearchResults().click();
    }
    async WaitForMessageContentFinish() {
        await expect(this.elements.MsgContentLoading()).not.toBeVisible()
    }
}
export default ChatAssistantPage;