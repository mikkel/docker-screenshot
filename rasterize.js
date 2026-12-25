// Takes the same arguments as the PhantomJS rasterize.js example this image used to run.
'use strict';
const { chromium } = require('playwright');

const [address, output, size, zoom] = process.argv.slice(2);

if (!address || !output || process.argv.length > 6) {
    console.log('Usage: rasterize.js URL filename [paperwidth*paperheight|paperformat] [zoom]');
    console.log('  paper (pdf output) examples: "5in*7.5in", "10cm*20cm", "A4", "Letter"');
    console.log('  image (png/jpg output) examples: "1920px" entire page, window width 1920px');
    console.log('                                   "800px*600px" window, clipped to 800x600');
    process.exit(1);
}

async function main() {
    const isPdf = output.endsWith('.pdf');
    const viewport = { width: 600, height: 600 };
    let fullPage = true;

    if (!isPdf && size && size.endsWith('px')) {
        const [width, height] = size.split('*').map((side) => parseInt(side, 10));
        viewport.width = width;
        viewport.height = height || Math.floor(width * 3 / 4);
        fullPage = !height;
    }

    const browser = await chromium.launch();
    try {
        const page = await browser.newPage({ viewport });
        try {
            await page.goto(address);
        } catch (error) {
            console.log('Unable to load the address!');
            console.log(error.message);
            process.exitCode = 1;
            return;
        }
        await page.waitForTimeout(200);

        if (isPdf) {
            const options = { path: output, printBackground: true, scale: Number(zoom || 1) };
            const [width, height] = (size || '').split('*');
            if (height) {
                Object.assign(options, { width, height });
            } else if (size) {
                const margin = '1cm';
                Object.assign(options, { format: size, margin: { top: margin, right: margin, bottom: margin, left: margin } });
            }
            await page.pdf(options);
        } else {
            if (zoom) {
                await page.evaluate((factor) => { document.documentElement.style.zoom = factor; }, zoom);
            }
            await page.screenshot({ path: output, fullPage });
        }
    } finally {
        await browser.close();
    }
}

main().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
