"""
Application configuration settings
"""

from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings"""
    
    # API Settings
    API_V1_STR: str = "/api"
    PROJECT_NAME: str = "LTA ML API"
    
    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",  # Vite default port
        "http://127.0.0.1:3000",
        "http://127.0.0.1:5173",
    ]
    
    # Data paths
    DATA_DIR: str = "../data"
    COORDINATES_FILE: str = "../data/coordinates/LTA_Coordinates_Complete.csv"
    
    # Model constants
    DMAX: float = 19.1  # Maximum diameter in cm
    L: float = 81.2     # Total length in cm
    A_PARAM: float = 22.9 / 19.1  # Calculated parameter
    
    class Config:
        case_sensitive = True
        env_file = ".env"


settings = Settings()
