import ServicesPage from '../pageobjects/services.page.js';

// Page 3: Services page (https://www.epam.com/services)

describe('Services page', () => {
    // Scenario 5 - XPath locator via Page Object
    it('should show a main heading on the Services page', async () => {
        await ServicesPage.open();
        await ServicesPage.acceptCookies();

        await expect(browser).toHaveUrl(expect.stringContaining('/services'));

        await expect(ServicesPage.heading).toBeDisplayed();
    });
});
