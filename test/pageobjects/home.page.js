import Page from './page.js';

/**
 * Page Object representing the Home Page (https://www.epam.com)
 */
class HomePage extends Page {
    /**
     * Opens the Home page
     */
    async open() {
        await super.open('/');
    }

    /**
     * CSS attribute selector: footer LinkedIn link
     */
    get linkedInFooterLink() {
        return $('footer a[href*="linkedin.com"]');
    }

    /**
     * WebdriverIO partial link text selector: About link in header menu
     */
    get headerAboutLink() {
        return $('header').$('a*=About');
    }

    /**
     * Clicks the About link in the header navigation
     */
    async navigateToAbout() {
        await this.headerAboutLink.click();
    }
}

export default new HomePage();
