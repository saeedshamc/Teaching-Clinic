"""Sample API for testing."""
from flask import Flask, jsonify, request

app = Flask(__name__)
patients = {1: {"id": 1, "name": "Ali", "age": 30}, 2: {"id": 2, "name": "Reza", "age": 25}}

@app.route("/patients", methods=["GET"])
def list_patients():
    return jsonify(list(patients.values()))

@app.route("/patients/<int:pid>", methods=["GET"])
def get_patient(pid):
    p = patients.get(pid)
    if not p: return jsonify({"error": "not found"}), 404
    return jsonify(p)

@app.route("/patients", methods=["POST"])
def create_patient():
    data = request.get_json()
    if not data or "name" not in data:
        return jsonify({"error": "name required"}), 422
    new_id = max(patients.keys()) + 1
    patients[new_id] = {"id": new_id, "name": data["name"], "age": data.get("age", 0)}
    return jsonify(patients[new_id]), 201

@app.route("/patients/<int:pid>", methods=["DELETE"])
def delete_patient(pid):
    if pid not in patients: return "", 404
    del patients[pid]
    return "", 204
