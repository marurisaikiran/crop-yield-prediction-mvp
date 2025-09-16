"""
Application Configuration Settings

Centralized configuration management using Pydantic Settings.
"""

import secrets
from typing import List, Optional
from functools import lru_cache

from pydantic import Field, ValidationError
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """Application settings with environment variable support."""
    
    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore"
    )
    
    # Application Settings
    APP_NAME: str = "Crop Yield Prediction API"
    APP_VERSION: str = "1.0.0"
    ENVIRONMENT: str = Field(default="development", regex="^(development|staging|production)$")
    DEBUG: bool = Field(default=True)
    
    # API Configuration
    API_V1_STR: str = "/api/v1"
    
    # Security
    SECRET_KEY: str = Field(default_factory=lambda: secrets.token_urlsafe(32))
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    REFRESH_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 30  # 30 days
    
    # JWT Settings
    JWT_ALGORITHM: str = "HS256"
    JWT_ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    JWT_REFRESH_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 30  # 30 days
    
    # CORS Settings
    CORS_ORIGINS: List[str] = Field(default=[
        "http://localhost:3000",
        "http://localhost:3001", 
        "https://crop-yield-prediction.vercel.app",
        "https://croppredict.odisha.gov.in"
    ])
    
    ALLOWED_HOSTS: List[str] = Field(default=[
        "localhost",
        "127.0.0.1",
        "0.0.0.0",
        "crop-yield-prediction-api.railway.app",
        "api.croppredict.odisha.gov.in"
    ])
    
    # Database Settings
    DATABASE_URL: Optional[str] = Field(
        default="postgresql://user:password@localhost:5432/crop_yield_db"
    )
    DATABASE_POOL_SIZE: int = 10
    DATABASE_POOL_OVERFLOW: int = 20
    DATABASE_POOL_TIMEOUT: int = 30
    
    # Redis Settings
    REDIS_URL: Optional[str] = Field(default="redis://localhost:6379/0")
    REDIS_CACHE_TTL: int = 300  # 5 minutes
    
    # File Upload Settings
    UPLOAD_DIR: str = "static/uploads"
    MAX_UPLOAD_SIZE: int = 10 * 1024 * 1024  # 10MB
    ALLOWED_EXTENSIONS: List[str] = Field(default=[
        ".jpg", ".jpeg", ".png", ".gif", ".webp",
        ".pdf", ".csv", ".xlsx"
    ])
    
    # External API Settings
    WEATHER_API_KEY: Optional[str] = Field(default=None)
    WEATHER_API_BASE_URL: str = "https://api.openweathermap.org/data/2.5"
    WEATHER_CACHE_TTL: int = 1800  # 30 minutes
    
    # SMS/OTP Settings
    SMS_API_KEY: Optional[str] = Field(default=None)
    SMS_API_URL: Optional[str] = Field(default=None)
    OTP_EXPIRE_MINUTES: int = 10
    
    # ML Model Settings
    ML_MODELS_DIR: str = "app/ml/models"
    MODEL_CACHE_TTL: int = 3600  # 1 hour
    PREDICTION_TIMEOUT: int = 30  # seconds
    
    # Logging Settings
    LOG_LEVEL: str = Field(default="INFO", regex="^(DEBUG|INFO|WARNING|ERROR|CRITICAL)$")
    LOG_FORMAT: str = "json"
    
    # Rate Limiting
    RATE_LIMIT_REQUESTS: int = 100
    RATE_LIMIT_PERIOD: int = 60  # seconds
    
    # Monitoring
    SENTRY_DSN: Optional[str] = Field(default=None)
    ENABLE_METRICS: bool = True
    
    # Feature Flags
    ENABLE_ML_PREDICTIONS: bool = True
    ENABLE_WEATHER_INTEGRATION: bool = True
    ENABLE_SMS_OTP: bool = False  # Disabled by default for development
    ENABLE_CACHING: bool = True
    
    # Odisha Specific Settings
    DEFAULT_LOCATION: dict = Field(default={
        "state": "Odisha",
        "country": "India",
        "timezone": "Asia/Kolkata",
        "coordinates": {
            "latitude": 20.9517,
            "longitude": 85.0985
        }
    })
    
    SUPPORTED_LANGUAGES: List[str] = Field(default=["en", "hi", "or"])
    DEFAULT_LANGUAGE: str = "en"
    
    # Crop Types supported in Odisha
    SUPPORTED_CROPS: List[str] = Field(default=[
        "rice", "wheat", "maize", "sugarcane", "cotton",
        "groundnut", "sunflower", "sesame", "mustard",
        "turmeric", "ginger", "onion", "potato", "tomato"
    ])
    
    # Soil Types common in Odisha
    SOIL_TYPES: List[str] = Field(default=[
        "alluvial", "red", "laterite", "coastal_saline",
        "black", "forest", "hill_soils"
    ])
    
    @property
    def database_url_async(self) -> str:
        """Get async database URL for asyncpg."""
        if self.DATABASE_URL:
            return self.DATABASE_URL.replace("postgresql://", "postgresql+asyncpg://")
        return "postgresql+asyncpg://user:password@localhost:5432/crop_yield_db"
    
    @property
    def is_development(self) -> bool:
        """Check if running in development environment."""
        return self.ENVIRONMENT == "development"
    
    @property
    def is_production(self) -> bool:
        """Check if running in production environment."""
        return self.ENVIRONMENT == "production"
    
    def get_cors_origins(self) -> List[str]:
        """Get CORS origins based on environment."""
        if self.is_development:
            return [
                "http://localhost:3000",
                "http://localhost:3001",
                "http://127.0.0.1:3000"
            ]
        return self.CORS_ORIGINS
    
    def get_log_config(self) -> dict:
        """Get logging configuration."""
        return {
            "version": 1,
            "disable_existing_loggers": False,
            "formatters": {
                "default": {
                    "format": "[%(asctime)s] %(levelname)s in %(module)s: %(message)s",
                },
                "json": {
                    "format": "%(asctime)s %(name)s %(levelname)s %(message)s",
                    "class": "pythonjsonlogger.jsonlogger.JsonFormatter"
                }
            },
            "handlers": {
                "console": {
                    "class": "logging.StreamHandler",
                    "formatter": "json" if self.LOG_FORMAT == "json" else "default",
                    "level": self.LOG_LEVEL
                }
            },
            "root": {
                "level": self.LOG_LEVEL,
                "handlers": ["console"]
            }
        }


@lru_cache()
def get_settings() -> Settings:
    """Get cached settings instance."""
    try:
        return Settings()
    except ValidationError as e:
        print(f"❌ Configuration error: {e}")
        raise


# Export settings instance
settings = get_settings()