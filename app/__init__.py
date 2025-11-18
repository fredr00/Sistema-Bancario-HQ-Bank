from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from config import Config

# Crear objeto DB global
db = SQLAlchemy()

def create_app():
    app = Flask(__name__, template_folder='templates', static_folder='static')
    
    # Cargar configuración
    app.config.from_object(Config)

    # Inicializar base de datos
    db.init_app(app)

    # Registrar Blueprints
    from app.routes import bp
    app.register_blueprint(bp)

    # Importar modelos (muy importante para que SQLAlchemy los detecte)
    from app import models

    return app
