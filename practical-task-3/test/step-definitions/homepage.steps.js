const { Given, Then } = require('@wdio/cucumber-framework')
const { expect } = require('@wdio/globals')
const homePage = require('../pageobjects/home.page')

Given('the user opens the EPAM homepage', async () => {
    await homePage.open()
})

Then('the homepage navigation should be displayed', async () => {
    await expect(homePage.navigation).toBeDisplayed()
})

Then('the homepage hero section should be displayed', async () => {
    await expect(homePage.hero).toBeDisplayed()
})