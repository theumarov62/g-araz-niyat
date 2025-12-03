const puppeteer = require("puppeteer");

async function ishla() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  let url = "https://quotes.toscrape.com/";
  let quot = [];

  while (url) {
    // WaitUntil sahifa to'liq yuklanganini kutadi
    await page.goto(url, { waitUntil: "networkidle2" });

    const quotes = await page.evaluate(() => {
      return Array.from(document.querySelectorAll(".quote")).map((card) => {
        const title = card.querySelector(".text")?.textContent.trim();
        const author = card.querySelector(".author")?.textContent.trim();
        const tags = [...card.querySelectorAll(".tags .tag")].map((t) =>
          t.textContent.trim()
        );
        return { title, author, tags };
      });
    });

    quot.push(...quotes);

    const nextLink = await page
      .$eval(".next a", (a) => a.getAttribute("href"))
      .catch(() => null);
    url = nextLink ? new URL(nextLink, url).href : null;
  }

  console.log(quot);

  await browser.close();
}

ishla();
