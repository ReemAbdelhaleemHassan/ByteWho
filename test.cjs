// Use a fresh Edge context for each viewport and close the browser on failure.
const {
    chromium
} = require('playwright'), assert = require('node:assert/strict');
(async () => {
    const b = await chromium.launch({
        channel: 'msedge'
    });
    try {
        for (const width of [375, 768, 1366]) {
            let p = await b.newPage({
                viewport: {
                    width,
                    height: 850
                }
            });
            p.setDefaultTimeout(6000)
            await p.goto(require('url').pathToFileURL(__dirname + '/index.html').href)
            assert.equal(await p.locator('.device').count(), 4)

            // Give two devices the same owner and verify their combined total after reloading.
            for (let i of [0, 1]) {
                await p.locator('.device button').nth(i).click();
                await p.fill('#nickname', 'جهاز ' + i);
                await p.fill('#owner', 'أسرة');
                await p.click('#rename .action')
            }
            await p.reload();
            assert.match(await p.innerText('#people'), /أسرة · 2.55 GB/)

            // One step adds 35 + 4 + 7 + 1 MiB. A reset must also show a gap warning.
            await p.click('#advance');
            await p.click('#mode');
            assert.equal(await p.innerText('#sum'), '47.0 MB')
            await p.click('#reset');
            assert.match(await p.innerText('#notice'), /فجوة/)

            // Test supported counters and reject speed readings.
            assert.equal(await p.evaluate(() => parseUsage('1.5GB')), 1610612736)
            await assert.rejects(p.evaluate(() => parseUsage('50KB/s')))

            // Check each view for horizontal overflow and validate the local export.
            for (let i of [0, 1, 2]) {
                await p.locator('nav button').nth(i).click();
                assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
                if (i == 1) {
                    await p.fill('[name=brand]', 'Example')
                    await p.fill('[name=model]', 'X1')
                    await p.selectOption('[name=counter]', 'packets');
                    assert.match(await p.innerText('#verdict'), /الحزم/);
                    const [d] = await Promise.all([p.waitForEvent('download'), p.click('#profile button')]);
                    const profile = JSON.parse(require('fs').readFileSync(await d.path()))
                    assert.equal(profile.counter, 'packets')
                    assert.deepEqual(Object.keys(profile).sort(), ['brand', 'counter', 'isp', 'menu', 'model', 'schema', 'status', 'version'])
                }
            }
            console.log(width, 'passed');
            await p.close()
        }
    } finally {
        await b.close()
    }
})()