# ГТП Раковски — demo site

A demo website for **ПЕТКО ГЮРОВ 09 ЕООД**, an annual vehicle inspection (ГТП) point in Раковски.
It is a proposal. The company has not approved it yet.

- Static: plain HTML, CSS, JavaScript. No build step.
- Bootstrap 5 and Bootstrap Icons are in `vendor/` (no CDN).
- Responsive: phone, tablet, desktop.
- Search engines are kept out (`noindex` and `robots.txt`) while it is a demo.

## Run

Open `index.html` in a browser, or:

```
python3 -m http.server 8000
```

Then open http://localhost:8000/.

## Placeholders to fill with the company

- Phone (now `+359 8X XXX XXXX`, `tel:+359000000000`)
- Working hours
- Prices (now `XX €`)
- Vehicle categories of their permit
- Real photos of the station
- Remove the yellow "ДЕМО" bar, the `noindex` meta tag and `robots.txt` when it goes live.

Photo and font sources: [CREDITS.md](CREDITS.md).
