# test_db.py
from app import create_app, db
from sqlalchemy import text

app = create_app()

with app.app_context():
    try:
        # 1) Probar conexión simple
        result = db.session.execute(text("SELECT 1")).fetchone()
        print("SELECT 1 ->", result[0])

        # 2) Obtener versión del servidor MySQL
        version = db.session.execute(text("SELECT VERSION()")).fetchone()
        print("MySQL VERSION ->", version[0])

        

        print("  Conexión a MySQL exitosa.")
    except Exception as e:
        print("X Error de conexión a MySQL:")
        print(str(e))
