from flask import Flask, render_template, jsonify, send_file, abort
import os

app = Flask(__name__)

@app.route("/")
def hello():
    return render_template("index.html")

@app.route("/json-list")
def json_list():
    files = get_notifications()
    return jsonify(files)

@app.route("/get-json/<path:file_path>")
def get_json(file_path):
    if os.path.exists(file_path):
        return send_file(file_path)
    else:
        abort(404)

def get_notifications():
    result = []
    for root, dirs, files in os.walk("sessions"):
        for f in files:
            full_path = os.path.join(root, f)
            result.append(full_path)
    return result

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5566, debug=True)