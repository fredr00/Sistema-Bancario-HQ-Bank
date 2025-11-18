# app/__init__.py
from flask import Flask
<<<<<<< HEAD
<<<<<<< HEAD
from flask_sqlalchemy import SQLAlchemy
from config import Config

db = SQLAlchemy()
=======
<<<<<<< HEAD
from app.routes import bp as main_bp
=======
from app.config import Config
from config import DevelopmentConfig
>>>>>>> origin/base

def create_app():
    app = Flask(__name__)
<<<<<<< HEAD
    app.register_blueprint(main_bp)
    return app
=======
    app.config.from_object(DevelopmentConfig)
>>>>>>> origin/Gestion_Cuentas

def create_app():
    app = Flask(__name__, template_folder='templates', static_folder='static')
    app.config.from_object(Config)

<<<<<<< HEAD
    db.init_app(app)

    from .routes import bp as main_bp
    app.register_blueprint(main_bp)

    from . import models  

    return app
=======
    return app
>>>>>>> origin/base
>>>>>>> origin/Gestion_Cuentas
=======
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
>>>>>>> origin/gestion_operaciones
