const puppeteer = require('puppeteer');

(async () => {
    const browser = await puppeteer.launch();
    const page = await browser.newPage();
    await page.setViewport({ width: 1440, height: 900 });
    await page.goto('http://localhost:8080', { waitUntil: 'networkidle2' });
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'C:\\Users\\Administrator\\clawd\\erp-system\\preview.png', fullPage: false });
    await browser.close();
    console.log('Screenshot saved!');
})();
