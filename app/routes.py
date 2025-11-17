from flask import Blueprint, render_template
from app import db
from sqlalchemy import text
from app.models import Transaccion
from flask import render_template, request, jsonify
from datetime import datetime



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
