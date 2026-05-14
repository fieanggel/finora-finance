package config

import (
	"log"
	"os"
	"strconv"

	"github.com/joho/godotenv"
)

// Settings holds runtime configuration loaded from environment variables.
// Keeping config in one place makes the app easier to understand and deploy.
type Settings struct {
	Port            string
	DatabaseURL     string
	JWTSecret       string
	JWTExpiryHours  int
	CORSAllowOrigin string
}

// CFG is the global configuration used across packages after Load() runs.
var CFG Settings

// Load reads .env (if present) and populates CFG.
func Load() {
	// .env is optional in production; Docker/Kubernetes often inject env vars directly.
	if err := godotenv.Load(); err != nil {
		log.Println("config: .env not loaded (using system env):", err.Error())
	}

	CFG.Port = getEnv("PORT", "8080")
	CFG.DatabaseURL = os.Getenv("DATABASE_URL")
	if CFG.DatabaseURL == "" {
		log.Fatal("DATABASE_URL is required, e.g. user:pass@tcp(127.0.0.1:3306)/finora?charset=utf8mb4&parseTime=True&loc=Local")
	}

	CFG.JWTSecret = os.Getenv("JWT_SECRET")
	if CFG.JWTSecret == "" {
		log.Fatal("JWT_SECRET is required for signing tokens")
	}

	CFG.JWTExpiryHours = getEnvInt("JWT_EXPIRY_HOURS", 72)
	CFG.CORSAllowOrigin = getEnv("CORS_ALLOW_ORIGIN", "http://localhost:3000")
}

func getEnv(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}
	return fallback
}

func getEnvInt(key string, fallback int) int {
	if v := os.Getenv(key); v != "" {
		if n, err := strconv.Atoi(v); err == nil {
			return n
		}
	}
	return fallback
}
