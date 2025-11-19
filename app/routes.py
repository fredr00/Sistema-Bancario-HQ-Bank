from flask import Blueprint, render_template, request, redirect, url_for, flash, jsonify
from werkzeug.security import generate_password_hash
from sqlalchemy.exc import IntegrityError

from app import db
from app.models import Usuario, Cliente, Cuenta   # ← necesario

bp = Blueprint('main', __name__, template_folder='Templates', static_folder='static')

# ======================================
#               INICIO
# ======================================
@bp.route('/')
@bp.route('/index')
def index():
    return render_template('index.html', title='Inicio')

# ======================================
#         GESTIÓN DE CUENTAS
# ======================================

# 🔵 LISTAR CUENTAS
@bp.route('/cuentas')
def listar_cuentas():

    cuentas = (db.session.query(Cuenta, Cliente)
               .join(Cliente, Cuenta.id_cliente == Cliente.id_cliente)
               .order_by(Cuenta.fecha_creacion.desc())
               .all())

    total_cuentas = len(cuentas)
    total_activas = sum(1 for c, cli in cuentas if c.estado == "Activa")
    total_inactivas = sum(1 for c, cli in cuentas if c.estado == "Inactiva")
    saldo_total = sum(float(c.saldo) for c, cli in cuentas)

    return render_template(
        'modules/gestion_cuentas/listar_cuentas.html',
        title='Listar cuentas',
        cuentas=cuentas,
        total_cuentas=total_cuentas,
        total_activas=total_activas,
        total_inactivas=total_inactivas,
        saldo_total=saldo_total
    )


# 🟢 FORMULARIO: REGISTRAR CUENTA
@bp.route('/cuentas/registrar', methods=['GET'])
def registrar_cuentas():

    clientes = Cliente.query.order_by(Cliente.nombre).all()

    return render_template(
        'modules/gestion_cuentas/registrar_cuentas.html',
        title='Registrar cuenta',
        clientes=clientes
    )


# 🟢 POST: PROCESAR REGISTRO
@bp.route('/cuentas/registrar', methods=['POST'])
def procesar_registro_cuenta():

    id_cliente = request.form.get("id_cliente")
    numero_cuenta = request.form.get("numero_cuenta")
    tipo_cuenta = request.form.get("tipo_cuenta")
    tipo_moneda = request.form.get("tipo_moneda")
    saldo = request.form.get("saldo")
    estado = request.form.get("estado")

    nueva = Cuenta(
        id_cliente=id_cliente,
        numero_cuenta=numero_cuenta,
        tipo_cuenta=tipo_cuenta,
        tipo_moneda=tipo_moneda,
        saldo=saldo,
        estado=estado
    )

    db.session.add(nueva)
    db.session.commit()

    flash("Cuenta registrada correctamente.", "success")
    return redirect(url_for('main.listar_cuentas'))


# 🟡 FORMULARIO: EDITAR CUENTA
@bp.route('/cuentas/editar/<int:cuenta_id>', methods=['GET'])
def editar_cuentas(cuenta_id):

    cuenta = Cuenta.query.get_or_404(cuenta_id)
    clientes = Cliente.query.order_by(Cliente.nombre).all()

    return render_template(
        'modules/gestion_cuentas/editar_cuentas.html',
        title='Editar cuenta',
        cuenta=cuenta,
        clientes=clientes
    )


# 🟡 POST: PROCESAR EDICIÓN
@bp.route('/cuentas/editar/<int:cuenta_id>', methods=['POST'])
def procesar_editar_cuenta(cuenta_id):

    cuenta = Cuenta.query.get_or_404(cuenta_id)

    cuenta.id_cliente = request.form.get("id_cliente")
    cuenta.numero_cuenta = request.form.get("numero_cuenta")
    cuenta.tipo_cuenta = request.form.get("tipo_cuenta")
    cuenta.tipo_moneda = request.form.get("tipo_moneda")
    cuenta.saldo = request.form.get("saldo")
    cuenta.estado = request.form.get("estado")

    db.session.commit()

    flash("Cuenta actualizada correctamente.", "success")
    return redirect(url_for('main.listar_cuentas'))
