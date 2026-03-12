# AI Marketing Strategy Advisor

An AI-powered web application that generates **comprehensive, actionable marketing strategies** tailored for small businesses. Users provide their business details through a guided wizard, and the app leverages **Google Gemini AI** to produce a full strategy — complete with a 7P marketing mix, budget allocation, 30/60/90-day roadmap, ready-to-use social media content, and more.

---

## Features

- **Step-by-Step Wizard** — Intuitive multi-step form to capture business name, industry, target audience, budget, and available hours.
- **AI-Powered Strategy Generation** — Uses Google Gemini (2.5 Flash / 1.5 Flash) to produce personalised marketing plans.
- **7P Marketing Mix** — Product, Price, Place, Promotion, People, Process, and Physical Evidence strategies.
- **Budget & Resource Allocation** — Percentage-based breakdown with actual amounts mapped to the user's stated budget.
- **30 / 60 / 90-Day Roadmap** — Phased action plan with concrete, actionable tasks.
- **Ready-to-Use Content** — Pre-written social media captions (Instagram, Facebook, X) and messaging templates (WhatsApp/Email, SMS).
- **Tool Recommendations** — Curated list of free / low-cost marketing tools with descriptions and links.
- **Common Mistakes to Avoid** — Business-specific pitfalls so users don't waste budget.
- **PDF Export** — Download the generated strategy as a PDF directly from the dashboard.
- **Responsive Design** — Modern, dark-themed UI built with Tailwind CSS that looks great on all devices.

---

## Tech Stack

| Layer      | Technology                                                        |
| ---------- | ----------------------------------------------------------------- |
| **Frontend** | React 19, Vite 7, Tailwind CSS 4, React Router 7, Recharts       |
| **Backend**  | Python, FastAPI, Pydantic, Uvicorn                                |
| **AI Model** | Google Gemini API (`gemini-2.5-flash` / `gemini-1.5-flash`)      |
| **Utilities**| html2canvas + jsPDF (PDF export)                                  |

---

## Project Structure

```
Marketing-strategy-advisor/
├── backend/
│   ├── main.py              # FastAPI app — routes, CORS, Gemini integration
│   ├── models.py            # Pydantic request / response schemas
│   ├── prompt.py            # Prompt engineering for structured JSON output
│   ├── requirements.txt     # Python dependencies
│   ├── .env.example         # Template for environment variables
│   └── .env                 # (git-ignored) Your actual API key
│
├── frontend/
│   ├── index.html           # HTML entry point
│   ├── package.json         # Node dependencies & scripts
│   ├── vite.config.js       # Vite configuration (dev proxy to backend)
│   ├── src/
│   │   ├── main.jsx         # React entry point
│   │   ├── App.jsx          # Router setup — 4 routes
│   │   ├── index.css        # Global styles (Tailwind + custom)
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx    # Hero / CTA landing screen
│   │   │   ├── WizardPage.jsx     # Multi-step input wizard
│   │   │   ├── LoadingPage.jsx    # Animated loading screen
│   │   │   └── DashboardPage.jsx  # Strategy results dashboard
│   │   └── services/
│   │       └── api.js       # API client — POST to /api/generate-strategy
│   └── ...
│
├── .gitignore
└── README.md                # ← You are here
```

---

## ⚙️ Prerequisites

| Requirement | Version |
| ----------- | ------- |
| **Python**  | 3.10+   |
| **Node.js** | 18+     |
| **npm**     | 9+      |
| **Google Gemini API Key** | [Get one here](https://aistudio.google.com/apikey) |

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/vishwaraj008/Marketing-strategy-advisor.git
cd Marketing-strategy-advisor
```

### 2. Set Up the Backend

```bash
# Navigate to the backend directory
cd backend

# Create and activate a virtual environment
python -m venv venv
source venv/bin/activate        # macOS / Linux
# venv\Scripts\activate         # Windows

# Install dependencies
pip install -r requirements.txt

# Create your environment file
cp .env.example .env
# Open .env and paste your Gemini API key:
#   GEMINI_API_KEY=your_actual_key_here

# Start the backend server
uvicorn main:app --reload --port 8000
```

The API will be available at **http://localhost:8000**. Visit **http://localhost:8000/docs** for the interactive Swagger UI.

### 3. Set Up the Frontend

```bash
# In a new terminal, navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Start the dev server
npm run dev
```

The frontend will be available at **http://localhost:5173** (default Vite port) and proxies API requests to the backend automatically.

---

##  API Reference

### `GET /`

Health check endpoint.

**Response:**
```json
{ "message": "AI Marketing Strategist API is running", "status": "ok" }
```

### `POST /api/generate-strategy`

Generate a complete marketing strategy.

**Request Body:**

| Field                | Type     | Required | Description                            |
| -------------------- | -------- | -------- | -------------------------------------- |
| `business_name`      | string   | ✅       | Name of the business (max 200 chars)   |
| `industry`           | string   | ✅       | Industry or niche (max 100 chars)      |
| `product_description`| string   | ✅       | Product/service description (max 1000) |
| `target_age_range`   | string   | ✅       | e.g. `"25-45"`                         |
| `target_gender`      | string   | ❌       | Optional gender target                 |
| `target_location`    | string   | ✅       | `"local"` or `"national"`             |
| `target_interests`   | string   | ✅       | Customer interests / pain points       |
| `monthly_budget`     | number   | ✅       | Monthly budget in INR (0 – 50,000)     |
| `weekly_hours`       | number   | ✅       | Hours available per week (0 – 80)      |

**Response** — `StrategyResponse` containing:
- `core_message` — Unique selling proposition
- `marketing_mix` — 7P strategies
- `resource_allocation` — Budget breakdown by channel
- `roadmap_30_60_90` — 3-phase action plan
- `social_media_content` — Ready-to-post content
- `messaging_templates` — WhatsApp / Email / SMS templates
- `recommended_tools` — Tool suggestions with URLs
- `mistakes_to_avoid` — Business-specific pitfalls

---

## Application Flow

```
Landing Page  →  Wizard (9 fields)  →  Loading Screen  →  Strategy Dashboard
     /              /wizard              /loading             /dashboard
```

1. **Landing Page** — Introduces the app with a compelling CTA.
2. **Wizard Page** — Multi-step form collecting business details, target audience, and resource constraints.
3. **Loading Page** — Animated screen while the AI generates the strategy (typically 10–30 seconds).
4. **Dashboard Page** — Displays the full strategy with sections for marketing mix, budget charts, roadmap timeline, content previews, tool recommendations, and a PDF download button.

---

## Error Handling

- **Rate Limiting** — The backend automatically retries with exponential back-off (up to 3 attempts per model) when Gemini returns `429 RESOURCE_EXHAUSTED`.
- **Model Fallback** — If `gemini-2.5-flash` fails, the backend falls back to `gemini-1.5-flash`.
- **JSON Extraction** — Handles cases where the AI wraps JSON in markdown code blocks by stripping formatting before parsing.

---

## License

This project is intended for educational purposes.

---

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request
