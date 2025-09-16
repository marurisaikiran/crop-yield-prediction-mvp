"""
API Router Setup

Main API router that includes all endpoint modules.
"""

from fastapi import APIRouter

# Import all route modules
# from app.api.v1.auth import router as auth_router
# from app.api.v1.predictions import router as predictions_router
# from app.api.v1.weather import router as weather_router
# from app.api.v1.farmers import router as farmers_router

api_router = APIRouter()

# Include route modules
# api_router.include_router(auth_router, prefix="/auth", tags=["Authentication"])
# api_router.include_router(predictions_router, prefix="/predictions", tags=["Predictions"])
# api_router.include_router(weather_router, prefix="/weather", tags=["Weather"])
# api_router.include_router(farmers_router, prefix="/farmers", tags=["Farmers"])

# Placeholder endpoints for MVP demo
@api_router.get("/status")
async def api_status():
    """API status endpoint."""
    return {
        "status": "online",
        "message": "Crop Yield Prediction API is running",
        "version": "1.0.0"
    }