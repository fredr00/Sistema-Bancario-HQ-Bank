from flask import Flask

# Inicializamos la app
app = Flask(__name__)

# Importamos y registramos el Blueprint principal
from app.routes import bp as main_bp
app.register_blueprint(main_bp)
