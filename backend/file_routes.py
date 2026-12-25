# from flask import Blueprint, request, current_app
# from werkzeug.utils import secure_filename
# import os

# file_bp = Blueprint("files", __name__, url_prefix="/api/files")

# @file_bp.route("/upload/<int:document_id>", methods=["POST"])
# def upload_file(document_id):
#     print(request.files.keys())
#     if "file" not in request.files:
#         return {"error": "No file provided"}, 400

#     file = request.files["file"]

#     if file.filename == "":
#         return {"error": "No file selected"}, 400

#     filename = secure_filename(file.filename)

#     upload_folder = current_app.config["UPLOAD_FOLDER"]

#     file_path = os.path.join(upload_folder, filename)

#     file.save(file_path)

#     return {
#         "message": "File uploaded successfully!",
#         "filename": filename
#     }, 200

from flask import Blueprint, request, current_app
from werkzeug.utils import secure_filename
from sqlalchemy import text
import os

file_bp = Blueprint("files", __name__, url_prefix="/api/files")


@file_bp.route("/upload/<int:document_id>", methods=["POST"])
def upload_file(document_id):

    if "file" not in request.files:
        return {"error": "No file provided"}, 400

    file = request.files["file"]

    if file.filename == "":
        return {"error": "No file selected"}, 400

    filename = secure_filename(file.filename)

    upload_folder = current_app.config["UPLOAD_FOLDER"]

    file_path = os.path.join(upload_folder, filename)

    # Access the existing database object
    db = current_app.extensions["sqlalchemy"]

    try:
        # Check whether document exists
        check_query = text("""
            SELECT id FROM documents
            WHERE id = :id
        """)

        result = db.session.execute(
            check_query, {"id": document_id}
        )

        if result.scalar_one_or_none() is None:
            return {"error": "Document not found"}, 404

        # Save uploaded file
        file.save(file_path)

        # Update file path in database
        update_query = text("""
            UPDATE documents
            SET file_path = :file_path
            WHERE id = :id
        """)

        db.session.execute(update_query, {
            "file_path": file_path,
            "id": document_id
        })

        db.session.commit()

        return {
            "message": "File uploaded successfully!",
            "filename": filename,
            "file_path": file_path
        }, 200

    except Exception as e:
        db.session.rollback()
        return {"error": str(e)}, 500
