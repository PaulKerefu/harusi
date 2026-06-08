from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_env: str = "local"
    database_url: str = "postgresql://postgres:postgres@localhost:5432/harusi_yangu"
    redis_url: str = "redis://localhost:6379/0"
    anthropic_api_key: str | None = None
    africas_talking_username: str | None = None
    africas_talking_api_key: str | None = None
    beem_api_key: str | None = None
    beem_secret_key: str | None = None
    selcom_vendor: str | None = None
    selcom_api_key: str | None = None
    selcom_api_secret: str | None = None
    meta_whatsapp_token: str | None = None

    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")


settings = Settings()

