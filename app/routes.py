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

@bp.route('/lista_usuarios')
def lista_usuarios():
    """Ruta para la lista de usuarios"""
    return render_template('Modules/Create_User/lista_usuarios.html', title='Lista de Usuarios')

@bp.route('/Editar_usuario')
def editar_usuario():
    """Ruta para editar usuario"""
    return render_template('Modules/Create_User/Editar_usuario.html', title='Editar Usuario')