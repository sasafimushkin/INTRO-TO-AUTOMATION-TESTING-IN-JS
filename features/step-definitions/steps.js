import { Given, When, Then } from '@wdio/cucumber-framework';
import HomePage from '../../test/pageobjects/home.page.js';
import ServicesPage from '../../test/pageobjects/services.page.js';
import SearchPage from '../../test/pageobjects/search.page.js';

// --- Given Steps ---

Given('I open the Home page', async () => {
    await HomePage.open();
});

Given('I open the Services page', async () => {
    await ServicesPage.open();
});

Given('I open the Search page', async () => {
    await SearchPage.open();
});

Given('I open the Search page with query {string}', async (query) => {
    await SearchPage.open(query);
});

Given('I accept cookies if present', async () => {
    await HomePage.acceptCookies();
});

// --- When Steps ---

When('I click the Accept cookies button', async () => {
    await HomePage.cookieAcceptButton.waitForDisplayed({ timeout: 10000 });
    await HomePage.cookieAcceptButton.click();
});

When('I click on the About link in the header navigation', async () => {
    await HomePage.navigateToAbout();
});

When('I click on the {string} link in the header navigation', async (linkText) => {
    await HomePage.navigateToHeaderLink(linkText);
});

When('I enter {string} into the search input and submit', async (keyword) => {
    await SearchPage.searchFor(keyword);
});

// --- Then Steps ---

Then('the page title should contain {string}', async (expectedTitle) => {
    await expect(browser).toHaveTitle(expect.stringContaining(expectedTitle));
});

Then('the cookie banner should not be displayed', async () => {
    await expect(HomePage.cookieAcceptButton).not.toBeDisplayed();
});

Then('the LinkedIn link should exist in the footer', async () => {
    await expect(HomePage.linkedInFooterLink).toExist();
});

Then('the {string} link with href containing {string} should exist in the footer', async (_social, domain) => {
    await expect(HomePage.footerSocialLink(domain)).toExist();
});

Then('I should be navigated to the {string} page', async (expectedPath) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedPath));
});

Then('the Services page URL should contain {string}', async (expectedPath) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedPath));
});

Then('the main services heading should be displayed', async () => {
    await expect(ServicesPage.heading).toBeDisplayed();
});

Then('the service section {string} should be displayed', async (serviceTitle) => {
    await expect(ServicesPage.serviceHeading(serviceTitle)).toBeDisplayed();
});

Then('the search results page URL should contain {string}', async (expectedParam) => {
    await expect(browser).toHaveUrl(expect.stringContaining(expectedParam));
});

Then('the search result link for {string} should be displayed', async (_keyword) => {
    await expect(SearchPage.searchResultLink).toBeDisplayed();
});
