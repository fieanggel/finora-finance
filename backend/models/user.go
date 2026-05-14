package models

import (
	"time"
)

// User maps to the `users` table.
// Password is never exposed in JSON responses (see `json:"-"`).
type User struct {
	ID             uint          `json:"id" gorm:"primaryKey"`
	Name           string        `json:"name"`
	Email          string        `json:"email" gorm:"uniqueIndex;size:191"`
	Password       string        `json:"-" gorm:"size:255"`
	CreatedAt      time.Time     `json:"created_at"`
	Transactions   []Transaction `json:"-" gorm:"constraint:OnDelete:CASCADE;"`
}
