# Publishing from GitHub & Connecting Your GoDaddy Domain

This project is pre-configured to deploy automatically to **GitHub Pages** using GitHub Actions (`.github/workflows/deploy.yml`) and works both on a GitHub Pages preview URL (`https://<username>.github.io/<repo>/`) and on your custom GoDaddy domain (e.g. `https://supporttolead.co.uk`).

---

## Step 1: Push the Repository to GitHub

1. Create a new repository on GitHub (for example, `support-to-lead-website`).
2. Export or push this project to the `main` branch of that repository.

---

## Step 2: Enable GitHub Pages

1. Open your GitHub repository and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. If the initial workflow has not run yet, open the **Actions** tab, select **Deploy Support to Lead to GitHub Pages**, and click **Run workflow**.
4. Wait ~1–2 minutes for the green checkmark. Your site will be live at `https://<your-github-username>.github.io/<repo-name>/`.

---

## Step 3: Add DNS Records in GoDaddy

Log in to **GoDaddy → My Products → DNS** for your domain (e.g. `supporttolead.co.uk`):

1. **Remove any existing parked/default `A` record** pointing to `Parked` or a GoDaddy forwarding IP for `@`.
2. **Add these 4 `A` records** for the root domain (`@`):

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| `A` | `@` | `185.199.108.153` | Default (600s or 1 Hour) |
| `A` | `@` | `185.199.109.153` | Default (600s or 1 Hour) |
| `A` | `@` | `185.199.110.153` | Default (600s or 1 Hour) |
| `A` | `@` | `185.199.111.153` | Default (600s or 1 Hour) |

3. **Update or add the `CNAME` record** for `www`:

| Type | Name | Value | TTL |
| --- | --- | --- | --- |
| `CNAME` | `www` | `<your-github-username>.github.io` | Default |

> **Important:** Do **not** delete your `MX`, `TXT` (SPF/DKIM), or email-related records in GoDaddy — keeping them ensures `admin@supporttolead.co.uk` continues working without interruption.

---

## Step 4: Connect Your Custom Domain & HTTPS in GitHub

1. Return to GitHub → **Settings → Pages**.
2. Under **Custom domain**, enter your domain (e.g. `supporttolead.co.uk`) and click **Save**.
3. Wait for the DNS check to pass (usually 5–30 minutes, occasionally up to 24 hours).
4. Once verified, tick **Enforce HTTPS** so GitHub automatically provisions and renews your free SSL certificate.

Every future push to `main` will automatically rebuild and publish your live website.
