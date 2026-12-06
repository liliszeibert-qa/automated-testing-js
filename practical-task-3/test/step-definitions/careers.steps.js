const { Given, When, Then } = require('@wdio/cucumber-framework')
const { browser, expect } = require('@wdio/globals')
const careersPage = require('../pageobjects/careers.page')

Given('the user opens the Careers page', async () => {
    await careersPage.open('careers')
})

Then('the Careers page heading should be displayed', async () => {
    await expect(careersPage.heading).toBeDisplayed()
    await expect(careersPage.heading).toHaveText('Create\nYour Career')
})

When('the user clicks the job search button', async () => {
    await expect(careersPage.searchButton).toBeDisplayed()
    await expect(careersPage.searchButton).toBeClickable()
    await careersPage.searchButton.click()
})

Then('the job search page should be opened', async () => {
    await browser.waitUntil(
        async () => (await browser.getUrl()).startsWith('https://careers.epam.com/en/jobs'),
        {
            timeout: 15000,
            timeoutMsg: 'The job search page was not opened'
        }
    )
    await expect(browser).toHaveUrl(
        expect.stringContaining('careers.epam.com/en/jobs')
    )
})