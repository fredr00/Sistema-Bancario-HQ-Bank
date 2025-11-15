from flask import Flask

def create_app():
    app = Flask(__name__)

    # Importa el blueprint definido como `bp` en app/routes.py
    from .routes import bp
    app.register_blueprint(bp)

    return app
