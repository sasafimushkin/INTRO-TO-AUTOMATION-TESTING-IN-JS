import Page from './page.js';

/**
 * Page Object representing the About Page (https://www.epam.com/about)
 */
class AboutPage extends Page {
    /**
     * Opens the About page
     */
    async open() {
        await super.open('/about');
    }

    /**
     * XPath selector: Main heading
     */
    get heading() {
        return $('//h1[normalize-space()]');
    }
}

export default new AboutPage();
