import platform

from fastapi import FastAPI

app = FastAPI(title="Hola desde Kubiy")


@app.get("/")
def index():
    return {"mensaje": "Hola desde Kubiy", "runtime": "python", "version": platform.python_version()}


@app.get("/health")
def health():
    return {"status": "ok"}
