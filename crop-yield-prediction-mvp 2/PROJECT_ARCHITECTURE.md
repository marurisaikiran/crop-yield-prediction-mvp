# Crop Yield Prediction MVP - Project Architecture

## 🏗️ Project Overview
AI-Powered Crop Yield Prediction and Optimization platform for small-scale farmers in Odisha, India.

## 🎯 Key Features
- Netflix-style animated splash screen
- Secure farmer authentication (ID + Phone)
- Multilingual dashboard (English, Hindi, Odia)
- Interactive field maps with animations
- Comprehensive input interface
- AI-powered yield predictions with explainable results
- Real-time weather integration
- Accessibility-first design
- Offline support capabilities

## 🏠 Project Structure

```
crop-yield-prediction-mvp/
├── frontend/                     # Next.js React application
│   ├── public/
│   │   ├── assets/
│   │   │   ├── images/
│   │   │   ├── icons/
│   │   │   └── animations/
│   │   └── locales/             # i18n translation files
│   │       ├── en.json
│   │       ├── hi.json
│   │       └── or.json          # Odia translations
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/              # Reusable UI components
│   │   │   ├── auth/            # Authentication components
│   │   │   ├── dashboard/       # Dashboard components
│   │   │   ├── forms/           # Input forms
│   │   │   ├── charts/          # Data visualization
│   │   │   └── layout/          # Layout components
│   │   ├── pages/
│   │   │   ├── api/             # Next.js API routes
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── predict/
│   │   │   └── results/
│   │   ├── hooks/               # Custom React hooks
│   │   ├── utils/               # Utility functions
│   │   ├── types/               # TypeScript definitions
│   │   ├── styles/              # Global styles and Tailwind config
│   │   └── lib/                 # External integrations
│   ├── package.json
│   ├── tailwind.config.js
│   ├── next.config.js
│   └── tsconfig.json
├── backend/                      # FastAPI Python backend
│   ├── app/
│   │   ├── api/
│   │   │   ├── v1/
│   │   │   │   ├── auth/
│   │   │   │   ├── predictions/
│   │   │   │   ├── weather/
│   │   │   │   └── farmers/
│   │   │   └── deps.py
│   │   ├── core/
│   │   │   ├── config.py
│   │   │   ├── security.py
│   │   │   └── database.py
│   │   ├── models/              # Database models
│   │   ├── schemas/             # Pydantic schemas
│   │   ├── services/            # Business logic
│   │   └── ml/                  # Machine learning models
│   │       ├── models/
│   │       ├── preprocessing/
│   │       ├── training/
│   │       └── prediction.py
│   ├── requirements.txt
│   ├── Dockerfile
│   └── main.py
├── ml-models/                    # Machine Learning pipeline
│   ├── data/
│   │   ├── raw/
│   │   ├── processed/
│   │   └── external/
│   ├── notebooks/               # Jupyter notebooks for research
│   ├── src/
│   │   ├── features/
│   │   ├── models/
│   │   ├── visualization/
│   │   └── utils/
│   ├── models/                  # Trained model artifacts
│   └── requirements.txt
├── database/
│   ├── migrations/
│   ├── seeds/
│   └── schema.sql
├── docs/
│   ├── api/
│   ├── deployment/
│   └── user-guide/
├── tests/
│   ├── frontend/
│   ├── backend/
│   └── integration/
├── .github/
│   └── workflows/
├── docker-compose.yml
├── .gitignore
├── README.md
└── LICENSE
```

## 🎨 Design System

### Color Palette
- **Primary Green**: #16A085 (backgrounds, main elements)
- **Secondary Green**: #1ABC9C (accents, hover states)
- **Dark Green**: #0E6B5C (text, borders)
- **Primary Orange**: #E67E22 (CTAs, alerts)
- **Light Orange**: #F39C12 (highlights, warnings)
- **Background**: #F8F9FA
- **Text**: #2C3E50
- **Success**: #27AE60
- **Error**: #E74C3C
- **Warning**: #F1C40F

### Typography
- **Primary**: Inter, system-ui, sans-serif
- **Display**: Poppins (for headings)
- **Code**: 'JetBrains Mono', monospace

## 🛠️ Tech Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn/ui
- **Animations**: Framer Motion
- **Charts**: Recharts / Chart.js
- **Maps**: Mapbox GL JS
- **Forms**: React Hook Form + Zod
- **i18n**: next-i18next
- **PWA**: next-pwa

### Backend
- **Framework**: FastAPI
- **Language**: Python 3.11+
- **Database**: PostgreSQL
- **ORM**: SQLAlchemy
- **Authentication**: JWT
- **File Storage**: AWS S3 / Local
- **Caching**: Redis
- **API Documentation**: OpenAPI/Swagger

### ML/AI
- **ML Framework**: scikit-learn, TensorFlow
- **Data Processing**: pandas, numpy
- **Feature Engineering**: Feature-engine
- **Model Deployment**: MLflow
- **Explainability**: SHAP, LIME

### DevOps
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **CI/CD**: GitHub Actions
- **Deployment**: Vercel (Frontend), Railway/Heroku (Backend)

## 📱 User Flow

1. **Splash Screen** → Animated loading with logo
2. **Authentication** → Farmer ID + Phone verification
3. **Language Selection** → Choose preferred language
4. **Dashboard** → Overview of farms and predictions
5. **Data Input** → Farm details, soil, weather, crops
6. **Photo Upload** → Crop/field photos (offline capable)
7. **AI Prediction** → ML model generates yield forecast
8. **Results** → Explainable predictions with recommendations
9. **Recommendations** → Actionable insights for optimization

## 🔧 API Endpoints

### Authentication
- `POST /api/v1/auth/login` - Farmer login
- `POST /api/v1/auth/verify` - Phone verification
- `POST /api/v1/auth/refresh` - Token refresh

### Predictions
- `POST /api/v1/predictions/create` - Create new prediction
- `GET /api/v1/predictions/{id}` - Get prediction details
- `GET /api/v1/predictions/history` - Get farmer's history

### Weather
- `GET /api/v1/weather/current` - Current weather
- `GET /api/v1/weather/forecast` - Weather forecast
- `POST /api/v1/weather/alerts` - Weather alerts

### Farmers
- `GET /api/v1/farmers/profile` - Farmer profile
- `PUT /api/v1/farmers/profile` - Update profile
- `GET /api/v1/farmers/farms` - Get farmer's farms

## 🚀 Deployment Strategy

### Development
- Frontend: `npm run dev` (localhost:3000)
- Backend: `uvicorn main:app --reload` (localhost:8000)
- Database: PostgreSQL (Docker)

### Production
- Frontend: Vercel deployment
- Backend: Railway/Heroku deployment
- Database: AWS RDS PostgreSQL
- File Storage: AWS S3
- CDN: Cloudflare

## 📊 Performance Targets
- **Load Time**: < 2 seconds
- **Prediction Time**: < 5 seconds
- **Offline Capability**: Core features work offline
- **Accessibility**: WCAG 2.1 AA compliance
- **Mobile Performance**: Lighthouse score > 90

## 🔒 Security Features
- JWT authentication with refresh tokens
- Rate limiting on API endpoints
- Input validation and sanitization
- HTTPS enforcement
- Data encryption at rest
- Regular security audits

## 🌐 Internationalization
- Supports English, Hindi, and Odia languages
- RTL layout support (future)
- Cultural adaptation of UI elements
- Local number and date formatting