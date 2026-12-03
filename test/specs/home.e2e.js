import HomePage from '../pageobjects/home.page.js';

// Page 1: Home page (https://www.epam.com)

describe('Home page', () => {
    beforeEach(async () => {
        await HomePage.open();
    });

    // Scenario 1 - checks the page title (no element locator needed)
    it('should have "EPAM" in the page title', async () => {
        await expect(browser).toHaveTitle(expect.stringContaining('EPAM'));
    });

    // Scenario 2 - ID locator (#onetrust-accept-btn-handler) via Page Object
    it('should hide the cookie banner after clicking "Accept"', async () => {
        const acceptButton = HomePage.cookieAcceptButton;

        await acceptButton.waitForDisplayed({ timeout: 10000 });
        await acceptButton.click();

        await expect(acceptButton).not.toBeDisplayed();
    });

    // Scenario 3 - CSS attribute selector (a[href*="..."]) via Page Object
    it('should have a LinkedIn link in the footer', async () => {
        await expect(HomePage.linkedInFooterLink).toExist();
    });
});
