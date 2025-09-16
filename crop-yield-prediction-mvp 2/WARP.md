# WARP.md

This file provides guidance to WARP (warp.dev) when working with code in this repository.

## Development Commands

### Frontend (Next.js 14 + TypeScript)
- **Start development**: `cd frontend && npm run dev`
- **Build for production**: `cd frontend && npm run build`
- **Start production server**: `cd frontend && npm start`
- **Type checking**: `cd frontend && npm run type-check`
- **Linting**: `cd frontend && npm run lint`
- **Install dependencies**: `cd frontend && npm install`

### Backend (FastAPI + Python)
- **Start development server**: `cd backend && uvicorn main:app --reload --host 0.0.0.0 --port 8000`
- **Install dependencies**: `cd backend && pip install -r requirements.txt`
- **Run tests**: `cd backend && pytest`
- **Run tests with coverage**: `cd backend && pytest --cov=app tests/`
- **Code formatting**: `cd backend && black . && isort .`
- **Linting**: `cd backend && flake8`
- **Type checking**: `cd backend && mypy .`

### Docker Development
- **Start all services**: `docker-compose up --build`
- **Start in background**: `docker-compose up -d`
- **Stop services**: `docker-compose down`
- **View logs**: `docker-compose logs -f [service_name]`
- **Rebuild specific service**: `docker-compose build [service_name]`

### Database Operations
- **Create database**: `createdb crop_yield_db`
- **Access PostgreSQL**: `psql -d crop_yield_db`
- **Run migrations**: `cd backend && alembic upgrade head`
- **Create new migration**: `cd backend && alembic revision --autogenerate -m "description"`

### Testing
- **Run single test file**: `cd backend && pytest tests/test_filename.py`
- **Run tests with specific marker**: `cd backend && pytest -m "unit"`
- **Frontend tests**: `cd frontend && npm test`
- **E2E tests**: `cd frontend && npm run test:e2e`

## Architecture Overview

### System Architecture
This is a full-stack AI-powered crop yield prediction platform built for the Government of Odisha. The system follows a microservices-like architecture with clear separation between frontend, backend, database, and ML components.

**Key Components:**
- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: FastAPI with Python 3.11+, SQLAlchemy ORM
- **Database**: PostgreSQL for relational data, Redis for caching
- **ML Pipeline**: scikit-learn, TensorFlow for prediction models
- **External APIs**: OpenWeatherMap for weather data

### Frontend Architecture (`frontend/src/`)
```
src/
├── app/                    # Next.js App Router (main routes)
├── components/             # Reusable UI components
├── hooks/                  # Custom React hooks
├── lib/                    # Utility libraries and API clients
├── styles/                 # Global styles and Tailwind config
├── types/                  # TypeScript type definitions
└── utils/                  # Helper functions
```

**Frontend Tech Stack:**
- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS with custom design system (greens #16A085, #1ABC9C, orange accents #E67E22)
- **UI Components**: Custom components with Framer Motion animations
- **Forms**: React Hook Form + Zod validation
- **Charts**: Recharts for data visualization
- **Fonts**: Inter (body), Poppins (headings)
- **i18n**: Multi-language support (English, Hindi, Odia)

### Backend Architecture (`backend/app/`)
```
app/
├── api/                    # API endpoints and routes
├── core/                   # Core functionality (config, database, exceptions)
├── ml/                     # Machine learning models and processing
├── models/                 # SQLAlchemy database models
├── schemas/                # Pydantic schemas for API validation
└── services/               # Business logic services
```

**Backend Tech Stack:**
- **Framework**: FastAPI with automatic API documentation
- **Database**: SQLAlchemy ORM with PostgreSQL
- **Authentication**: JWT tokens with refresh mechanism
- **Caching**: Redis for performance optimization
- **ML Framework**: scikit-learn, TensorFlow for predictions
- **Validation**: Pydantic for request/response schemas
- **Logging**: Structured logging with configurable levels

### Data Flow Architecture
1. **Authentication Flow**: Farmer ID + phone verification with OTP
2. **Data Input Flow**: Soil data, weather data, crop information, optional photo uploads
3. **ML Processing Flow**: Feature engineering → Model inference → Explainable results
4. **Response Flow**: Predictions with confidence scores and actionable recommendations

### ML Pipeline Architecture
- **Feature Engineering**: Soil type mapping, weather pattern analysis, historical data processing
- **Model Types**: Regression models, neural networks, ensemble methods
- **Explainability**: SHAP/LIME for model interpretability
- **Supported Crops**: Rice, wheat, maize, sugarcane, cotton, groundnut, sunflower, sesame, mustard, turmeric, ginger, onion, potato, tomato
- **Soil Types**: Alluvial, red, laterite, coastal_saline, black, forest, hill_soils

## Configuration and Environment

### Environment Variables
**Frontend** (`.env.local`):
```
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=CropPredict
```

**Backend** (`.env`):
```
# Database
DATABASE_URL=postgresql://user:password@localhost:5432/crop_yield_db

# Security
SECRET_KEY=your-super-secret-key
JWT_ALGORITHM=HS256

# External APIs
WEATHER_API_KEY=your-openweather-api-key
SMS_API_KEY=your-sms-api-key

# Feature Flags
ENABLE_ML_PREDICTIONS=true
ENABLE_WEATHER_INTEGRATION=true
ENABLE_SMS_OTP=false
```

### Odisha-Specific Configuration
- **Default Location**: Odisha, India (20.9517°N, 85.0985°E)
- **Timezone**: Asia/Kolkata
- **Languages**: English (`en`), Hindi (`hi`), Odia (`or`)
- **Target Users**: Small-scale farmers in Odisha

## Development Guidelines

### Code Standards
- **Backend**: Use Black for formatting, isort for imports, flake8 for linting
- **Frontend**: ESLint + Prettier configuration (configured in package.json)
- **Commits**: Follow Conventional Commits format
- **Testing**: Maintain minimum 80% code coverage

### Design System
- **Primary Colors**: Green palette (#16A085 primary, #1ABC9C secondary)
- **Accent Colors**: Orange palette (#E67E22 primary, #F39C12 light)
- **Typography**: Inter for body text, Poppins for headings
- **Animation**: Framer Motion for smooth transitions
- **Accessibility**: WCAG 2.1 AA compliance required

### Performance Targets
- **Load Time**: < 2 seconds
- **Prediction Time**: < 5 seconds
- **Lighthouse Score**: > 90
- **ML Model Accuracy**: Target 85%+ on test data

### API Patterns
- **REST API**: Follow RESTful conventions with proper HTTP methods
- **Error Handling**: Structured error responses with error codes
- **Rate Limiting**: 100 requests per minute per IP
- **Authentication**: JWT with Bearer token in Authorization header
- **Pagination**: Use limit/offset with X-Total-Count header

### Testing Strategy
- **Unit Tests**: Test individual functions and components
- **Integration Tests**: Test API endpoints and database operations
- **E2E Tests**: Test complete user workflows
- **ML Model Tests**: Validate model accuracy and performance

### Deployment
- **Frontend**: Vercel (automatic deployment from main branch)
- **Backend**: Railway/Heroku with automatic buildpack detection
- **Database**: PostgreSQL with connection pooling
- **Monitoring**: Structured logging with Sentry integration

### Key Services and APIs
- **Weather Integration**: OpenWeatherMap API for real-time weather data
- **SMS/OTP**: Configurable SMS service for farmer authentication
- **File Uploads**: Support for crop photos (JPG, PNG) up to 10MB
- **Caching**: Redis for weather data and model predictions (TTL: 5-30 minutes)

This platform is specifically designed for the Government of Odisha Electronics & IT Department to support small-scale farmers through AI-driven agricultural insights.