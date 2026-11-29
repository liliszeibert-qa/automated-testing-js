const { browser } = require('@wdio/globals')

/**
 * Base page object shared across EPAM page objects.
 */
module.exports = class Page {
    open(path = '') {
        return browser.url(`https://www.epam.com/${path}`)
    }
}
