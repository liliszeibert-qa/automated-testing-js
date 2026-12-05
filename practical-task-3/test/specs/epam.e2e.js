describe('EPAM website tests', () => {

    // Test 1: Homepage loading
    it('should successfully load the EPAM homepage', async () => {
    await browser.url('/')

    const logo = $('img.header__logo-light')
    const hero = $('.slider.section')

    await expect(browser).toHaveUrl('https://www.epam.com/')
    await expect(logo).toBeDisplayed()
    await expect(hero).toBeDisplayed()
    })

    // Test 2: Navigate from Homepage to Careers
    it('should navigate to the Careers page from the homepage', async () => {
    await browser.url('/')

    const navigation = $('nav.top-navigation-ui-23')
    const careersLink = $('nav.top-navigation-ui-23 a.top-navigation__item-link[href="/careers"]')

    await expect(navigation).toBeDisplayed()
    await expect(careersLink).toBeDisplayed()
    await expect(careersLink).toBeClickable()
    await careersLink.click()

    await expect(browser).toHaveUrl(expect.stringContaining('/careers'))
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
    
    await expect(searchButton).toBeDisplayed()
    await expect(searchButton).toBeClickable()

    await searchButton.click()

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
    await browser.url('/')

    const cookieBanner = $('#onetrust-banner-sdk')
    const acceptButton = $('#onetrust-accept-btn-handler')

    await expect(cookieBanner).toBeDisplayed()

    await expect(acceptButton).toBeDisplayed()
    await expect(acceptButton).toBeClickable()

    await acceptButton.click()

    // verify that the cookie banner disappears
    await expect(cookieBanner).not.toBeDisplayed()
    })

})
