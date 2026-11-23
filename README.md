# Saani Bank

A responsive, static concept website for Saani Bank. It is built with plain HTML, CSS, and JavaScript; no build step or package installation is needed.

## Run locally

Open `index.html` in a browser, or serve this directory with any static web server.

## Publish updates

After cloning the repository on EC2, pull updates with:

```bash
git pull origin main
```

For Nginx, point the site root at the directory containing `index.html`, then reload Nginx after updating files:

```bash
sudo nginx -t
sudo systemctl reload nginx
```

Use your deployment's normal document root and ownership settings when configuring Nginx.

## Before using this as a real bank website

This is a visual concept only. It does not provide banking services, account access, payments, or secure customer support. Replace the demo email address and placeholder copy, verify all product and regulatory claims, and have the site reviewed by the appropriate security, legal, and compliance teams before publishing it as an official financial institution website. Do not collect customer credentials or financial information through this static site.
