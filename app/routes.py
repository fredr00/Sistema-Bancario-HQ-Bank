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

@bp.route('/vista_operaciones')
def vista_operaciones():
    """Ruta de vista_operaciones"""
    return render_template('modules/gestion_operaciones/vista_operaciones.html', title='Operaciones')

@bp.route('/vista_clientes')
def vista_clientes():
    """Ruta de vista_clientes"""
    return render_template('Modules/Registro_Clientes/Registrar_Clientes.html', title='Clientes')

@bp.route('/editar_clientes')
def editar_clientes():
    """Ruta de editar_clientes"""
    return render_template('Modules/Registro_Clientes/Editar_Clientes.html', title='Clientes')

@bp.route('/tabla_clientes')
def tabla_clientes():
    """Ruta de tabla_clientes"""
    return render_template('Modules/Registro_Clientes/Tabla_Clientes.html', title='Clientes')


