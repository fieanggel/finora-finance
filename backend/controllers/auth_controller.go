package controllers

import (
	"net/http"

	"finoralite/backend/middleware"
	"finoralite/backend/services"
	"finoralite/backend/utils"

	"github.com/gin-gonic/gin"
)

type authResponse struct {
	Token string      `json:"token"`
	User  userSummary `json:"user"`
}

type userSummary struct {
	ID    uint   `json:"id"`
	Name  string `json:"name"`
	Email string `json:"email"`
}

// Register handles POST /api/auth/register
func Register(c *gin.Context) {
	var body services.RegisterInput
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid JSON body"})
		return
	}
	u, err := services.Register(body)
	if err != nil {
		if err == services.ErrEmailTaken {
			c.JSON(http.StatusConflict, gin.H{"error": err.Error()})
			return
		}
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}
	token, err := utils.GenerateToken(u.ID, u.Email)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not create token"})
		return
	}
	c.JSON(http.StatusCreated, authResponse{
		Token: token,
		User:  userSummary{ID: u.ID, Name: u.Name, Email: u.Email},
	})
}

// Login handles POST /api/auth/login
func Login(c *gin.Context) {
	var body services.LoginInput
	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "invalid JSON body"})
		return
	}
	u, err := services.Login(body)
	if err != nil {
		status := http.StatusUnauthorized
		if err != services.ErrInvalidCredentials {
			status = http.StatusInternalServerError
		}
		c.JSON(status, gin.H{"error": "invalid email or password"})
		return
	}
	token, err := utils.GenerateToken(u.ID, u.Email)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "could not create token"})
		return
	}
	c.JSON(http.StatusOK, authResponse{
		Token: token,
		User:  userSummary{ID: u.ID, Name: u.Name, Email: u.Email},
	})
}

// Me returns the current user id from JWT (handy for debugging / profile screens).
func Me(c *gin.Context) {
	uid, ok := middleware.GetUserID(c)
	if !ok {
		c.JSON(http.StatusUnauthorized, gin.H{"error": "unauthorized"})
		return
	}
	c.JSON(http.StatusOK, gin.H{"user_id": uid})
}
