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
    return render_template('modules/gestion_operaciones/inicio_operaciones.html', title='Operaciones')



@bp.route('/vista_deposito')
def vista_deposito():
    return render_template('modules/gestion_operaciones/Deposito.html', title='Depósito')




@bp.route('/vista_administracion')
def vista_administracion():
    return render_template('modules/gestion_operaciones/administracion_operaciones.html', title='Administracion')



@bp.route('/tabla_deposito')
def tabla_deposito():
    return render_template('modules/gestion_operaciones/Tabla_Deposito.html', title='Administracion')


@bp.route('/editar_deposito/<int:id>')
def editar_deposito(id):
    """Ruta para editar un depósito específico, acepta el ID."""
    

    return render_template('modules/gestion_operaciones/Editar_Deposito.html', 
                           title=f'Editar Depósito #{id}',
                           deposito_id=id)







@bp.route('/prestamo')
def prestamo():
    return render_template('modules/gestion_operaciones/Prestamo.html', title='Administracion')



@bp.route('/tabla_prestamo')
def tabla_prestamo():
    return render_template('modules/gestion_operaciones/Tabla_Prestamo.html', title='Administracion')


@bp.route('/editar_prestamo/<int:id>')
def editar_prestamo(id):
    """Ruta para editar un depósito específico, acepta el ID."""
    

    return render_template('modules/gestion_operaciones/Editar_Prestamo.html', 
                           title=f'Editar Prestamo #{id}',
                           prestamo_id=id)








@bp.route('/retiro')
def retiro():
    return render_template('modules/gestion_operaciones/Retiro.html', title='Administracion')


@bp.route('/tabla_retiro')
def tabla_retiro():
    return render_template('modules/gestion_operaciones/Tabla_Retiro.html', title='Administracion')


@bp.route('/editar_retiro/<int:id>')
def editar_retiro(id):
    """Ruta para editar un depósito específico, acepta el ID."""
    

    return render_template('modules/gestion_operaciones/Editar_Retiro.html', 
                           title=f'Editar Retiro #{id}',
                           retiro_id=id)







@bp.route('/transferencia')
def transferencia():
    return render_template('modules/gestion_operaciones/Transferencia.html', title='Administracion')


@bp.route('/tabla_transferencia')
def tabla_transferencia():
    return render_template('modules/gestion_operaciones/Tabla_Transferencia.html', title='Administracion')


@bp.route('/editar_transferencia/<int:id>')
def editar_transferencia(id):
    """Ruta para editar un depósito específico, acepta el ID."""
    

    return render_template('modules/gestion_operaciones/Editar_Transferencia.html', 
                           title=f'Editar Transferencia #{id}',
                           transferencia_id=id)

