from flask import render_template, request, redirect, url_for, flash, Blueprint
from flask import request, jsonify
from werkzeug.security import generate_password_hash
from sqlalchemy.exc import IntegrityError
from app.models import Usuario
from app import db

bp = Blueprint('main', __name__, template_folder='Templates', static_folder='static')

@bp.route('/')
@bp.route('/index')
def index():
    """Ruta principal de la aplicación"""
    return render_template('index.html', title='Inicio')

@bp.route('/servicios')
def servicios():
    """Ruta de servicios"""
    return render_template('Servicios.html', title='Servicios')

@bp.route('/registrar_usuario', methods=['GET'])
def registrar_usuario():
    # muestra el formulario
    return render_template('Modules/Create_User/registrar_User.html', title='Registrar Usuario')

@bp.route('/registrar_usuario', methods=['POST'])
def registrar_usuario_api():
    """
    Endpoint que recibe JSON (AJAX) y devuelve JSON.
    No hace redirect: el front decide qué mostrar.
    """
    data = request.get_json(silent=True)
    if not data:
        return jsonify({"status":"error", "message":"Formato inválido; se esperaba JSON."}), 400

    # Extraer y validar campos básicos
    nombre = (data.get('nombre') or '').strip()
    apellidos = (data.get('apellidos') or '').strip()
    documento = (data.get('documento_identidad') or '').strip()
    correo = (data.get('correo') or '').strip().lower()
    usuario = (data.get('usuario') or '').strip()
    password = data.get('password') or ''
    password_confirm = data.get('password_confirm') or ''

    if not (nombre and apellidos and documento and correo and usuario):
        return jsonify({"status":"error", "message":"Complete los campos obligatorios."}), 400
    if password != password_confirm:
        return jsonify({"status":"error", "message":"Las contraseñas no coinciden."}), 400
    if len(password) < 6:
        return jsonify({"status":"error", "message":"La contraseña debe tener al menos 6 caracteres."}), 400

    # importar modelo dentro de la función
    from .models import Usuario

    nuevo = Usuario(
        nombre=nombre,
        apellidos=apellidos,
        documento_identidad=documento,
        correo=correo,
        telefono=data.get('telefono'),
        direccion=data.get('direccion'),
        usuario=usuario,
        password=generate_password_hash(password)
    )

    try:
        db.session.add(nuevo)
        db.session.commit()
        # devolver mensaje de éxito 
        return jsonify({"status":"success", "message":"Usuario registrado correctamente."}), 201

    except IntegrityError:
        db.session.rollback()
        
        if Usuario.query.filter_by(documento_identidad=documento).first():
            msg = "El documento ya está registrado."
        elif Usuario.query.filter_by(correo=correo).first():
            msg = "El correo ya está registrado."
        elif Usuario.query.filter_by(usuario=usuario).first():
            msg = "El nombre de usuario ya está en uso."
        else:
            msg = "Datos duplicados."
        return jsonify({"status":"error", "message": msg}), 400

    except Exception as e:
        db.session.rollback()
        print("ERROR al crear usuario:", e)
        return jsonify({"status":"error", "message":"Error interno del servidor."}), 500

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