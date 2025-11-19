

import os
from dotenv import load_dotenv


# Primero cargamos el .env
load_dotenv()

# Ahora sí imprimimos (solo para probar)
print("DATABASE_URL =", os.getenv("DATABASE_URL"))


class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "CLAVE_INSEGURA")

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",


   

        "mysql+pymysql://root:Root@localhost:3307/sistema_bancario"



    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com")
    MAIL_PORT = int(os.getenv("MAIL_PORT", 587))
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.getenv("MAIL_USERNAME")
    MAIL_PASSWORD = os.getenv("MAIL_PASSWORD")
