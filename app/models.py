from . import db
from datetime import datetime

class usuarios(db.Model):
    __tablename__ = 'usuarios'
    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(100), nullable=False)
    apellido = db.Column(db.String(100), nullable=False)
    documento_identidad = db.Column(db.String(50), unique=True, nullable=False)
    correo = db.Column(db.String(120), unique=True, nullable=False)
    telefonos = db.Column(db.String(20), nullable=True)
    direccion = db.Column(db.String(200), nullable=True)
    fecha_registro = db.Column(db.DateTime, default=datetime.utcnow)
    rol = db.Column(db.String(50), nullable=False)  # Ejemplo: 'cliente', 'admin'  
    usuario = db.Column(db.String(50), unique=True, nullable=False)
    password = db.Column(db.String(128), nullable=False)
    estado = db.Column(db.String(20), nullable=False, default='activo')  # Ejemplo: 'activo', 'inactivo'
    
    
    def __repr__(self):
        return f'<Usuario {self.nombre}>'