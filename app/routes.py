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


@bp.route('/gestion_cuentas')
def gestion_cuentas():
    """Ruta de gestión de cuentas"""
    return render_template('modules/gestion_cuentas.html', title='Gestión de Cuentas')
