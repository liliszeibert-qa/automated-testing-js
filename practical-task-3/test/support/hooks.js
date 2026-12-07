const { Before, After } = require('@wdio/cucumber-framework')
const { browser } = require('@wdio/globals')
const homePage = require('../pageobjects/home.page')
const allureReporter = require('@wdio/allure-reporter')

let cloudflareCheckDone = false
let cloudflareDetected = false

Before(async function () {
    // The Cloudflare check runs only once per worker.
    if (!cloudflareCheckDone) {
        cloudflareCheckDone = true

        await homePage.open()

        await browser.waitUntil(
            async () => {
                const title = await browser.getTitle()
                const pageText = await $('body').getText()

                cloudflareDetected =
                    title.toLowerCase().includes('just a moment') ||
                    pageText.includes('Performing security verification') ||
                    pageText.includes('Verify you are human')

                return cloudflareDetected ||
                    await homePage.navigation.isDisplayed()
            },
            {
                timeout: 30000,
                timeoutMsg: 'Homepage did not load within 30 seconds'
            }
        )

        if (cloudflareDetected) {
            const message =
                'Test execution skipped because Cloudflare security verification was detected. This is an environment restriction, not a test failure.'
        
            console.warn(message)
            allureReporter.addDescription(message)
        }
    }

    if (cloudflareDetected) {
        return 'skipped'
    }
})

After(async function (scenario) {
    if (scenario.result.status === 'FAILED') {
        const scenarioName = scenario.pickle.name.replace(/[^a-z0-9]/gi, '_')
        const filename = `${Date.now()}-${browser.capabilities.browserName}-${scenarioName}.png`

        await browser.saveScreenshot(`./screenshots/${filename}`)
    }
})