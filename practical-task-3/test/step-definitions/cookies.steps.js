const { When, Then } = require('@wdio/cucumber-framework')
const { expect } = require('@wdio/globals')
const homePage = require('../pageobjects/home.page')

Then('the cookie banner should be displayed', async () => {
    await expect(homePage.cookieBanner).toBeDisplayed()
})

When('the user accepts all cookies', async () => {
    await expect(homePage.acceptCookiesButton).toBeDisplayed()
    await expect(homePage.acceptCookiesButton).toBeClickable()
    await homePage.acceptCookiesButton.click()
})

Then('the cookie banner should disappear', async () => {
    await expect(homePage.cookieBanner).not.toBeDisplayed()
})