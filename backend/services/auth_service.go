package services

import (
	"errors"
	"strings"

	"finoralite/backend/database"
	"finoralite/backend/models"
	"finoralite/backend/utils"

	"gorm.io/gorm"
)

var (
	ErrInvalidCredentials = errors.New("invalid email or password")
	ErrEmailTaken         = errors.New("email already registered")
)

type RegisterInput struct {
	Name     string `json:"name"`
	Email    string `json:"email"`
	Password string `json:"password"`
}

type LoginInput struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

// Register creates a user with a bcrypt password hash.
func Register(in RegisterInput) (*models.User, error) {
	in.Email = strings.TrimSpace(strings.ToLower(in.Email))
	in.Name = strings.TrimSpace(in.Name)
	if in.Email == "" || in.Password == "" || in.Name == "" {
		return nil, errors.New("name, email, and password are required")
	}

	var existing models.User
	if err := database.DB.Where("email = ?", in.Email).First(&existing).Error; err == nil {
		return nil, ErrEmailTaken
	} else if !errors.Is(err, gorm.ErrRecordNotFound) {
		return nil, err
	}

	hash, err := utils.HashPassword(in.Password)
	if err != nil {
		return nil, err
	}

	u := models.User{Name: in.Name, Email: in.Email, Password: hash}
	if err := database.DB.Create(&u).Error; err != nil {
		return nil, err
	}
	return &u, nil
}

// Login verifies credentials and returns the user row (password field still hidden in JSON via model tags).
func Login(in LoginInput) (*models.User, error) {
	in.Email = strings.TrimSpace(strings.ToLower(in.Email))
	var u models.User
	if err := database.DB.Where("email = ?", in.Email).First(&u).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			return nil, ErrInvalidCredentials
		}
		return nil, err
	}
	if !utils.CheckPassword(u.Password, in.Password) {
		return nil, ErrInvalidCredentials
	}
	return &u, nil
}
