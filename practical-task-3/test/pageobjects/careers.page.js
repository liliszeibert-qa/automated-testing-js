const BasePage = require('./base.page')

class CareersPage extends BasePage {
    get heading() {
        return $('//span[contains(normalize-space(), "Create Your Career")]')
    }

    get searchButton() {
        return $('a.button-body[href*="careers.epam.com/en/jobs"]')
    }
}

module.exports = new CareersPage()
