// Tells Bing and the other IndexNow search engines that the pages changed (Google does not use it).
// Runs after each production deploy: .github/workflows/indexnow.yml. By hand: npm run indexnow
const site = 'https://shadyshanab.tech';
// Public by design: the file public/<key>.txt proves the site is ours.
const key = '2883a1963d68dbea955e351621b6e59a';
const keyLocation = `${site}/${key}.txt`;

const read = async (url) => {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`${url} answered ${response.status}`);
    return response.text();
};

if ((await read(keyLocation)).trim() !== key) throw new Error(`${keyLocation} does not hold the key`);

const urlList = [...(await read(`${site}/sitemap.xml`)).matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => url);
if (!urlList.length) throw new Error('The sitemap has no pages');

if (process.argv.includes('--dry-run')) {
    console.log(`Would send ${urlList.length} pages`);
} else {
    const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({ host: new URL(site).host, key, keyLocation, urlList }),
    });
    if (!response.ok) throw new Error(`IndexNow answered ${response.status}: ${await response.text()}`);
    console.log(`Sent ${urlList.length} pages: ${response.status}`);
}
