# from flask import Flask
# app=Flask(__name__)
# @app.route("/")
# def home():
#     return{"message":"Expirytrack backend is working!"}
# if __name__=="__main__":
#     app.run(debug=True)

from flask import Flask,request
from dotenv import load_dotenv
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import text
from sqlalchemy.engine import URL
import os
from file_routes import file_bp
load_dotenv()

app=Flask(__name__)
@app.route("/")
def home():
    return{"message":"Expirytracker is working"}
# app.config["SQLALCHEMY_DATABASE_URI"]=(
#     f"postgresql+psycopg2://{os.getenv('DB_USER')}:"
#     f"{os.getenv('DB_PASSWORD')}@"
#     f"{os.getenv('DB_HOST')}:"
#     f"{os.getenv('DB_PORT')}/"
#     f"{os.getenv('DB_NAME')}"
# )
# db=SQLAlchemy(app)
database_url = URL.create(
    drivername="postgresql+psycopg2",
    username=os.getenv("DB_USER"),
    password=os.getenv("DB_PASSWORD"),
    host=os.getenv("DB_HOST"),
    port=int(os.getenv("DB_PORT")),
    database=os.getenv("DB_NAME")
)
app.config["SQLALCHEMY_DATABASE_URI"] = database_url
db = SQLAlchemy(app)

@app.route("/health/db")
def check_db():
    try:
        db.session.execute(text("SELECT 1"))
        return {"message":"Database connected"},200
    except Exception as e:
        return {"error":str(e)},500

@app.route("/documents",methods=["GET"])
def get_documents():
    try:
        result=db.session.execute(text("SELECT * FROM documents"))
        documents=result.mappings().all()
        
        return{"documents":[dict(doc) for doc in documents]},200
    except Exception as e:
        return {"error": str(e)},500
    
@app.route("/documents",methods=["POST"])
def add_document():
    data=request.get_json()
    
    name = data.get("name")
    category = data.get("category")
    issue_date = data.get("issue_date")
    expiry_date = data.get("expiry_date")
    
    try:
        query=text("""
            INSERT INTO documents
            (name, category, issue_date, expiry_date)
            VALUES (:name, :category, :issue_date, :expiry_date)
            RETURNING id
            """)
        result=db.session.execute(query,{
            "name":name,
            "category":category,
            "issue_date":issue_date,
            "expiry_date":expiry_date
        })
        new_id = result.scalar_one()
        db.session.commit()
        return{
            "message":"Document added successfully!",
            "id":new_id
        },201
    except Exception as e:
        db.session.rollback()
        return {"error":str(e)},500   

@app.route("/documents/<int:id>",methods=["PUT"])
def update_document(id):
    data=request.get_json()
    name = data.get("name")
    category = data.get("category")
    issue_date = data.get("issue_date")
    expiry_date = data.get("expiry_date")
    
    try:
        query=text("""
            UPDATE documents
            SET name = :name, category = :category, issue_date = :issue_date, expiry_date = :expiry_date
            WHERE id= :id RETURNING id
                   """)
        
        result=db.session.execute(query,{
            "name": name,
            "category": category,
            "issue_date": issue_date,
            "expiry_date": expiry_date,
            "id": id
        })
        updated_id=result.scalar_one_or_none()
        
        if updated_id is None:
            db.session.rollback()
            return {"message": "Document not found"}, 404
        db.session.commit()
        return {"message": "Document updated successfully!"}, 200

    except Exception as e:
        db.session.rollback()
        return {"error": str(e)}, 500

@app.route("/documents/<int:id>",methods=["DELETE"])
def delete_document(id):
    try:
        query=text("""
            DELETE FROM documents
            WHERE id = :id
            RETURNING id    
                """)
        result=db.session.execute(query,{"id": id})
        deleted_id=result.scalar_one_or_none()
        
        if deleted_id is None:
            db.session.rollback()
            return {"message":"Document not found"},404
        db.session.commit()
        return {"message":"Document deleted successfully!"},200
    except Exception as e:
        db.session.rollback()
        return {"error":str(e)},500

UPLOAD_FOLDER = "uploads"
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.register_blueprint(file_bp)

@app.route("/documents/expire",methods=["GET"])
def get_expire_status():
    try:
        query=text("""
                SELECT *,
                CASE
                    WHEN expiry_date < CURRENT_DATE
                        THEN 'Expired'

                    WHEN expiry_date <= CURRENT_DATE + INTERVAL '30 days'
                        THEN 'Expiring Soon'

                    ELSE 'Active'
                END AS status
            FROM documents
            ORDER BY expiry_date ASC   
                   """)
        result=db.session.execute(query)
        documents=result.mappings().all()
        return {
            "documents": [dict(doc) for doc in documents]
        }, 200

    except Exception as e:
        return {"error": str(e)}, 500


@app.route("/dashboard/summary", methods=["GET"])
def dashboard_summary():
    try:
        query = text("""
            SELECT
                COUNT(*) AS total,

                COUNT(*) FILTER (
                    WHERE expiry_date < CURRENT_DATE
                ) AS expired,

                COUNT(*) FILTER (
                    WHERE expiry_date >= CURRENT_DATE
                    AND expiry_date <= CURRENT_DATE + INTERVAL '30 days'
                ) AS expiring_soon,

                COUNT(*) FILTER (
                    WHERE expiry_date > CURRENT_DATE + INTERVAL '30 days'
                ) AS active

            FROM documents
        """)

        result = db.session.execute(query)
        summary = result.mappings().one()

        return dict(summary), 200

    except Exception as e:
        return {"error": str(e)}, 500

if __name__ == "__main__":
    app.run(debug=True)