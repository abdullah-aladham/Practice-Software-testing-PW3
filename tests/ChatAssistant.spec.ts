import {test, expect} from '@playwright/test';
import HomePage from './pom/pages/homepage.pom';
import ChatAssistantPage from './pom/pages/chatassistant.pom';
test('Chat Assistant button opens the chat window', async ({ page }) => {
    await page.goto('/');
    const Homepage:HomePage = new HomePage(page);
   
    await Homepage.clickAssistantChatButton();
    
});
test('User Clicks on Find a Product button in the chat window', async ({ page }) => {
    await page.goto('/');
    const Homepage:HomePage = new HomePage(page);
    await Homepage.clickAssistantChatButton();
    const ChatAssistant:ChatAssistantPage = new ChatAssistantPage(page);
    await ChatAssistant.ClickFindProductBtn();
    await ChatAssistant.GetFindProductResponseText();
});