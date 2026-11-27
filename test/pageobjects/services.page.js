import Page from './page.js';

/**
 * Page Object representing the Services Page (https://www.epam.com/services)
 */
class ServicesPage extends Page {
    /**
     * Opens the Services page
     */
    async open() {
        await super.open('/services');
    }

    /**
     * XPath locator: Main heading element on the services page
     */
    get heading() {
        return $('//h1[normalize-space()]');
    }
}

export default new ServicesPage();
