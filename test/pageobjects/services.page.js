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

    /**
     * XPath locator: Service card heading matching title
     * @param {string} title Exact heading text of the service section
     */
    serviceHeading(title) {
        return $(`//section[contains(@class,"services-list")]//h2[normalize-space()="${title}"]`);
    }
}

export default new ServicesPage();
