# app/models.py
from app import db
from datetime import datetime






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