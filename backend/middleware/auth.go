package middleware

import (
	"net/http"
	"strings"

	"finoralite/backend/utils"

	"github.com/gin-gonic/gin"
)

// ContextKey avoids collisions with other Gin context keys.
type contextKey string

const UserIDKey contextKey = "userID"

// JWTAuth validates the `Authorization: Bearer <token>` header and stores userID in context.
//
// Why middleware?
// - Centralizes auth logic so controllers stay small.
// - Runs before your handler: unauthenticated requests never hit business code.
func JWTAuth() gin.HandlerFunc {
	return func(c *gin.Context) {
		h := c.GetHeader("Authorization")
		if h == "" || !strings.HasPrefix(h, "Bearer ") {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "missing or invalid authorization header"})
			return
		}
		raw := strings.TrimSpace(strings.TrimPrefix(h, "Bearer "))
		claims, err := utils.ParseToken(raw)
		if err != nil {
			c.AbortWithStatusJSON(http.StatusUnauthorized, gin.H{"error": "invalid or expired token"})
			return
		}
		c.Set(string(UserIDKey), claims.UserID)
		c.Next()
	}
}

// GetUserID reads the authenticated user id from Gin context (set by JWTAuth).
func GetUserID(c *gin.Context) (uint, bool) {
	v, ok := c.Get(string(UserIDKey))
	if !ok {
		return 0, false
	}
	id, ok := v.(uint)
	return id, ok
}
