package services

import (
	"errors"
	"strings"

	"finoralite/backend/database"
	"finoralite/backend/models"

	"gorm.io/gorm"
)

var ErrNotFound = errors.New("not found")

func validTxType(t string) bool {
	return t == "income" || t == "expense"
}

type TransactionInput struct {
	Title    string  `json:"title"`
	Amount   float64 `json:"amount"`
	Type     string  `json:"type"`
	Category string  `json:"category"`
}

func CreateTransaction(userID uint, in TransactionInput) (*models.Transaction, error) {
	in.Type = strings.ToLower(strings.TrimSpace(in.Type))
	if in.Title == "" || !validTxType(in.Type) || in.Amount <= 0 {
		return nil, errors.New("title, positive amount, and type (income|expense) are required")
	}
	tx := models.Transaction{
		Title:    strings.TrimSpace(in.Title),
		Amount:   in.Amount,
		Type:     in.Type,
		Category: strings.TrimSpace(in.Category),
		UserID:   userID,
	}
	if err := database.DB.Create(&tx).Error; err != nil {
		return nil, err
	}
	return &tx, nil
}

func ListTransactions(userID uint) ([]models.Transaction, error) {
	var list []models.Transaction
	err := database.DB.Where("user_id = ?", userID).Order("created_at desc").Find(&list).Error
	return list, err
}

func UpdateTransaction(userID, id uint, in TransactionInput) (*models.Transaction, error) {
	var tx models.Transaction
	if err := database.DB.Where("id = ? AND user_id = ?", id, userID).First(&tx).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrNotFound
		}
		return nil, err
	}
	if in.Title != "" {
		tx.Title = strings.TrimSpace(in.Title)
	}
	if in.Category != "" {
		tx.Category = strings.TrimSpace(in.Category)
	}
	if in.Amount > 0 {
		tx.Amount = in.Amount
	}
	if in.Type != "" {
		in.Type = strings.ToLower(strings.TrimSpace(in.Type))
		if !validTxType(in.Type) {
			return nil, errors.New("type must be income or expense")
		}
		tx.Type = in.Type
	}
	if err := database.DB.Save(&tx).Error; err != nil {
		return nil, err
	}
	return &tx, nil
}

func DeleteTransaction(userID, id uint) error {
	res := database.DB.Where("id = ? AND user_id = ?", id, userID).Delete(&models.Transaction{})
	if res.Error != nil {
		return res.Error
	}
	if res.RowsAffected == 0 {
		return ErrNotFound
	}
	return nil
}
