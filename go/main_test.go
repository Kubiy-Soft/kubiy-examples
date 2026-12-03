package main

import (
	"net/http"
	"net/http/httptest"
	"testing"
)

func TestRutas(t *testing.T) {
	srv := httptest.NewServer(newMux())
	defer srv.Close()
	for _, path := range []string{"/", "/health"} {
		res, err := http.Get(srv.URL + path)
		if err != nil {
			t.Fatal(err)
		}
		if res.StatusCode != http.StatusOK {
			t.Fatalf("%s respondió %d", path, res.StatusCode)
		}
	}
}
