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

@bp.route('/registrar_usuario')
def registrar_usuario():
    """Ruta para el formulario de registro"""
    return render_template('Modules/Create_User/registrar_User.html', title='Registrar Usuario')

















@bp.route('/transaccion')
def transaccion():
    return render_template('modules/gestion_operaciones/Transaccion.html', title='Administracion')


@bp.route('/historial_transaccion')
def historial_transaccion():
    return render_template('modules/gestion_operaciones/Historial_Transaccion.html', title='Administracion')








