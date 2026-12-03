from fastapi.testclient import TestClient

from main import app


def test_index_y_health():
    client = TestClient(app)
    assert client.get("/health").json() == {"status": "ok"}
    assert client.get("/").status_code == 200
