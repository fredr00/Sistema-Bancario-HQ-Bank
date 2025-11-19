# app/__init__.py
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from config import Config

# Crear objeto DB global
db = SQLAlchemy()

def create_app():
    # Indicar correctamente dónde están Templates y static
    app = Flask(
        __name__,
        template_folder='Templates',   # ✔️ Carpeta real
        static_folder='static'         # ✔️ Carpeta real
    )
    
    # Cargar configuración
    app.config.from_object(Config)

    # Inicializar base de datos
    db.init_app(app)

    # Registrar Blueprint principal
    from app.routes import bp
    app.register_blueprint(bp)

    # Cargar modelos para que SQLAlchemy los registre
    from app import models

    return app
