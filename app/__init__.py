from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from config import Config   # <--- corregido

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)

    # Cargar configuración
    app.config.from_object(Config)

    # Inicializar SQLAlchemy
    db.init_app(app)

    # Registrar blueprints
    from app.routes import bp as main_bp
    app.register_blueprint(main_bp)

    return app
