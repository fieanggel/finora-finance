package controllers

import (
	"net/http"

	"finoralite/backend/middleware"
	"finoralite/backend/services"

	"github.com/gin-gonic/gin"
)

// DashboardSummary handles GET /api/dashboard/summary
func DashboardSummary(c *gin.Context) {
	uid, ok := middleware.GetUserID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}
	s, err := services.GetDashboardSummary(uid)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}
	c.JSON(http.StatusOK, s)
}
