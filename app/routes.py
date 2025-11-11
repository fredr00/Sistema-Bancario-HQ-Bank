from flask import Blueprint, render_template

bp = Blueprint('main', __name__)

@bp.route('/')
@bp.route('/index')
def index():
    return render_template('index.html', title='Inicio')

@bp.route('/servicios')
def servicios():
    return render_template('Servicios.html', title='Servicios')

# ===== MÓDULO: CUENTAS =====

@bp.route('/gestion_cuentas/registrar')
def registrar_cuentas():
    return render_template('modules/gestion_cuentas/registrar_cuentas.html',
                           title='Registrar Cuenta')

@bp.route('/gestion_cuentas/listar')
def listar_cuentas():
    # demo de datos para que la tabla renderice
    cuentas = [
        {"id": 1, "cliente": "Juan Pérez", "numero": "001-123456",
         "tipo": "Ahorro", "saldo": 1500.75, "estado": "Activa"},
        {"id": 2, "cliente": "María López", "numero": "001-987654",
         "tipo": "Corriente", "saldo": 320.00, "estado": "Inactiva"},
        {"id": 3, "cliente": "Carlos Ruiz", "numero": "002-555111",
         "tipo": "Ahorro", "saldo": 892.10, "estado": "Bloqueada"},
    ]
    return render_template('modules/gestion_cuentas/listar_cuentas.html',
                           title='Cuentas', cuentas=cuentas)

@bp.route('/gestion_cuentas/editar/<int:id_cuenta>')
def editar_cuentas(id_cuenta):
    cuenta = {"id": id_cuenta, "numero": "001-123456", "id_cliente": 17,
              "tipo": "Ahorro", "saldo": 1500.75, "estado": "Activa"}
    return render_template('modules/gestion_cuentas/editar_cuentas.html',
                           title='Editar Cuenta', cuenta=cuenta)
