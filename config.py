import os
from dotenv import load_dotenv

<<<<<<< HEAD
load_dotenv()  
=======
load_dotenv()  # Carga variables de .env
>>>>>>> origin/gestion_operaciones

class Config:
    SECRET_KEY = os.getenv("SECRET_KEY", "CLAVE_INSEGURA")

<<<<<<< HEAD
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:roothq@localhost/sistema_bancario"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

=======
   
    #  CONFIGURACIÓN BASE DE DATOS
    
    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "mysql+pymysql://root:admin123@localhost/sistema_bancario"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False


    #  CONFIGURACIÓN DE CORREO
  
>>>>>>> origin/gestion_operaciones
    MAIL_SERVER = os.getenv("MAIL_SERVER", "smtp.gmail.com")
    MAIL_PORT = int(os.getenv("MAIL_PORT", 587))
    MAIL_USE_TLS = True
    MAIL_USERNAME = os.getenv("MAIL_USERNAME")
    MAIL_PASSWORD = os.getenv("MAIL_PASSWORD")
