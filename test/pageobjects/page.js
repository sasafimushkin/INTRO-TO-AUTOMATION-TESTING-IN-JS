/**
 * Base Page Object containing common methods and selectors
 * shared across all pages.
 */
export default class Page {
    /**
     * Navigates to a path relative to the baseUrl
     * @param {string} path Path to open, defaults to '/'
     */
    async open(path = '/') {
        await browser.url(path);
    }

    /**
     * Getter for the Cookie Accept button (ID locator strategy)
     */
    get cookieAcceptButton() {
        return $('#onetrust-accept-btn-handler');
    }

    /**
     * Closes the cookie consent banner if it appears.
     */
    async acceptCookies() {
        try {
            await this.cookieAcceptButton.waitForClickable({ timeout: 5000 });
            await this.cookieAcceptButton.click();
            await this.cookieAcceptButton.waitForDisplayed({ reverse: true, timeout: 5000 });
        } catch {
            // Cookie banner did not appear or was already accepted
        }
    }
}
