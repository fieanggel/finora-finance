package main

import (
	"log"

	"finoralite/backend/config"
	"finoralite/backend/database"
	"finoralite/backend/routes"
)

// main boots the Finora Lite REST API (Gin + GORM + MySQL + JWT).
func main() {
	config.Load()
	database.Connect()

	r := routes.SetupRouter()
	addr := ":" + config.CFG.Port
	log.Printf("Finora Lite API listening on %s", addr)
	if err := r.Run(addr); err != nil {
		log.Fatal(err)
	}
}
