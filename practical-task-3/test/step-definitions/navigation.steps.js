const { Given, When, Then } = require('@wdio/cucumber-framework')
const { browser, expect } = require('@wdio/globals')
const homePage = require('../pageobjects/home.page')

Given('the user is on the EPAM homepage', async () => {
    await homePage.open()
    await expect(homePage.navigation).toBeDisplayed()
})

When('the user navigates to {string}', async (page) => {
    const navigationLink = homePage.getNavigationLink(page)

    await expect(navigationLink).toBeDisplayed()
    await expect(navigationLink).toBeClickable()
    await navigationLink.click()
})

Then('the page URL should contain {string}', async (expectedUrl) => {
    await browser.waitUntil(
        async () => (await browser.getUrl()).includes(expectedUrl),
        {
            timeout: 15000,
            timeoutMsg: `The expected URL fragment "${expectedUrl}" was not found`
        }
    )

    await expect(browser).toHaveUrl(expect.stringContaining(expectedUrl))
})