package database

import (
	"database/sql"
	"fmt"
	"log"
	"strings"

	"finoralite/backend/config"
	"finoralite/backend/models"
	"finoralite/backend/utils"

	_ "github.com/go-sql-driver/mysql"
	"gorm.io/driver/mysql"
	"gorm.io/gorm"
	"gorm.io/gorm/logger"
)

var DB *gorm.DB

// Connect opens a MySQL connection using GORM, creates the database if missing,
// runs auto-migrations and seeds a default admin user when empty.
func Connect() {
	// Ensure the target database exists (create if missing).
	if err := ensureDatabaseExists(config.CFG.DatabaseURL); err != nil {
		log.Fatalf("database: ensure DB exists: %v", err)
	}

	var err error
	DB, err = gorm.Open(mysql.Open(config.CFG.DatabaseURL), &gorm.Config{
		Logger: logger.Default.LogMode(logger.Info),
	})
	if err != nil {
		log.Fatalf("database: failed to connect: %v", err)
	}

	if err := DB.AutoMigrate(&models.User{}, &models.Transaction{}); err != nil {
		log.Fatalf("database: migration failed: %v", err)
	}

	// Seed a default admin user when no users exist (development convenience).
	var userCount int64
	if err := DB.Model(&models.User{}).Count(&userCount).Error; err != nil {
		log.Fatalf("database: count users failed: %v", err)
	}
	if userCount == 0 {
		pwd := "password" // development default; change in production
		hashed, err := utils.HashPassword(pwd)
		if err != nil {
			log.Fatalf("database: hashing default password failed: %v", err)
		}
		admin := models.User{Name: "Admin", Email: "admin@example.com", Password: hashed}
		if err := DB.Create(&admin).Error; err != nil {
			log.Fatalf("database: seeding admin user failed: %v", err)
		}
		log.Println("database: seeded default admin user: admin@example.com / password")
	}

	log.Println("database: connected and migrated")
}

// ensureDatabaseExists parses the DSN and creates the database if it doesn't exist.
func ensureDatabaseExists(dsn string) error {
	// Split off parameters (?...) if present.
	dsnNoParams := dsn
	params := ""
	if idx := strings.Index(dsn, "?"); idx >= 0 {
		dsnNoParams = dsn[:idx]
		params = dsn[idx:]
	}

	// Find the slash that precedes the database name.
	slash := strings.LastIndex(dsnNoParams, "/")
	if slash < 0 {
		return fmt.Errorf("invalid DSN: missing database name")
	}

	dbName := dsnNoParams[slash+1:]
	if dbName == "" {
		return fmt.Errorf("invalid DSN: empty database name")
	}

	// Build a server-level DSN without the database name (keep params).
	serverDSN := dsnNoParams[:slash+1] + params

	// Connect with database/sql and create DB if needed.
	sqlDB, err := sql.Open("mysql", serverDSN)
	if err != nil {
		return fmt.Errorf("open server connection: %w", err)
	}
	defer sqlDB.Close()

	// Sanitize dbName to avoid accidental special characters in identifier.
	safeDB := strings.ReplaceAll(dbName, "`", "")
	createSQL := fmt.Sprintf("CREATE DATABASE IF NOT EXISTS `%s` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci", safeDB)

	if _, err := sqlDB.Exec(createSQL); err != nil {
		return fmt.Errorf("create database: %w", err)
	}

	return nil
}
