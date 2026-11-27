import fs from 'node:fs';
import path from 'node:path';
import { createServer } from './app/server.js';

let localServer;

// Run in headless mode (no visible browser window) when HEADLESS=true
const headless = process.env.HEADLESS === 'true';

// Pick browsers with BROWSERS=chrome or BROWSERS=firefox (default: both)
const selectedBrowsers = (process.env.BROWSERS || 'chrome,firefox')
    .split(',')
    .map((name) => name.trim().toLowerCase());

const PORT = process.env.PORT ? Number(process.env.PORT) : 3000;
const defaultBaseUrl = `http://localhost:${PORT}`;
const targetBaseUrl = process.env.BASE_URL || defaultBaseUrl;

const allCapabilities = [
    {
        browserName: 'chrome',
        'goog:chromeOptions': {
            args: headless ? ['--headless=new', '--disable-gpu'] : [],
        },
    },
    {
        browserName: 'firefox',
        'moz:firefoxOptions': {
            args: headless ? ['-headless'] : [],
        },
    },
];

const SCREENSHOT_DIR = './screenshots';

// Switch between Cucumber (default for Task 4) and Mocha (Task 3)
const framework = process.env.FRAMEWORK || 'cucumber';
const isCucumber = framework === 'cucumber';

export const config = {
    runner: 'local',

    // Where the test files are
    specs: isCucumber
        ? ['./features/**/*.feature']
        : ['./test/specs/**/*.e2e.js'],

    // How many browsers can run at the same time
    maxInstances: 2,

    // Cross-browser testing: Chrome + Firefox
    capabilities: allCapabilities.filter((cap) =>
        selectedBrowsers.includes(cap.browserName)
    ),

    logLevel: 'warn',

    // Application Under Test
    baseUrl: targetBaseUrl,

    // Default wait for waitFor* commands and expect() matchers (ms)
    waitforTimeout: 10000,
    connectionRetryTimeout: 120000,
    connectionRetryCount: 3,

    framework,

    mochaOpts: {
        ui: 'bdd',
        timeout: 60000,
    },

    cucumberOpts: {
        require: ['./features/step-definitions/**/*.js'],
        backtrace: false,
        requireModule: [],
        dryRun: false,
        failFast: false,
        snippets: true,
        source: true,
        strict: false,
        tagExpression: '',
        timeout: 60000,
        ignoreUndefinedDefinitions: false,
    },

    // Reporting: spec (console) + Allure (HTML report)
    reporters: [
        'spec',
        [
            'allure',
            {
                outputDir: 'allure-results',
                disableWebdriverStepsReporting: true,
                disableWebdriverScreenshotsReporting: false,
                useCucumberStepReporter: isCucumber,
            },
        ],
    ],

    // Runs once before workers start: clean old artifacts & launch server if needed
    async onPrepare() {
        fs.rmSync(SCREENSHOT_DIR, { recursive: true, force: true });
        fs.rmSync('./allure-results', { recursive: true, force: true });

        if (targetBaseUrl.includes('localhost') || targetBaseUrl.includes('127.0.0.1')) {
            localServer = createServer(PORT);
            await localServer.start();
            console.log(`[WDIO Launcher] Application under test started at http://localhost:${PORT}`);
        }
    },

    // Runs once after all workers finish: shutdown server
    async onComplete() {
        if (localServer) {
            await localServer.stop();
            console.log('[WDIO Launcher] Application under test server stopped.');
        }
    },

    // Runs in each browser session before tests start
    async before() {
        await browser.setWindowSize(1920, 1080);
    },

    // Error handling for Mocha: save a screenshot for every failed test
    async afterTest(test, context, { passed }) {
        if (passed) return;

        fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

        const browserName = browser.capabilities.browserName;
        const safeTitle = test.title.replace(/[^a-z0-9]+/gi, '_');
        const fileName = `${browserName}_${safeTitle}_${Date.now()}.png`;

        await browser.saveScreenshot(path.join(SCREENSHOT_DIR, fileName));
    },

    // Error handling for Cucumber: save a screenshot for failed scenario
    async afterScenario(world, result) {
        if (result?.passed) return;

        fs.mkdirSync(SCREENSHOT_DIR, { recursive: true });

        const browserName = browser.capabilities.browserName;
        const safeTitle = (world?.pickle?.name || 'scenario').replace(/[^a-z0-9]+/gi, '_');
        const fileName = `${browserName}_${safeTitle}_${Date.now()}.png`;

        await browser.saveScreenshot(path.join(SCREENSHOT_DIR, fileName));
    },
};
