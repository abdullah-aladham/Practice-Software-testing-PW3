import {test, expect} from '@playwright/test';
import HomePage from './pom/pages/homepage.pom';
import ChatAssistantPage from './pom/pages/chatassistant.pom';
import ChatAssistantFixtures from './fixtures/chatAssistant.fixtures.json';

test.only('Chat Assistant button opens the chat window', async ({ page }) => {
    await page.goto('/');
    const Homepage:HomePage = new HomePage(page);
   
    await Homepage.clickAssistantChatButton();
    
});
test.only('Pass:User Chooses First Product on Find a Product button in the chat window', async ({ page }) => {
    await page.goto('/');
    const Homepage:HomePage = new HomePage(page);
    await Homepage.clickAssistantChatButton();
    const ChatAssistant:ChatAssistantPage = new ChatAssistantPage(page);
    await ChatAssistant.ClickFindProductBtn();
    await ChatAssistant.GetFindProductResponseText();
    await ChatAssistant.EnterMessageInInputField(ChatAssistantFixtures.ValidProduct.name);
    await ChatAssistant.AssertUserMessageInChatWindow(ChatAssistantFixtures.ValidProduct.name);
    await ChatAssistant.WaitForMessageContentFinish();
    await ChatAssistant.ChooseFirstProductFromSearchResults();
});
test('Fail:User Enters Invalid Product Name and Ends The Chat by clicking Return to Menu', async ({ page }) => {
    await page.goto('/');
    const Homepage:HomePage = new HomePage(page);
    await Homepage.clickAssistantChatButton();
    const ChatAssistant:ChatAssistantPage = new ChatAssistantPage(page);
    await ChatAssistant.ClickFindProductBtn();
    await ChatAssistant.GetFindProductResponseText();
    await ChatAssistant.EnterMessageInInputField(ChatAssistantFixtures.InvalidProduct.name);
    await ChatAssistant.AssertUserMessageInChatWindow(ChatAssistantFixtures.InvalidProduct.name);
    await ChatAssistant.CheckBackToMenuBtn();
    await ChatAssistant.WelcomeMessageIsVisible();
});