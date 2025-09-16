# 🌱 Crop Yield Prediction MVP

> **AI-Powered Crop Yield Prediction and Optimization Platform**  
> *Developed for the Government of Odisha Electronics & IT Department*

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.104-009688.svg)](https://fastapi.tiangolo.com/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)](https://www.typescriptlang.org/)

## 📋 Problem Statement

**Problem ID:** 25044  
**Title:** AI-Powered Crop Yield Prediction and Optimization

Develop an AI-based platform to predict crop yields using historical agricultural data, weather patterns, and soil health metrics. The system provides actionable recommendations for farmers to optimize irrigation, fertilization, and pest control, tailored to specific crops and regional conditions.

### Expected Outcome
A scalable software solution (web/mobile app) that helps small-scale farmers increase productivity by **at least 10%** through data-driven insights, with an interface supporting regional languages for accessibility.

## ✨ Key Features

### 🎨 Netflix-Style UI/UX
- **Animated Splash Screen**: Bold title with smooth loading transitions
- **Secure Authentication**: Farmer ID + phone verification with OTP
- **Multilingual Support**: English, Hindi, and Odia languages
- **Responsive Design**: Mobile-first approach with accessibility features

### 🤖 AI-Powered Intelligence
- **Yield Predictions**: Machine learning models using regression and neural networks
- **Explainable AI**: Visual model confidence and prediction reasoning
- **Real-time Weather**: Integration with weather APIs and smart alerts
- **Crop Optimization**: Personalized recommendations for irrigation and fertilization

### 🌾 Agricultural Features
- **Multi-Crop Support**: Rice, wheat, maize, sugarcane, cotton, and more
- **Soil Analysis**: Support for Odisha's soil types (alluvial, red, laterite, etc.)
- **Photo Uploads**: Crop and field image analysis (offline-supported)
- **Historical Data**: Track farm performance and prediction accuracy

### 🎨 Design System
- **Color Palette**: Primary greens (#16A085, #1ABC9C) with orange accents (#E67E22)
- **Typography**: Clean sans-serif fonts (Inter, Poppins)
- **Accessibility**: WCAG 2.1 AA compliance, screen reader support
- **Animations**: Smooth transitions and delightful micro-interactions

## 🏗️ Architecture

```
crop-yield-prediction-mvp/
├── frontend/                 # Next.js React App (TypeScript + Tailwind)
├── backend/                  # FastAPI Python Backend
├── ml-models/               # Machine Learning Pipeline
├── database/                # Database Schema & Migrations
├── docs/                    # Documentation & API Specs
└── tests/                   # Test Suites
```

### Tech Stack

#### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Shadcn/ui components
- **Animations**: Framer Motion
- **Charts**: Recharts for data visualization
- **Forms**: React Hook Form + Zod validation
- **i18n**: Multi-language support

#### Backend
- **Framework**: FastAPI (Python 3.11+)
- **Database**: PostgreSQL with SQLAlchemy
- **Authentication**: JWT with refresh tokens
- **Caching**: Redis for performance
- **ML Framework**: scikit-learn, TensorFlow
- **Weather API**: OpenWeatherMap integration
- **File Storage**: Local/AWS S3 support

#### DevOps
- **Containerization**: Docker & Docker Compose
- **Frontend Deployment**: Vercel
- **Backend Deployment**: Railway/Heroku
- **CI/CD**: GitHub Actions
- **Monitoring**: Structured logging with Sentry

## 🚀 Quick Start

### Prerequisites

- **Node.js** 18.0+ and npm
- **Python** 3.11+
- **PostgreSQL** 14+
- **Redis** 6+ (optional, for caching)

### 1. Clone the Repository

```bash
git clone https://github.com/your-org/crop-yield-prediction-mvp.git
cd crop-yield-prediction-mvp
```

### 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:3000`

### 3. Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set environment variables (create .env file)
echo "DATABASE_URL=postgresql://user:password@localhost:5432/crop_yield_db" > .env
echo "SECRET_KEY=your-secret-key-here" >> .env

# Run the API server
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

The API will be available at `http://localhost:8000`  
API Documentation: `http://localhost:8000/docs`

### 4. Database Setup

```bash
# Create PostgreSQL database
createdb crop_yield_db

# Run migrations (when available)
# alembic upgrade head
```

## 🎯 User Journey

1. **🌅 Splash Screen** → Netflix-style animated loading
2. **🌐 Language Selection** → Choose preferred language (EN/HI/OD)
3. **🔐 Authentication** → Farmer ID + Phone verification
4. **📊 Dashboard** → Farm overview and recent predictions
5. **📝 Data Input** → Soil, weather, crop, and photo inputs
6. **🤖 AI Processing** → ML model generates predictions
7. **📈 Results** → Explainable predictions with recommendations
8. **🎯 Optimization** → Actionable insights for farm improvement

## 📱 Screenshots & Demo

### Splash Screen
![Splash Screen](docs/screenshots/splash-screen.png)
*Netflix-style animated loading with Government of Odisha branding*

### Authentication
![Authentication](docs/screenshots/auth-page.png)
*Secure farmer login with multilingual support*

### Dashboard
![Dashboard](docs/screenshots/dashboard.png)
*Intuitive farm management interface*

### Predictions
![Predictions](docs/screenshots/predictions.png)
*AI-powered yield forecasts with explanations*

## 🔧 Configuration

### Environment Variables

#### Frontend (.env.local)
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
NEXT_PUBLIC_APP_NAME=CropPredict
```

#### Backend (.env)
```bash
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

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm run test
npm run test:e2e
```

### Backend Tests
```bash
cd backend
pytest
pytest --cov=app tests/
```

## 🚢 Deployment

### Frontend (Vercel)
1. Connect GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Backend (Railway)
1. Connect GitHub repository to Railway
2. Set environment variables in Railway dashboard
3. Deploy automatically with Railway's buildpack detection

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up --build

# Production deployment
docker-compose -f docker-compose.prod.yml up -d
```

## 📊 Performance Metrics

### Target Performance
- **Load Time**: < 2 seconds
- **Prediction Time**: < 5 seconds
- **Lighthouse Score**: > 90
- **Accessibility**: WCAG 2.1 AA compliant

### ML Model Performance
- **Accuracy**: Target 85%+ on test data
- **Prediction Confidence**: Visual indicators for model certainty
- **Feature Importance**: SHAP/LIME explanations for transparency

## 🌐 Multilingual Support

| Language | Code | Status | Coverage |
|----------|------|--------|----------|
| English  | `en` | ✅ Complete | 100% |
| Hindi    | `hi` | ✅ Complete | 100% |
| Odia     | `or` | ✅ Complete | 100% |

## 🤝 Contributing

We welcome contributions from developers, agricultural experts, and domain specialists!

### Development Workflow
1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

### Code Standards
- **Frontend**: ESLint + Prettier configuration
- **Backend**: Black + isort + flake8
- **Commits**: Conventional Commits format
- **Testing**: Minimum 80% code coverage

## 📚 Documentation

- **API Documentation**: Available at `/docs` when running backend
- **Architecture Guide**: [docs/architecture.md](docs/architecture.md)
- **Deployment Guide**: [docs/deployment.md](docs/deployment.md)
- **User Guide**: [docs/user-guide.md](docs/user-guide.md)

## 🛡️ Security

- **Authentication**: JWT tokens with refresh mechanism
- **Rate Limiting**: API endpoint protection
- **Input Validation**: Comprehensive data sanitization
- **HTTPS**: Enforced in production
- **Data Privacy**: GDPR-compliant data handling

## 📈 Roadmap

### Phase 1 (MVP) ✅
- [x] Netflix-style UI/UX implementation
- [x] Multilingual authentication system
- [x] Backend API structure
- [x] Basic ML model integration
- [ ] Weather API integration
- [ ] Dashboard and prediction interface

### Phase 2 (Enhanced Features)
- [ ] Advanced ML models (ensemble methods)
- [ ] Offline-first mobile support
- [ ] Real-time notifications
- [ ] Farm management tools
- [ ] Community features

### Phase 3 (Scale & Optimization)
- [ ] Performance optimization
- [ ] Advanced analytics
- [ ] Integration with government systems
- [ ] Market price predictions
- [ ] Supply chain optimization

## 🏆 Awards & Recognition

This project is developed for the **Government of Odisha** under the **Electronics & IT Department** initiative to support small-scale farmers through technology-driven agricultural solutions.

## 📞 Support & Contact

- **Project Lead**: Electronics & IT Department, Government of Odisha
- **Email**: support@croppredict.odisha.gov.in
- **Website**: [croppredict.odisha.gov.in](https://croppredict.odisha.gov.in)
- **Issues**: [GitHub Issues](https://github.com/your-org/crop-yield-prediction-mvp/issues)

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

<div align="center">
  <img src="docs/images/odisha-logo.png" alt="Government of Odisha" width="100">
  <br>
  <strong>Empowering Farmers Through AI</strong>
  <br>
  <em>Government of Odisha - Electronics & IT Department</em>
</div>

---

## 🙏 Acknowledgments

- Government of Odisha for providing the platform and support
- Open-source community for amazing tools and libraries
- Agricultural experts for domain knowledge
- Farmers of Odisha for their valuable feedback and insights

**Built with ❤️ for the farmers of Odisha**