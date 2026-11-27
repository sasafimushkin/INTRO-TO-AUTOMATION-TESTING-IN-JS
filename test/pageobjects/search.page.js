import Page from './page.js';

/**
 * Page Object representing the Search Page (https://www.epam.com/search)
 */
class SearchPage extends Page {
    /**
     * Opens the Search page (with optional search query parameter)
     * @param {string} query Search query string
     */
    async open(query = '') {
        const path = query ? `/search?q=${encodeURIComponent(query)}` : '/search';
        await super.open(path);
    }

    /**
     * CSS ID selector: Search input field
     */
    get searchInput() {
        return $('#search-input');
    }

    /**
     * CSS ID selector: Search submit button
     */
    get searchSubmitButton() {
        return $('#search-submit');
    }

    /**
     * XPath selector with case-insensitive text matching
     */
    get searchResultLink() {
        return $('//a[contains(translate(text(), "AUTOMATION", "automation"), "automation")]');
    }

    /**
     * Performs a search using the search form
     * @param {string} keyword Keyword to search for
     */
    async searchFor(keyword) {
        await this.searchInput.setValue(keyword);
        await this.searchSubmitButton.click();
    }
}

export default new SearchPage();
