<div align="center">
  <h1>Budget Mitra</h1>
  <p><strong>AI-Powered Price Intelligence Platform</strong></p>

  > *"Don't just compare prices. Understand them."*

  <p align="center">
    <img src="https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React" />
    <img src="https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
    <img src="https://img.shields.io/badge/Python-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI" />
    <img src="https://img.shields.io/badge/MySQL-PlanetScale-4479A1?style=for-the-badge&logo=mysql&logoColor=white" alt="MySQL" />
  </p>

</div>

---

## The Problem

Every day, millions of online shoppers make one critical mistake — **they buy on impulse.**

Current price comparison tools only show you *what* a product costs today. They don't answer the questions that actually matter:

- *Is this the cheapest this product has ever been?*
- *Should I buy now, or wait?*
- *Will the price drop again before Diwali?*

## The Solution

**Budget Mitra** is a **Price Intelligence System**.
Where traditional tools answer *"Where is it cheapest right now?"*, Budget Mitra uses historical data, trend analysis, and machine learning to tell you **when** to buy.

---

## Key Features

### Cross-Platform Comparison
Instantly find the best deal across Amazon, Flipkart, Myntra, and more in under 3 seconds. See prices, ratings, and delivery estimates in one clean dashboard.

### Historical Price Analysis
View interactive 7, 30, and 90-day price trends to understand market fluctuations, seasonal pricing, and spot all-time lows.

### AI Price Intelligence Engine
Powered by **Facebook Prophet** and custom ML pipelines, Budget Mitra predicts the next 14-day price movement and gives you a definitive **BUY NOW** or **WAIT** recommendation, backed by a dynamic Deal Score (0-100).

### Smart Price Drop Alerts
Set a target price and forget it. Budget Mitra's background workers poll prices every 30 minutes and send you an email (SendGrid) and an in-app notification the exact moment your target is hit.

---

## Architecture & Tech Stack

Budget Mitra uses a highly scalable, microservices-inspired architecture:

- **Frontend:** Next.js 14, React 18, Tailwind CSS, Zustand, Recharts (Hosted on Vercel)
- **Backend API:** Node.js, Express, Bull Queue (Hosted on Render/Railway)
- **ML Service:** Python, FastAPI, Prophet (Hosted on Render/HuggingFace)
- **Database:** MySQL (via PlanetScale)
- **Cache:** Redis (via Upstash) for sub-millisecond lookups

<details>
<summary><strong>Click to view the System Architecture Diagram</strong></summary>
<br>

```text
┌──────────────────────────────────────────────────────────────────────┐
│                        USER (Browser / Mobile)                       │
└─────────────────────────────────┬────────────────────────────────────┘
                                  │ HTTPS
┌─────────────────────────────────▼────────────────────────────────────┐
│                     REACT FRONTEND (Vercel)                          │
└─────────────────────────────────┬────────────────────────────────────┘
                                  │ REST API (JSON)
┌─────────────────────────────────▼────────────────────────────────────┐
│                   NODE.JS BACKEND API (Render/Railway)               │
└──────┬──────────────────────┬──────────────────────┬─────────────────┘
       │                      │                      │
       │ SQL queries          │ ML API call          │ Scraping calls
┌──────▼───────┐    ┌─────────▼────────┐    ┌────────▼───────────────┐
│   MySQL DB   │    │  PYTHON ML API   │    │  SCRAPING LAYER        │
└──────────────┘    └──────────────────┘    └────────────────────────┘
```
</details>

---

## Backend unit tests

With Node.js 20 or newer, run the following from the repository root:

```bash
npm --prefix backend test
```

The price-calculation utility tests check tax, offer eligibility, discount caps, fees and the final payable price. They use Node's built-in test runner and require no dependency installation, database, API server or API keys. These are unit tests for the utility module, not an end-to-end test of the web application.

---

<div align="center">
  <p>Built by <a href="https://github.com/vvanshverma148-star">Vansh Verma</a> &amp; The GC Coders.</p>
</div>
