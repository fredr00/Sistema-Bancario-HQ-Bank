# app/models.py
from . import db
from datetime import date

class Usuario(db.Model):
    __tablename__ = "usuarios"

    id_usuario = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nombre = db.Column(db.String(70), nullable=False)
    apellidos = db.Column(db.String(70), nullable=False)
    documento_identidad = db.Column(db.String(20), unique=True, nullable=False)
    correo = db.Column(db.String(80), unique=True, nullable=False)
    telefono = db.Column(db.String(15))
    direccion = db.Column(db.String(300))
    fecha_registro = db.Column(db.Date, default=date.today)
    rol = db.Column(db.Enum("Cliente", "Administrador", name="rol_enum"), default="Cliente")
    usuario = db.Column(db.String(30), unique=True, nullable=False)
    password = db.Column(db.String(270), nullable=False)
    estado = db.Column(db.Enum("Activo", "Inactivo", "Suspendido", name="estado_enum"), default="Activo")

    def __repr__(self):
        return f"<Usuario {self.usuario}>"
from app import db
from datetime import datetime


# ==========================================
#   MODELO: CUENTAS
# ==========================================

class Cuenta(db.Model):
    __tablename__ = "cuentas"

    id_cuenta = db.Column(db.Integer, primary_key=True, autoincrement=True)

    # FK -> usuarios.id_usuario
    id_cliente = db.Column(db.Integer, db.ForeignKey("usuarios.id_usuario"), nullable=False)

    numero_cuenta = db.Column(db.String(34), unique=True, nullable=False)

    tipo_cuenta = db.Column(
        db.Enum("Ahorro", "Corriente", "Inversion", name="tipo_cuenta_enum"),
        nullable=False,
        default="Ahorro"
    )

    tipo_moneda = db.Column(
        db.Enum("USD", "EUR", "MXN", "SVP", name="tipo_moneda_enum"),
        nullable=False,
        default="USD"
    )

    saldo = db.Column(db.Float, nullable=False, default=0.0)

    estado = db.Column(
        db.Enum("Activa", "Inactiva", "Bloqueada", name="estado_cuenta_enum"),
        nullable=False,
        default="Activa"
    )

    fecha_creacion = db.Column(db.DateTime, default=datetime.utcnow)

    # RELACIÓN INVERTIDA → UN USUARIO TIENE MUCHAS CUENTAS
    cliente = db.relationship("Usuario", backref="cuentas", lazy=True)

    def __repr__(self):
        return f"<Cuenta {self.numero_cuenta}>"




# MODELO: TRANSACCION

class Transaccion(db.Model):
    __tablename__ = "transacciones"

    Id_Transaccion = db.Column(db.Integer, primary_key=True, autoincrement=True)

    
    Id_Cuenta = db.Column(db.Integer, nullable=False)

    Numero_Cuenta = db.Column(db.String(12), nullable=False)

    Fecha = db.Column(db.DateTime, default=datetime.now, nullable=False)

    Tipo_Transaccion = db.Column(db.String(50), nullable=False)

    Monto = db.Column(db.Float, nullable=False)

    Cuenta_Beneficiaria = db.Column(db.String(12), nullable=True)

    def __repr__(self):
        return f"<Transaccion {self.Id_Transaccion} - {self.Tipo_Transaccion}>"
