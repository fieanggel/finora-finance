package routes

import (
	"strings"

	"finoralite/backend/config"
	"finoralite/backend/controllers"
	"finoralite/backend/middleware"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

// SetupRouter registers all REST routes and global middleware (CORS, JSON).
func SetupRouter() *gin.Engine {
	r := gin.Default()

	// AllowOrigins may contain multiple origins separated by commas.
	raw := config.CFG.CORSAllowOrigin
	parts := strings.Split(raw, ",")
	origins := make([]string, 0, len(parts))
	for _, p := range parts {
		if s := strings.TrimSpace(p); s != "" {
			origins = append(origins, s)
		}
	}
	if len(origins) == 0 {
		origins = []string{"http://localhost:3000"}
	}

	r.Use(cors.New(cors.Config{
		AllowOrigins:     origins,
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
	}))

	api := r.Group("/api")
	{
		auth := api.Group("/auth")
		{
			auth.POST("/register", controllers.Register)
			auth.POST("/login", controllers.Login)
		}

		protected := api.Group("")
		protected.Use(middleware.JWTAuth())
		{
			protected.GET("/auth/me", controllers.Me)

			protected.GET("/transactions", controllers.ListTransactions)
			protected.POST("/transactions", controllers.CreateTransaction)
			protected.PUT("/transactions/:id", controllers.UpdateTransaction)
			protected.DELETE("/transactions/:id", controllers.DeleteTransaction)

			protected.GET("/dashboard/summary", controllers.DashboardSummary)
		}
	}

	r.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok"})
	})

	return r
}
