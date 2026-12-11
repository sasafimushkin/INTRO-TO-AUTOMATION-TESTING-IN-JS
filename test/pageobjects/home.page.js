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
     * CSS attribute selector: footer social link matching domain
     * @param {string} domain Domain substring to match in href
     */
    footerSocialLink(domain) {
        return $(`footer a[href*="${domain}"]`);
    }

    /**
     * CSS attribute selector: footer LinkedIn link
     */
    get linkedInFooterLink() {
        return this.footerSocialLink('linkedin.com');
    }

    /**
     * WebdriverIO partial link text selector: header navigation link by text
     * @param {string} linkText Visible text of the link in the header menu
     */
    headerNavLink(linkText) {
        return $('header').$(`a*=${linkText}`);
    }

    /**
     * WebdriverIO partial link text selector: About link in header menu
     */
    get headerAboutLink() {
        return this.headerNavLink('About');
    }

    /**
     * Clicks a link in the header navigation by visible text
     * @param {string} linkText Visible text of the link in the header menu
     */
    async navigateToHeaderLink(linkText) {
        await this.headerNavLink(linkText).click();
    }

    /**
     * Clicks the About link in the header navigation
     */
    async navigateToAbout() {
        await this.navigateToHeaderLink('About');
    }
}

export default new HomePage();
