const homePage = require('../pageobjects/home.page')
const careersPage = require('../pageobjects/careers.page')
const allureReporter = require('@wdio/allure-reporter')

describe('EPAM website tests', () => {

    before(async function () {
        await homePage.open()
    
        let cloudflareDetected = false
    
        await browser.waitUntil(
            async () => {
                const title = await browser.getTitle()
                const pageText = await $('body').getText()
    
                cloudflareDetected =
                    title.toLowerCase().includes('just a moment') ||
                    pageText.includes('Performing security verification') ||
                    pageText.includes('Verify you are human')
    
                const homepageLoaded = await homePage.navigation.isDisplayed()
    
                return cloudflareDetected || homepageLoaded
            },
            { timeout: 30000 }
        )
    
        if (cloudflareDetected) {
            const message = 'Tests skipped because Cloudflare security verification was detected. This is an environment restriction, not a test failure.'
        
            console.warn(message)
            allureReporter.addDescription(message)
        
            this.skip()
        }
    })

    // Test 1: Homepage loading
    it('should successfully load the EPAM homepage', async () => {
    await homePage.open()

    await browser.waitUntil(
        async () => await homePage.navigation.isDisplayed(),
        {
            timeout: 30000,
            timeoutMsg: 'Homepage navigation was not displayed'
        }
    )

    await expect(browser).toHaveUrl('https://www.epam.com/')
    await expect(homePage.navigation).toBeDisplayed()
    await expect(homePage.hero).toBeDisplayed()
    })

    // Test 2: Navigate from Homepage to Careers
    it('should navigate to the Careers page from the homepage', async () => {
    await homePage.open()

    await expect(homePage.careersLink).toBeDisplayed()
    await expect(homePage.careersLink).toBeClickable()
    
    await homePage.careersLink.click()

    await expect(browser).toHaveUrl(expect.stringContaining('/careers'))
    })

    // Test 3: Careers page content
    it('should display the main heading on the Careers page', async () => {
    await careersPage.open('careers')

    await expect(careersPage.heading).toBeDisplayed()
    await expect(careersPage.heading).toHaveText('Create\nYour Career')
    })
    
    // Test 4: Job Search navigation
    it('should navigate to the job search page after clicking the button', async () => {
    await careersPage.open('careers')
    
    await expect(careersPage.searchButton).toBeDisplayed()
    await expect(careersPage.searchButton).toBeClickable()

    await careersPage.searchButton.click()

    await browser.waitUntil(
        async () => (await browser.getUrl()).startsWith('https://careers.epam.com/en/jobs'),
        {
            timeout: 15000,
            timeoutMsg: 'The job search page was not opened'
        }
    )

    await expect(browser).toHaveUrl(expect.stringContaining('careers.epam.com/en/jobs'))
    })

   // Test 5: Cookie consent
    it('should display the cookie banner and accept all cookies', async () => {
    await homePage.open()

    await expect(homePage.cookieBanner).toBeDisplayed()

    await expect(homePage.acceptCookiesButton).toBeDisplayed()
    await expect(homePage.acceptCookiesButton).toBeClickable()

    await homePage.acceptCookiesButton.click()

    // verify that the cookie banner disappears
    await expect(homePage.cookieBanner).not.toBeDisplayed()
    })

})
