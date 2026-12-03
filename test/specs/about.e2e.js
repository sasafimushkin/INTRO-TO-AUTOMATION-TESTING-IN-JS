import HomePage from '../pageobjects/home.page.js';

// Page 2: About page (opened by clicking the header menu)

describe('About page', () => {
    // Scenario 4 - WebdriverIO partial link text selector (a*=text) via Page Object
    it('should open the About page from the header menu', async () => {
        await HomePage.open();
        await HomePage.acceptCookies();

        await HomePage.navigateToAbout();

        await expect(browser).toHaveUrl(expect.stringContaining('/about'));
    });
});
