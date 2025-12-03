const puppeteer = require("puppeteer");

async function ishla() {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  await page.goto("https://quotes.toscrape.com/");

  const data = await page.evaluate(() => {
    let result = [];

    const cards = document.querySelectorAll(".quote");

    cards.forEach((card) => {
      const title = card.querySelector(".text")?.textContent.trim();
      const author = card.querySelector(".author")?.textContent.trim();

      const tags = [...card.querySelectorAll(".tags .tag")].map((e) =>
        e.textContent.trim()
      );

      result.push({ title, author, tags });
    });

    return result;
  });

  console.log(data);

  await browser.close();
}

ishla();
