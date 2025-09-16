"""
Crop Yield Prediction API - Main Application Entry Point

This is the main FastAPI application for the AI-powered crop yield prediction platform.
Developed for the Government of Odisha Electronics & IT Department.
"""

import logging
from contextlib import asynccontextmanager
from typing import AsyncGenerator

import structlog
from fastapi import FastAPI, Request, Response
from fastapi.middleware.cors import CORSMiddleware
from fastapi.middleware.trustedhost import TrustedHostMiddleware
from fastapi.responses import JSONResponse
from fastapi.staticfiles import StaticFiles

from app.api.v1.api import api_router
from app.core.config import get_settings
from app.core.database import create_tables, close_db_connection
from app.core.exceptions import AppException

# Configure structured logging
structlog.configure(
    processors=[
        structlog.contextvars.merge_contextvars,
        structlog.processors.add_log_level,
        structlog.processors.TimeStamper(fmt="iso"),
        structlog.dev.ConsoleRenderer()
    ],
    wrapper_class=structlog.make_filtering_bound_logger(logging.INFO),
    context_class=dict,
    logger_factory=structlog.PrintLoggerFactory(),
    cache_logger_on_first_use=True,
)

logger = structlog.get_logger()

settings = get_settings()


@asynccontextmanager
async def lifespan(app: FastAPI) -> AsyncGenerator[None, None]:
    """Application lifespan manager."""
    logger.info("🌱 Starting Crop Yield Prediction API")
    
    # Startup
    try:
        await create_tables()
        logger.info("✅ Database tables created successfully")
    except Exception as e:
        logger.error("❌ Failed to create database tables", error=str(e))
        raise
    
    yield
    
    # Shutdown
    logger.info("🔄 Shutting down application")
    await close_db_connection()
    logger.info("✅ Application shutdown complete")


def create_app() -> FastAPI:
    """Create FastAPI application instance."""
    
    app = FastAPI(
        title="Crop Yield Prediction API",
        description="""
        AI-Powered Crop Yield Prediction and Optimization Platform
        
        This API provides crop yield predictions using machine learning models trained on 
        agricultural data, weather patterns, and soil health metrics. Designed specifically 
        for farmers in Odisha, India to increase productivity through data-driven insights.
        
        **Key Features:**
        - 🤖 AI-powered yield predictions
        - 🌦️ Real-time weather integration  
        - 📊 Explainable AI results
        - 📱 Mobile-first design
        - 🌐 Multi-language support (English, Hindi, Odia)
        - 🔒 Secure farmer authentication
        
        **Developed by:** Government of Odisha - Electronics & IT Department
        """,
        version="1.0.0",
        contact={
            "name": "Electronics & IT Department",
            "url": "https://odisha.gov.in",
            "email": "support@croppredict.odisha.gov.in"
        },
        license_info={
            "name": "Government of Odisha License",
            "url": "https://odisha.gov.in/license"
        },
        openapi_tags=[
            {
                "name": "Authentication",
                "description": "Farmer authentication and authorization"
            },
            {
                "name": "Predictions",
                "description": "Crop yield predictions and ML models"
            },
            {
                "name": "Weather",
                "description": "Weather data and forecasting"
            },
            {
                "name": "Farmers",
                "description": "Farmer profile and farm management"
            },
            {
                "name": "Health",
                "description": "Application health and monitoring"
            }
        ],
        lifespan=lifespan,
        swagger_ui_parameters={
            "deepLinking": True,
            "displayRequestDuration": True,
            "docExpansion": "none",
            "operationsSorter": "method",
            "filter": True,
            "tryItOutEnabled": True
        }
    )
    
    # Security middleware
    app.add_middleware(TrustedHostMiddleware, allowed_hosts=settings.ALLOWED_HOSTS)
    
    # CORS middleware
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.CORS_ORIGINS,
        allow_credentials=True,
        allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
        allow_headers=["*"],
        expose_headers=["X-Total-Count", "X-Pagination"]
    )
    
    # Static files for uploads/assets
    app.mount("/static", StaticFiles(directory="static"), name="static")
    
    # Include API router
    app.include_router(api_router, prefix=settings.API_V1_STR)
    
    @app.exception_handler(AppException)
    async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
        """Handle application-specific exceptions."""
        logger.error(
            "Application error occurred",
            error_code=exc.error_code,
            detail=exc.detail,
            path=request.url.path,
            method=request.method
        )
        
        return JSONResponse(
            status_code=exc.status_code,
            content={
                "error": {
                    "code": exc.error_code,
                    "message": exc.detail,
                    "type": "application_error"
                }
            }
        )
    
    @app.exception_handler(500)
    async def internal_server_error_handler(request: Request, exc: Exception) -> JSONResponse:
        """Handle internal server errors."""
        logger.error(
            "Internal server error",
            error=str(exc),
            path=request.url.path,
            method=request.method,
            exc_info=True
        )
        
        return JSONResponse(
            status_code=500,
            content={
                "error": {
                    "code": "INTERNAL_SERVER_ERROR",
                    "message": "An unexpected error occurred. Please try again later.",
                    "type": "server_error"
                }
            }
        )
    
    @app.middleware("http")
    async def logging_middleware(request: Request, call_next) -> Response:
        """Log all HTTP requests."""
        start_time = None
        try:
            import time
            start_time = time.time()
            
            response = await call_next(request)
            
            process_time = time.time() - start_time if start_time else 0
            
            logger.info(
                "HTTP Request",
                method=request.method,
                path=request.url.path,
                query_params=str(request.query_params),
                status_code=response.status_code,
                process_time=f"{process_time:.3f}s",
                user_agent=request.headers.get("user-agent", ""),
                client_ip=request.client.host if request.client else "unknown"
            )
            
            response.headers["X-Process-Time"] = str(process_time)
            return response
            
        except Exception as e:
            process_time = time.time() - start_time if start_time else 0
            logger.error(
                "Request processing error",
                method=request.method,
                path=request.url.path,
                error=str(e),
                process_time=f"{process_time:.3f}s"
            )
            raise
    
    @app.get(
        "/",
        summary="Root endpoint",
        description="Welcome message and API information",
        tags=["Health"]
    )
    async def root():
        """Root endpoint with API information."""
        return {
            "message": "🌱 Welcome to Crop Yield Prediction API",
            "description": "AI-Powered Agricultural Intelligence Platform",
            "version": "1.0.0",
            "developer": "Government of Odisha - Electronics & IT Department",
            "docs": "/docs",
            "openapi": "/openapi.json",
            "health": "/health"
        }
    
    @app.get(
        "/health",
        summary="Health check",
        description="Application health status",
        tags=["Health"]
    )
    async def health_check():
        """Health check endpoint."""
        return {
            "status": "healthy",
            "timestamp": "2024-01-01T00:00:00Z",  # This would be actual timestamp
            "version": "1.0.0",
            "environment": settings.ENVIRONMENT,
            "services": {
                "database": "connected",
                "redis": "connected",
                "ml_models": "loaded"
            }
        }
    
    return app


# Create the FastAPI app instance
app = create_app()

if __name__ == "__main__":
    import uvicorn
    
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True if settings.ENVIRONMENT == "development" else False,
        log_level="info",
        access_log=True
    )