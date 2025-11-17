# app/__init__.py
from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from config import Config

# Crear objeto DB global
db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    # Inicializar base de datos
    db.init_app(app)

    # Registrar Blueprints
    from app.routes import bp
    app.register_blueprint(bp)

    # Importar todos los modelos (muy importante)
    from app.models import Transaccion

    return app
