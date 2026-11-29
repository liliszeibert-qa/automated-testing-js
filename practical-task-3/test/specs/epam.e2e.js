
const { expect } = require('@wdio/globals')

describe('EPAM website tests', () => {

    // Test 1: Homepage loading
    it('should successfully load the EPAM homepage', async () => {
    await browser.url('/')

    const logo = $('img.header__logo:nth-child(3)')

    await expect(browser).toHaveUrl('https://www.epam.com/')
    await expect(logo).toBeDisplayed()
    })

    // Test 2: Navigate from Homepage to Careers
    it('should navigate to the Careers page from the homepage', async () => {
    await browser.url('/')

    const careersLink = $('li.top-navigation__item:nth-child(5) a')

    await expect(careersLink).toBeDisplayed()
    await expect(careersLink).toBeClickable()
    await careersLink.click()

    await expect(browser).toHaveUrlContaining('/careers')
    })

    // Test 3: Careers page content
    it('should display the main heading on the Careers page', async () => {
    await browser.url('/careers')

    const heading = $('//span[contains(normalize-space(), "Create")]')

    await expect(heading).toBeDisplayed()
    await expect(heading).toHaveText('Create\nYour Career')
    })
    
    // Test 4: Job Search navigation
    it('should navigate to the job search page after clicking the button', async () => {
    await browser.url('/careers')

    const searchButton = $('a.button-body[href*="careers.epam.com/en/jobs"]')
    await searchButton.click()

    await browser.waitUntil(
        async () => (await browser.getUrl()).startsWith('https://careers.epam.com/en/jobs'),
        {
            timeout: 15000,
            timeoutMsg: 'The job search page was not opened'
        }
    )

    await expect(browser).toHaveUrlContaining('careers.epam.com/en/jobs')
    })

   // Test 5: Cookie consent
    it('should display the cookie banner and accept all cookies', async () => {
    await browser.url('/')

    const cookieBanner = $('#onetrust-banner-sdk')
    const acceptButton = $('#onetrust-accept-btn-handler')

    // Verify that the cookie banner is displayed
    await expect(cookieBanner).toBeDisplayed()

    // Verify that the Accept All button is displayed
    await expect(acceptButton).toBeDisplayed()
    await expect(acceptButton).toBeClickable()

    // Accept all cookies
    await acceptButton.click()

    // Verify that the cookie banner disappears
    await expect(cookieBanner).not.toBeDisplayed()
    })

})
