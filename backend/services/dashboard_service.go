package services

import (
	"finoralite/backend/database"
	"finoralite/backend/models"
)

// DashboardSummary is aggregated numbers for the dashboard cards.
type DashboardSummary struct {
	TotalIncome  float64 `json:"total_income"`
	TotalExpense float64 `json:"total_expense"`
	TotalBalance float64 `json:"total_balance"`
}

// GetDashboardSummary sums income/expense for a user (all time).
func GetDashboardSummary(userID uint) (DashboardSummary, error) {
	var income, expense float64

	err := database.DB.Model(&models.Transaction{}).
		Where("user_id = ? AND type = ?", userID, "income").
		Select("COALESCE(SUM(amount),0)").Scan(&income).Error
	if err != nil {
		return DashboardSummary{}, err
	}
	err = database.DB.Model(&models.Transaction{}).
		Where("user_id = ? AND type = ?", userID, "expense").
		Select("COALESCE(SUM(amount),0)").Scan(&expense).Error
	if err != nil {
		return DashboardSummary{}, err
	}

	return DashboardSummary{
		TotalIncome:  income,
		TotalExpense: expense,
		TotalBalance: income - expense,
	}, nil
}
