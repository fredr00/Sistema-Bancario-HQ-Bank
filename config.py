import os
from dotenv import load_dotenv

load_dotenv()

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "CLAVE_INSEGURA")

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:roothq@localhost:3307/sistema_bancario"
    )

    SQLALCHEMY_TRACK_MODIFICATIONS = False
