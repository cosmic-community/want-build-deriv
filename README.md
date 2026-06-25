# Want Build Deriv

![App Preview](https://imgix.cosmicjs.com/82b0e9a0-70c0-11f1-a87f-d72293b1048a-autopilot-photo-1543286386-2e659306cd6c-1782410755378.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

An AI-powered Deriv trading bot platform that analyzes markets and executes trades automatically. Built with Next.js 16 and powered by [Cosmic](https://www.cosmicjs.com), it showcases automated trading bots, live AI trade signals, and flexible pricing plans in a sleek, modern interface.

## Features

- 🤖 **AI Trading Bots Showcase** — Browse bots with win rates, strategies, risk levels, and minimum deposits
- 📊 **Live Trade Signals** — Real-time AI-generated trade analysis with entry/exit prices and profit/loss tracking
- 💳 **Pricing Plans** — Clean, conversion-focused pricing tiers pulled directly from Cosmic
- ⚡ **Server-rendered & SEO-friendly** — Fast page loads using Next.js App Router & React Server Components
- 🎨 **Beautiful, responsive design** — Modern dark-themed UI optimized for desktop and mobile
- 🔌 **Fully Cosmic-powered** — All content is dynamically managed in your Cosmic bucket

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a3d6da5e5c22dc3cbf9562a&clone_repository=6a3d6eb2e5c22dc3cbf95e4b)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for: I want to build a deriv ai bot says platform that Will analyse market and trade for them"

### Code Generation Prompt

> Build a Next.js application for a website called "Want build deriv". The content is managed in Cosmic CMS with the following object types: trading-bots, trade-signals, pricing-plans. Create a beautiful, modern, responsive design with a homepage and pages for each content type. I want to build a deriv ai bot says platform that Will analyse market and trade for them

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs) — headless CMS

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `trading-bots`, `trade-signals`, and `pricing-plans` object types

### Installation

```bash
bun install
```

Create a `.env.local` file with your Cosmic credentials:

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all active trading bots
const { objects: bots } = await cosmic.objects
  .find({ type: 'trading-bots' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch trade signals with related bot data
const { objects: signals } = await cosmic.objects
  .find({ type: 'trade-signals' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This app reads three object types from your Cosmic bucket:

- **trading-bots** — name, tagline, description, market_type, strategy, win_rate, risk_level, min_deposit, active, bot_image
- **trade-signals** — title, bot (relationship), asset, direction, entry_price, exit_price, profit_loss, status, ai_analysis, trade_time
- **pricing-plans** — plan_name, price, billing_cycle, features, max_bots, popular, description

Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

- **Vercel** — import the repo, add environment variables, deploy
- **Netlify** — connect repo, set build command `bun run build`, add env vars

Set `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` in your hosting platform.
<!-- README_END -->