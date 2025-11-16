from flask import Flask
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

    # Registrar las rutas
    from app import routes
    app.register_blueprint(routes.bp)

    return app
>>>>>>> origin/base
