from flask import Blueprint, render_template

bp = Blueprint('main', __name__)

@bp.route('/')
@bp.route('/index')
def index():
    return render_template('index.html', title='Inicio')

@bp.route('/servicios')
def servicios():
    return render_template('Servicios.html', title='Servicios')

@bp.route('/gestion_cuentas/registrar')
def registrar_cuentas():
    return render_template('modules/gestion_cuentas/registrar_cuentas.html', title='Registrar cuenta')

@bp.route('/gestion_cuentas/listar')
def listar_cuentas():
    return render_template('modules/gestion_cuentas/listar_cuentas.html', title='Listar cuentas')

@bp.route('/gestion_cuentas/editar/<int:cuenta_id>')
def editar_cuentas(cuenta_id):
    return render_template('modules/gestion_cuentas/editar_cuentas.html', title='Editar cuenta', cuenta_id=cuenta_id)
