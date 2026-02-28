from pydantic import BaseModel


class Settings(BaseModel):
    app_name: str = "HR Agency Agentic AI Platform"
    app_version: str = "0.1.0"
    allowed_origins: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]


settings = Settings()
