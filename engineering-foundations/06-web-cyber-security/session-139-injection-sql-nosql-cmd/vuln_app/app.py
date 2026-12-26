"""INTENTIONALLY VULNERABLE app for security training — DO NOT deploy."""
import sqlite3
from flask import Flask, request, jsonify

app = Flask(__name__)
DB = "clinic.db"

def get_db():
    conn = sqlite3.connect(DB)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    conn.execute("CREATE TABLE IF NOT EXISTS patients (id INTEGER PRIMARY KEY, name TEXT, email TEXT)")
    conn.execute("INSERT OR IGNORE INTO patients (id, name, email) VALUES (1, 'Alice', 'alice@test.com')")
    conn.execute("INSERT OR IGNORE INTO patients (id, name, email) VALUES (2, 'Bob', 'bob@test.com')")
    conn.commit()
    conn.close()

@app.route('/search')
def search():
    """VULNERABLE: SQL injection via string concatenation."""
    name = request.args.get('name', '')
    conn = get_db()
    # BAD: user input directly in query
    query = f"SELECT * FROM patients WHERE name LIKE '%{name}%'"
    try:
        results = conn.execute(query).fetchall()
        return jsonify([dict(r) for r in results])
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/search_safe')
def search_safe():
    """SAFE: parameterized query."""
    name = request.args.get('name', '')
    conn = get_db()
    # GOOD: parameterized
    results = conn.execute(
        "SELECT * FROM patients WHERE name LIKE ?",
        (f'%{name}%',)
    ).fetchall()
    return jsonify([dict(r) for r in results])

@app.route('/ping')
def ping():
    """VULNERABLE: command injection."""
    import subprocess
    host = request.args.get('host', 'localhost')
    # BAD: user input in shell command
    result = subprocess.run(f"ping -c 1 {host}", shell=True, capture_output=True, text=True)
    return jsonify({"output": result.stdout})

@app.route('/eval')
def eval_expr():
    """VULNERABLE: code injection via eval."""
    expr = request.args.get('expr', '1+1')
    # BAD: eval on user input
    try:
        result = eval(expr)
        return jsonify({"result": result})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    init_db()
    app.run(debug=False, port=5000)
