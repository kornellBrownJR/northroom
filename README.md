# Northroom

Curated Amazon affiliate storefront. Visitors browse editorial picks here and buy on Amazon. With an [Amazon Associates](https://affiliate-program.amazon.com/) tracking ID, qualifying purchases earn commission.

## Develop

```bash
npm install
npm run dev
```

## Earn commissions

1. Join Amazon Associates and create a tracking ID (your tag).
2. Set `AMAZON_ASSOCIATE_TAG` in `src/config.ts` (tags are public in URLs).
3. Product links automatically append `?tag=your-tag`.

Without a tag, links still open the product page but do not earn referral credit.

## Customize

- Edit the catalog in `src/data/products.ts` (ASINs, copy, images, categories).
- Brand and layout live in `src/App.tsx` and `src/index.css`.

## Build

```bash
npm run build
npm run preview
```
