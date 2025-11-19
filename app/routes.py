from flask import render_template, request, redirect, url_for, flash, Blueprint, jsonify
from werkzeug.security import generate_password_hash
from sqlalchemy.exc import IntegrityError
from sqlalchemy import text
from app.models import Usuario, Transaccion
from app import db


bp = Blueprint('main', __name__, template_folder='Templates', static_folder='static')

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

@bp.route('/')
@bp.route('/index')
def index():
    return render_template('index.html', title='Inicio')

@bp.route('/registrar_cuentas')
def registrar_cuentas():
    return render_template('modules/gestion_cuentas/registrar_cuentas.html', title='Registrar cuenta')

@bp.route('/registrar_usuario', methods=['GET'])
def registrar_usuario():
    # muestra el formulario
    return render_template('Modules/Create_User/registrar_User.html', title='Registrar Usuario')

@bp.route('/registrar_usuario', methods=['POST'])
def registrar_usuario_api():
    # intentar JSON primero
    data = request.get_json(silent=True)

    # si no hay JSON, tomar request.form (form-urlencoded)
    if not data:
        # request.form es un ImmutableMultiDict; convertimos a dict
        data = request.form.to_dict()

    # Para DEBUG: imprime headers y el body crudo (quita en producción)
    print("HEADERS:", dict(request.headers))
    print("RAW DATA:", request.get_data().decode(errors='ignore'))
    print("PARSED DATA:", data)

    # validaciones mínimas
    nombre = (data.get('nombre') or '').strip()
    correo = (data.get('correo') or '').strip().lower()
    usuario_nombre = (data.get('usuario') or '').strip()
    password = data.get('password') or ''
    password_confirm = data.get('password_confirm') or ''

    if not (nombre and correo and usuario_nombre):
        return jsonify({"status":"error","message":"Complete los campos obligatorios."}), 400
    if password != password_confirm:
        return jsonify({"status":"error","message":"Las contraseñas no coinciden."}), 400

    nuevo = Usuario(
        nombre=nombre,
        apellidos=data.get('apellidos'),
        documento_identidad=data.get('documento_identidad'),
        correo=correo,
        telefono=data.get('telefono'),
        direccion=data.get('direccion'),
        usuario=usuario_nombre,
        password=generate_password_hash(password)
    )

    try:
        db.session.add(nuevo)
        db.session.commit()
        return jsonify({"status":"success","message":"Usuario registrado correctamente."}), 201

    except IntegrityError:
        db.session.rollback()
        # detectar duplicados
        if Usuario.query.filter_by(documento_identidad=data.get('documento_identidad')).first():
            msg = "El documento ya está registrado."
        elif Usuario.query.filter_by(correo=correo).first():
            msg = "El correo ya está registrado."
        elif Usuario.query.filter_by(usuario=usuario_nombre).first():
            msg = "El nombre de usuario ya está en uso."
        else:
            msg = "Datos duplicados."
        return jsonify({"status":"error","message":msg}), 400

    except Exception as e:
        db.session.rollback()
        print("ERROR crear usuario:", e)
        return jsonify({"status":"error","message":"Error interno del servidor."}), 500

@bp.route('/vista_operaciones')
def vista_operaciones():
    """Ruta de vista_operaciones"""
    return render_template('modules/gestion_operaciones/vista_operaciones.html', title='Operaciones')

@bp.route('/lista_usuarios')
def lista_usuarios():
    usuarios = Usuario.query.order_by(Usuario.id_usuario.desc()).all()
    return render_template('Modules/Create_User/lista_usuarios.html', title='Lista de Usuarios', usuarios=usuarios)

@bp.route('/Editar_usuario/<int:id_usuario>', methods=['GET'])
def editar_usuario(id_usuario):
    usuario = Usuario.query.get_or_404(id_usuario)
    return render_template('Modules/Create_User/Editar_usuario.html', title='Editar Usuario', usuario=usuario)

@bp.route('/Editar_usuario/<int:id_usuario>', methods=['POST'])
def actualizar_usuario(id_usuario):
    usuario = Usuario.query.get_or_404(id_usuario)

    # extraer campos del form
    nombre = request.form.get('nombre', '').strip()
    apellidos = request.form.get('apellidos', '').strip()
    documento = request.form.get('documento_identidad', '').strip()
    correo = request.form.get('correo', '').strip().lower()
    telefono = request.form.get('telefono', '').strip()
    direccion = request.form.get('direccion', '').strip()
    usuario_username = request.form.get('usuario', '').strip()
    rol = request.form.get('rol', usuario.rol)
    estado = request.form.get('estado', usuario.estado)
    fecha_registro = request.form.get('fecha_registro')  # si quieres actualizarla

    # validaciones mínimas
    if not (nombre and apellidos and documento and correo and usuario_username):
        flash("Complete los campos obligatorios.", "danger")
        return redirect(url_for('main.editar_usuario', id_usuario=id_usuario))

    # si el usuario cambió la contraseña y no está vacía -> hashearla
    nueva_password = request.form.get('password', '')
    if nueva_password:
        usuario.password = generate_password_hash(nueva_password)

    # asignar campos
    usuario.nombre = nombre
    usuario.apellidos = apellidos
    usuario.documento_identidad = documento
    usuario.correo = correo
    usuario.telefono = telefono
    usuario.direccion = direccion
    usuario.usuario = usuario_username
    usuario.rol = rol
    usuario.estado = estado

    try:
        db.session.commit()
        flash("Usuario actualizado con éxito.", "success")
        return redirect(url_for('main.lista_usuarios'))
    except IntegrityError:
        db.session.rollback()
        # detectar duplicados: documento, correo, usuario
        msg = "Error al actualizar: datos duplicados."
        if Usuario.query.filter(Usuario.documento_identidad == documento, Usuario.id_usuario != id_usuario).first():
            msg = "El documento ya está registrado."
        elif Usuario.query.filter(Usuario.correo == correo, Usuario.id_usuario != id_usuario).first():
            msg = "El correo ya está registrado."
        elif Usuario.query.filter(Usuario.usuario == usuario_username, Usuario.id_usuario != id_usuario).first():
            msg = "El nombre de usuario ya está en uso."
        flash(msg, "warning")
        return redirect(url_for('main.editar_usuario', id_usuario=id_usuario))
    except Exception as e:
        db.session.rollback()
        print("ERROR actualizar usuario:", e)
        flash("Ocurrió un error al actualizar.", "danger")
        return redirect(url_for('main.editar_usuario', id_usuario=id_usuario))
    
    # Desactivar usuario (ejemplo)
@bp.route('/desactivar_usuario/<int:id_usuario>', methods=['POST'])
def desactivar_usuario(id_usuario):
    usuario = Usuario.query.get_or_404(id_usuario)
    usuario.estado = 'Inactivo'
    db.session.commit()
    flash("Usuario desactivado.", "success")
    return redirect(url_for('main.lista_usuarios'))

@bp.route('/autentificacion')
def autentificacion():
    """Ruta de autentificación"""
    return render_template('modules/loggeo/login.html', title='Autentificación')

# ======================================
#        GESTIÓN DE CUENTAS (REAL)
# ======================================

from app.models import Cuenta, Usuario

# LISTAR CUENTAS
@bp.route('/cuentas')
def cuentas_listar():

    cuentas = Cuenta.query.join(Usuario).all()

    total_cuentas = len(cuentas)
    total_activas = len([c for c in cuentas if c.estado == 'Activa'])
    total_inactivas = len([c for c in cuentas if c.estado == 'Inactiva'])
    saldo_total = sum(c.saldo for c in cuentas)

    return render_template(
        'modules/gestion_cuentas/listar_cuentas.html',
        title='Listar cuentas',
        cuentas=cuentas,
        total_cuentas=total_cuentas,
        total_activas=total_activas,
        total_inactivas=total_inactivas,
        saldo_total=saldo_total
    )

# FORMULARIO REGISTRO
@bp.route('/cuentas/registrar', methods=['GET'])
def cuentas_registrar():

    clientes = Usuario.query.filter_by(rol="Cliente").all()

    return render_template(
        'modules/gestion_cuentas/registrar_cuentas.html',
        title='Registrar cuenta',
        clientes=clientes
    )

# PROCESAR REGISTRO
@bp.route('/cuentas/registrar', methods=['POST'])
def cuentas_registrar_post():

    id_cliente = request.form.get('id_cliente')
    numero_cuenta = request.form.get('numero_cuenta')
    tipo_cuenta = request.form.get('tipo_cuenta')
    tipo_moneda = request.form.get('tipo_moneda')
    saldo = request.form.get('saldo')
    estado = request.form.get('estado')

    nueva = Cuenta(
        id_cliente=id_cliente,
        numero_cuenta=numero_cuenta,
        tipo_cuenta=tipo_cuenta,
        tipo_moneda=tipo_moneda,
        saldo=saldo,
        estado=estado
    )

    try:
        db.session.add(nueva)
        db.session.commit()
        flash("Cuenta registrada correctamente.", "success")
    except IntegrityError:
        db.session.rollback()
        flash("Ese número de cuenta ya existe.", "danger")

    return redirect(url_for('main.cuentas_listar'))

# FORMULARIO EDITAR
@bp.route('/cuentas/editar/<int:cuenta_id>', methods=['GET'])
def cuentas_editar(cuenta_id):

    cuenta = Cuenta.query.get_or_404(cuenta_id)
    clientes = Usuario.query.filter_by(rol="Cliente").all()

    return render_template(
        'modules/gestion_cuentas/editar_cuentas.html',
        title='Editar cuenta',
        cuenta=cuenta,
        clientes=clientes
    )

# PROCESAR EDICIÓN
@bp.route('/cuentas/editar/<int:cuenta_id>', methods=['POST'])
def cuentas_editar_post(cuenta_id):

    cuenta = Cuenta.query.get_or_404(cuenta_id)

    cuenta.id_cliente = request.form.get('id_cliente')
    cuenta.numero_cuenta = request.form.get('numero_cuenta')
    cuenta.tipo_cuenta = request.form.get('tipo_cuenta')
    cuenta.tipo_moneda = request.form.get('tipo_moneda')
    cuenta.saldo = request.form.get('saldo')
    cuenta.estado = request.form.get('estado')

    try:
        db.session.commit()
        flash("Cuenta actualizada correctamente.", "success")
    except IntegrityError:
        db.session.rollback()
        flash("Error: ese número de cuenta ya está en uso.", "danger")

    return redirect(url_for('main.cuentas_listar'))




@bp.route('/transaccion')
def transaccion():
    return render_template('modules/gestion_operaciones/Transaccion.html', title='Administracion')



@bp.route('/historial_transaccion')
def historial_transaccion():
    from sqlalchemy import text
    from app import db

    # Obtener totales individuales
    totales = db.session.execute(text("""
        SELECT
            SUM(CASE WHEN Tipo_Transaccion = 'Deposito' THEN 1 ELSE 0 END) AS total_depositos,
            SUM(CASE WHEN Tipo_Transaccion = 'Retiro' THEN 1 ELSE 0 END) AS total_retiros,
            SUM(CASE WHEN Tipo_Transaccion = 'Transferencia' THEN 1 ELSE 0 END) AS total_transferencias,
            SUM(CASE WHEN Tipo_Transaccion = 'Prestamo' THEN 1 ELSE 0 END) AS total_prestamos
        FROM transacciones;
    """)).fetchone()

    # Obtener historial completo
    transacciones = db.session.execute(text("""
        SELECT 
            Id_Transaccion,
            Id_Cuenta,
            Numero_Cuenta,
            Tipo_Transaccion,
            Monto,
            Cuenta_Beneficiaria,
            Fecha
        FROM transacciones
        ORDER BY Fecha DESC;
    """)).fetchall()

    return render_template(
        'modules/gestion_operaciones/Historial_Transaccion.html',

     
        total_depositos = totales.total_depositos,
        total_retiros = totales.total_retiros,
        total_transferencias = totales.total_transferencias,
        total_prestamos = totales.total_prestamos,

        transacciones=transacciones
    )

@bp.route('/guardar_transaccion', methods=['POST'])
def guardar_transaccion():
    data = request.get_json()

    try:
        # Buscar ID de cuenta real por número de cuenta
        cuenta_ingresada = data['cuenta']

        resultado = db.session.execute(text("""
            SELECT id_cuenta 
            FROM cuentas 
            WHERE numero_cuenta = :num
        """), {"num": cuenta_ingresada}).fetchone()

        if not resultado:
            return jsonify({'status': 'error', 'mensaje': 'La cuenta ingresada no existe'})

        id_cuenta = resultado.id_cuenta

        nueva_transaccion = Transaccion(
            Id_Cuenta=id_cuenta,
            Numero_Cuenta=data['cuenta'],
            Tipo_Transaccion=data['operaciones'],
            Monto=float(data['montoRetiro']),
            Cuenta_Beneficiaria=data.get('beneficiario', None)
        )

        db.session.add(nueva_transaccion)
        db.session.commit()

        return jsonify({'status': 'ok', 'mensaje': 'Transacción guardada correctamente'})
    
    except Exception as e:
        db.session.rollback()
        return jsonify({'status': 'error', 'mensaje': str(e)})
