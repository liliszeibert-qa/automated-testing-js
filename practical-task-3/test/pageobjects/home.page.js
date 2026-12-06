const BasePage = require('./base.page')

class HomePage extends BasePage {
    get navigation() {
        return $('nav.top-navigation-ui-23')
    }

    get hero() {
        return $('.slider.section')
    }

    get careersLink() {
        return $('nav.top-navigation-ui-23 a.top-navigation__item-link[href="/careers"]')
    }
    
    getNavigationLink(page) {
        return $(
            `nav.top-navigation-ui-23 a.top-navigation__item-link[href="/${page.toLowerCase()}"]`
        )
    }
    
    get cookieBanner() {
        return $('#onetrust-banner-sdk')
    }

    get acceptCookiesButton() {
        return $('#onetrust-accept-btn-handler')
    }
}

module.exports = new HomePage()