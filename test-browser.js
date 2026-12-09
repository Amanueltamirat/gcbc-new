const { chromium } = require('playwright');

(async () => {
  console.log('1. Attempting to launch...');
  try {
    const browser = await chromium.launch({ headless: true, timeout: 10000 });
    console.log('✅ Browser launched!');
    const page = await browser.newPage();
    console.log('✅ Page created!');
    await browser.close();
    console.log('✅ Success! Playwright is working.');
  } catch (e) {
    console.error('❌ FAILED:', e.message);
  }
})();