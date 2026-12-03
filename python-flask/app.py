import os
import platform

from flask import Flask, jsonify

app = Flask(__name__)


@app.get("/")
def index():
    return jsonify(mensaje="Hola desde Kubiy", runtime="python", version=platform.python_version())


@app.get("/health")
def health():
    return jsonify(status="ok")


if __name__ == "__main__":
    # Solo para tu computadora. En Kubiy arranca gunicorn (preset gunicorn, target app:app).
    app.run(host="0.0.0.0", port=int(os.environ.get("PORT", 8000)))
