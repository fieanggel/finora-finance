package models

import (
	"time"
)

// Transaction maps to the `transactions` table.
// Type must be either "income" or "expense" (validated in the service layer).
type Transaction struct {
	ID        uint      `json:"id" gorm:"primaryKey"`
	Title     string    `json:"title"`
	Amount    float64   `json:"amount"`
	Type      string    `json:"type" gorm:"size:16;index"`
	Category  string    `json:"category" gorm:"size:128"`
	CreatedAt time.Time `json:"created_at"`
	UserID    uint      `json:"user_id" gorm:"index"`
}
