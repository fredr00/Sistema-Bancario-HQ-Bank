# app/__init__.py
from flask import Flask
from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()


def create_app():
    app = Flask(__name__)

    # ⬅️ OJO: config.py está en la RAÍZ del proyecto, no dentro de app/
    from config import Config
    app.config.from_object(Config)

    # Debug: ver qué URI está usando realmente Flask
    print(">>> URI QUE USA FLASK:", app.config["SQLALCHEMY_DATABASE_URI"])

    # Inicializar SQLAlchemy
    db.init_app(app)

    # Registrar blueprint principal
    from .routes import bp as main_bp
    app.register_blueprint(main_bp)

    return app
