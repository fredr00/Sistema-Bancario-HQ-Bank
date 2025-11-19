from app import db
from datetime import datetime

# ==========================================================
# MODELO CLIENTE (TABLA: clientes)
# ==========================================================
class Cliente(db.Model):
    __tablename__ = 'clientes'

    id_cliente = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    apellido = db.Column(db.String(100), nullable=False)
    documento_identidad = db.Column(db.String(50), nullable=False, unique=True)
    correo = db.Column(db.String(120))
    telefono = db.Column(db.String(20))
    direccion = db.Column(db.String(200))
    fecha_registro = db.Column(db.DateTime, default=datetime.utcnow)
    estado = db.Column(db.Enum('Activo','Inactivo'), default='Activo')

    # Relación 1:N → un cliente tiene varias cuentas
    cuentas = db.relationship('Cuenta', backref='cliente', lazy=True)

    def __repr__(self):
        return f"<Cliente {self.nombre} {self.apellido}>"


# ==========================================================
# MODELO CUENTA (TABLA: cuentas)
# ==========================================================
class Cuenta(db.Model):
    __tablename__ = 'cuentas'

    id_cuenta = db.Column(db.Integer, primary_key=True)
    id_cliente = db.Column(db.Integer, db.ForeignKey('clientes.id_cliente'), nullable=False)

    numero_cuenta = db.Column(db.String(34), nullable=False, unique=True)
    tipo_cuenta = db.Column(db.Enum('Ahorro','Corriente','Inversion'), nullable=False)
    tipo_moneda = db.Column(db.Enum('USD','EUR','MXN','SVP'), nullable=False)

    saldo = db.Column(db.Numeric(14,2), default=0.00)
    fecha_creacion = db.Column(db.DateTime, default=datetime.utcnow)
    estado = db.Column(db.Enum('Activa','Inactiva','Bloqueada'), default='Activa')

    def __repr__(self):
        return f"<Cuenta {self.numero_cuenta} - Cliente {self.id_cliente}>"


# ==========================================================
# MODELO USUARIO (si lo usás para login, se deja aparte)
# ==========================================================
class Usuario(db.Model):
    __tablename__ = 'usuarios'

    id_usuario = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nombre = db.Column(db.String(100), nullable=False)
    apellidos = db.Column(db.String(100), nullable=False)
    documento_identidad = db.Column(db.String(50), unique=True, nullable=False)
    correo = db.Column(db.String(120), unique=True, nullable=False)
    telefono = db.Column(db.String(20))
    direccion = db.Column(db.String(255))
    fecha_registro = db.Column(db.DateTime, default=datetime.utcnow)
    rol = db.Column(db.String(20), nullable=False)
    usuario = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    estado = db.Column(db.String(20), default="Activo")

    def __repr__(self):
        return f"<Usuario {self.nombre} {self.apellidos}>"
