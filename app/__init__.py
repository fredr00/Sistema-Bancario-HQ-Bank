from flask import Flask

def create_app():
    app = Flask(__name__)

    # Registro de rutas
    from .routes import main
    app.register_blueprint(main)

    return app
