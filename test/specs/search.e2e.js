import SearchPage from '../pageobjects/search.page.js';

// Page 4: Search results page

describe('Search results page', () => {
    // Scenario 6 - XPath locator with text matching via Page Object
    it('should show results that mention the search word', async () => {
        await SearchPage.open('automation');
        await SearchPage.acceptCookies();

        await expect(browser).toHaveUrl(expect.stringContaining('q=automation'));

        await expect(SearchPage.searchResultLink).toBeDisplayed();
    });

    // Scenario 7 - Form interaction & CSS ID / tag selector via Page Object
    it('should allow searching from the search input field', async () => {
        await SearchPage.open();
        await SearchPage.acceptCookies();

        await SearchPage.searchFor('engineering');

        await expect(browser).toHaveUrl(expect.stringContaining('q=engineering'));
    });
});
