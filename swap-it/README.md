# Swap It. Promo

Static deploy folder for the Swap It. / 該換了吧 promotional pages.

## Entry files

- `index.html` - landing page
- `privacy.html` - privacy policy
- `terms.html` - terms of use
- `app-store-screenshots-v2.html` - App Store screenshot generator

## 語系子目錄（en／ja／ko）

`index.html` 與 `food-expiry.html` 是中文原始頁，四語內容用 `data-lang` 寫在同一份。
`en/`、`ja/`、`ko/` 底下的同名檔案由 `python3 scripts/build_site_locales.py` 產生，
不要直接改；改完原始頁後重跑一次即可同步四語。舊的 `?lang=en` 網址會自動轉到 `en/`。

同步到正式 repo 時要一起帶上 `en/`、`ja/`、`ko/` 三個資料夾，並在根目錄 `sitemap.xml` 補上：

- `https://sheepbeansgames.cc/swap-it/en/`、`/ja/`、`/ko/`
- `https://sheepbeansgames.cc/swap-it/food-expiry` 與 `/en/food-expiry`、`/ja/food-expiry`、`/ko/food-expiry`

對外網址（canonical、hreflang、og:url、JSON-LD、sitemap）一律不帶 `.html`，因為 Cloudflare Pages 會把 `xxx.html` 308 轉到 `xxx`；頁面內的一般連結保留 `.html`，本機預覽才能開。

## Assets

- `assets/icon/icon.png` - app icon used by the pages
- `assets/stickers/` - sticker images referenced by the HTML
- `assets/screenshots/en/` - English exported app screenshots
- `assets/screenshots/zh-TW/` - Traditional Chinese exported app screenshots

The landing page and screenshot generator switch screenshot language automatically when the page language is changed.

## Screenshot Notes

The deploy folder uses the latest numbered exports from `exports/app-store-screenshots`.

The old shopping-share screen, `07_採購_分享_匯出視圖.png`, is no longer used on the landing page; the shopping-list section now displays a single shopping-list screenshot.
