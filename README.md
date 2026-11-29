# Saani Bank

A responsive, static concept website for Saani Bank. It is built with plain HTML, CSS, and JavaScript; no build step or package installation is needed.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Interactive features

- The savings planner estimates months to a target without including interest, fees, or taxes; it is not financial advice.
- The contact form opens the visitor's email application and does not submit or store form details on this site.
- Replace `hello@saanibank.example` in `script.js` with an official contact address before launch.

## Publish updates

On EC2, pull the latest files and copy the site (including the locally stored hero photo) to the Nginx document root:

```bash
cd ~/saani-bank-site
git pull origin main
sudo cp -r index.html styles.css script.js assets /var/www/html/
```

Adjust `/var/www/html/` if your Nginx document root is different. Static file updates do not require an Nginx reload.

## Before using this as a real bank website

This is a visual concept only. It does not provide banking services, account access, payments, or secure customer support. Replace the demo email address and placeholder copy, verify all product and regulatory claims, and have the site reviewed by the appropriate security, legal, and compliance teams before publishing it as an official financial institution website. Do not collect customer credentials or financial information through this static site.
