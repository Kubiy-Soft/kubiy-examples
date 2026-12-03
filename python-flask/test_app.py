from app import app


def test_index_y_health():
    client = app.test_client()
    assert client.get("/health").get_json() == {"status": "ok"}
    assert client.get("/").status_code == 200
