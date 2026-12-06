const { browser } = require('@wdio/globals')

// Base page object shared across EPAM page objects.
module.exports = class BasePage {
    async open(path = '') {
        await browser.url(`https://www.epam.com/${path}`)
    }
}
