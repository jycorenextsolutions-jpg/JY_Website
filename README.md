# JYCoreNextSolutions — Company Website

The official website of **JYCoreNextSolutions**, a software development company.
A fast single-page site with a contact form that sends visitor messages straight to the company inbox.

**Sections:** Navbar · Hero · About Us · Services · Contact · Footer

---

## Tech Stack

| Purpose        | Technology                     |
| -------------- | ------------------------------ |
| Framework      | [Next.js](https://nextjs.org) (App Router) |
| Language       | TypeScript                     |
| Styling        | Tailwind CSS                   |
| Icons          | Lucide React                   |
| Validation     | Zod (client + server)          |
| Email delivery | [Resend](https://resend.com)   |

No database, no authentication. Just a simple, maintainable company site.

---

## Features

- **Responsive design** for desktop, laptop, tablet and mobile
- **Smooth-scrolling navigation** with a mobile menu
- **Server Components by default**. Client Components only where interaction is needed.
- **Contact form** with:
  - Zod validation on both the browser and the server
  - Debounced field validation (400 ms) so errors don't flash while typing
  - Submit button disabled while sending, to prevent duplicate submissions
  - Server-side rate limiting
  - Honeypot field for basic spam protection
  - Clear success and error messages
- **Secure email delivery**. API keys stay on the server and are never sent to the browser.

---

## Brand & Design

| Role                  | Color     |
| --------------------- | --------- |
| Primary sky blue      | `#39B5D8` |
| Secondary blue        | `#1686B0` |
| Dark navy             | `#071629` |
| Light section bg      | `#F6FAFC` |
| White                 | `#FFFFFF` |
| Primary text          | `#101827` |
| Secondary text        | `#64748B` |

- **Headings:** Poppins / Montserrat, bold
- **Body:** Inter, regular
- The Hero and Contact banners are dark navy, About and Services are mostly white, and sky blue is used for borders, icons, buttons and section labels.

---

## Getting Started

### Prerequisites

- **Node.js 18.18 or newer** (check with `node -v`)
- **npm**
- A free **[Resend](https://resend.com)** account

On Ubuntu, if you don't have Node.js yet:

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt install -y nodejs
```

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment variables

Create a file named `.env.local` in the project root:

```env
# Resend API key (https://resend.com/api-keys)
RESEND_API_KEY=re_xxxxxxxxxxxxxxxxxxxx

# Inbox that receives contact-form messages
CONTACT_EMAIL=you@example.com

# Sender address (see "Email Setup" below)
RESEND_FROM_EMAIL=JYCoreNextSolutions <onboarding@resend.dev>

# Company email shown publicly in the footer
COMPANY_EMAIL=JYCoreNextSolutions@gmail.com
```

> ⚠️ Never commit `.env.local`. It is already listed in `.gitignore`.

### 3. Run the development server

```bash
npm run dev
```

Open **http://localhost:3000** in your browser.

> Changed `.env.local`? Stop the server (`Ctrl + C`) and run `npm run dev` again. Next.js only reads env files at startup.

---

## Email Setup (Resend)

| Variable            | What it is                                  | Can it be Gmail? |
| ------------------- | ------------------------------------------- | ---------------- |
| `CONTACT_EMAIL`     | Where messages are **delivered**            | ✅ Yes           |
| `RESEND_FROM_EMAIL` | The **sender** address                      | ❌ No            |

**For testing**, use Resend's built-in sender:

```env
RESEND_FROM_EMAIL=JYCoreNextSolutions <onboarding@resend.dev>
```

This only delivers to the email address you signed up to Resend with. That's fine for this site, because messages only go to the company inbox.

**For production**, send from your own domain:

1. Add your domain at [resend.com/domains](https://resend.com/domains).
2. Add the DNS records Resend shows at your domain provider.
3. Wait until the status says **Verified**.
4. Update the sender:
   ```env
   RESEND_FROM_EMAIL=JYCoreNextSolutions <noreply@yourdomain.com>
   ```

Each email's `reply_to` is set to the visitor's address, so clicking **Reply** in your inbox answers them directly.

---

## Available Scripts

| Command          | Description                          |
| ---------------- | ------------------------------------ |
| `npm run dev`    | Start the development server         |
| `npm run build`  | Create a production build            |
| `npm run start`  | Run the production build locally     |
| `npm run lint`   | Run ESLint                           |
| `npx tsc --noEmit` | Type-check the project             |

---

## Project Structure

```
.
├── public/
│   └── design-references/   # Reference screenshots used for the design
├── src/
│   ├── app/
│   │   ├── api/contact/     # API route that validates and sends email
│   │   ├── layout.tsx       # Root layout, fonts, metadata
│   │   └── page.tsx         # Home page (assembles all sections)
│   ├── components/          # Navbar, Hero, About, Services, Contact, Footer
│   └── lib/                 # Zod schemas and shared helpers
├── .env.local               # Your secrets (not committed)
└── README.md
```

> Folder names may differ slightly. Check the repository for the exact layout.

---

## Deployment

The easiest option is **[Vercel](https://vercel.com)**:

1. Push the project to GitHub.
2. Import the repository on Vercel.
3. Under **Settings → Environment Variables**, add `RESEND_API_KEY`, `CONTACT_EMAIL`, `RESEND_FROM_EMAIL` and `COMPANY_EMAIL`.
4. Deploy.

Any host that supports Next.js (Netlify, Render, a VPS with `npm run build && npm run start`) will also work.

---

## Troubleshooting

| Problem | Fix |
| ------- | --- |
| Email not sending with `noreply@...` | The domain isn't verified in Resend yet. Use `onboarding@resend.dev` until it is. |
| Email not arriving | Check Gmail's **Spam** folder and the **Logs** page in Resend. |
| `.env.local` changes ignored | Restart `npm run dev`. |
| "Too many requests" on the form | Rate limiting is working. Wait a minute and try again. |

---

## License

© JYCoreNextSolutions. All rights reserved.