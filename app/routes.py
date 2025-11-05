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

@bp.route('/registrar_clientes')
def registrar_clientes():
    """Ruta para registrar clientes"""
    return render_template('Modules/Registro_Clientes/Registrar_Clientes.html', title='Registrar Clientes')
