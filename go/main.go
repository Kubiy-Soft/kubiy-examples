package main

import (
	"encoding/json"
	"log"
	"net/http"
	"os"
	"runtime"
)

func writeJSON(w http.ResponseWriter, code int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	_ = json.NewEncoder(w).Encode(body)
}

func newMux() *http.ServeMux {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /{$}", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"mensaje": "Hola desde Kubiy", "runtime": "go", "version": runtime.Version()})
	})
	mux.HandleFunc("GET /health", func(w http.ResponseWriter, r *http.Request) {
		writeJSON(w, http.StatusOK, map[string]string{"status": "ok"})
	})
	return mux
}

func main() {
	// Kubiy define PORT; 8080 es solo para tu computadora
	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Escuchando en el puerto %s", port)
	log.Fatal(http.ListenAndServe("0.0.0.0:"+port, newMux()))
}
