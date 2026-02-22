# A3's Bounce List — GitHub Pages Setup Guide

## How to get your site live

### Step 1: Create a GitHub repository
1. Go to github.com and log in
2. Click the **+** button → **New repository**
3. Name it: `a3sbouncelist.org` (or any name you like)
4. Set it to **Public**
5. Click **Create repository**

### Step 2: Upload these files
1. On your new repo page, click **"uploading an existing file"**
2. Drag and drop ALL files and folders from this download:
   - `index.html`
   - `reviews.html`
   - `ratings.html`
   - `about.html`
   - `contact.html`
   - `CNAME`
   - `css/` folder (with `style.css`)
   - `js/` folder (with `main.js`)
   - `reviews/` folder (with `eleven-park.html`)
3. Click **Commit changes**

### Step 3: Enable GitHub Pages
1. Go to your repo → **Settings** → **Pages** (left sidebar)
2. Under "Source", select **Deploy from a branch**
3. Choose **main** branch, **/ (root)** folder
4. Click **Save**

### Step 4: Connect your custom domain
1. Still in Settings → Pages
2. Under "Custom domain", type: `a3sbouncelist.org`
3. Click **Save**
4. Tick **Enforce HTTPS** once it becomes available

### Step 5: Update your domain DNS
Go to your domain registrar (where you bought a3sbouncelist.org) and add these DNS records:

**A Records** (point to GitHub Pages):
```
185.199.108.153
185.199.109.153
185.199.110.153
185.199.111.153
```

**CNAME Record** (for www):
```
www → your-github-username.github.io
```

DNS can take up to 24 hours to propagate, but usually works within an hour.

### Step 6: Contact form setup
The contact form uses Formspree (free for up to 50 submissions/month):
1. Go to https://formspree.io and create a free account
2. Create a new form
3. Copy your form ID (looks like: `xrgvblpk`)
4. In `contact.html`, replace `YOUR_FORM_ID` with your actual ID

---

## How to add a new park review

1. Copy `reviews/eleven-park.html`
2. Rename it (e.g., `reviews/oxygen-freejumping.html`)
3. Edit the content — replace all placeholder text with your review
4. Update scores in the score bars (change `style="width:XX%"` and the `/5` text)
5. Upload to GitHub

## How to add your photos

1. Put photos in the `images/` folder
2. In review pages, replace emoji placeholders with:
   ```html
   <img src="../images/your-photo.jpg" alt="Description">
   ```
3. On the homepage, add hero images the same way

## How to update scores

All park scores are in `js/main.js` — just edit the numbers and re-upload the file.

---

## File structure
```
a3sbouncelist.org/
├── index.html          (Homepage)
├── reviews.html        (All reviews page)
├── ratings.html        (Comparison table)
├── about.html          (About us)
├── contact.html        (Contact form)
├── CNAME               (Custom domain config)
├── README.md           (This file)
├── css/
│   └── style.css       (All styles)
├── js/
│   └── main.js         (Park data + interactivity)
├── reviews/
│   └── eleven-park.html (Sample review template)
└── images/             (Your photos go here)
```
