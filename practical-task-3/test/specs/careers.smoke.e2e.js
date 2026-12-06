describe('EPAM Job Search page smoke test', () => {
    
    before(async () => {
        await browser.url('https://careers.epam.com/en/jobs')

        await browser.waitUntil(
            async () => {
                const title = await browser.getTitle()
                return !title.toLowerCase().includes('just a moment')
            },
            {
                timeout: 30000,
                interval: 1000,
                timeoutMsg: 'Cloudflare challenge was not resolved on Job Search page'
            }
        )
    })
    
    it('should successfully load the Job Search page', async () => {
        await browser.url('https://careers.epam.com/en/jobs')

        await browser.waitUntil(
            async () => (await browser.getUrl()).startsWith('https://careers.epam.com/en/jobs'),
            {
                timeout: 30000,
                timeoutMsg: 'Job Search page was not loaded'
            }
        )

        await expect(browser).toHaveUrl(
            expect.stringContaining('careers.epam.com/en/jobs')
        )
    })

})