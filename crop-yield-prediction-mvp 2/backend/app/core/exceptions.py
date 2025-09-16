"""
Application Exception Classes

Custom exceptions for better error handling and user feedback.
"""

from typing import Optional, Dict, Any


class AppException(Exception):
    """Base application exception."""
    
    def __init__(
        self,
        detail: str,
        status_code: int = 400,
        error_code: str = "APP_ERROR",
        extra_data: Optional[Dict[str, Any]] = None
    ):
        self.detail = detail
        self.status_code = status_code
        self.error_code = error_code
        self.extra_data = extra_data or {}
        super().__init__(detail)


class AuthenticationException(AppException):
    """Authentication related exceptions."""
    
    def __init__(self, detail: str = "Authentication failed"):
        super().__init__(
            detail=detail,
            status_code=401,
            error_code="AUTH_ERROR"
        )


class AuthorizationException(AppException):
    """Authorization related exceptions."""
    
    def __init__(self, detail: str = "Not authorized"):
        super().__init__(
            detail=detail,
            status_code=403,
            error_code="AUTHORIZATION_ERROR"
        )


class ValidationException(AppException):
    """Data validation exceptions."""
    
    def __init__(self, detail: str = "Validation failed", field_errors: Optional[Dict] = None):
        super().__init__(
            detail=detail,
            status_code=422,
            error_code="VALIDATION_ERROR",
            extra_data={"field_errors": field_errors} if field_errors else {}
        )


class MLModelException(AppException):
    """Machine learning model exceptions."""
    
    def __init__(self, detail: str = "ML model error"):
        super().__init__(
            detail=detail,
            status_code=500,
            error_code="ML_MODEL_ERROR"
        )


class WeatherAPIException(AppException):
    """Weather API related exceptions."""
    
    def __init__(self, detail: str = "Weather API error"):
        super().__init__(
            detail=detail,
            status_code=503,
            error_code="WEATHER_API_ERROR"
        )