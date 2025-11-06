from flask import Blueprint, render_template

bp = Blueprint('main', __name__)

@bp.route('/')
@bp.route('/index')
def index():
    """Ruta principal de la aplicación"""
    return render_template('index.html', title='Inicio')

@bp.route('/servicios')
def servicios():
    """Ruta de servicios"""
    return render_template('Servicios.html', title='Servicios')

@bp.route('/registrar')
def registrar_usuario():
    """Ruta para registrar usuario"""
    return render_template('Modules/Create_User/registrar_User.html', title='Registrar Usuario')
