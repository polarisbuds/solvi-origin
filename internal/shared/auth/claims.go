package auth

import (
	"github.com/golang-jwt/jwt/v5"
	"github.com/google/uuid"
)

type CustomClaims struct {
	UUID        uuid.UUID `json:"uuid"`
	UserID      uint      `json:"user_id"`
	UserUUID    string    `json:"user_uuid"`
	Email       string    `json:"email"`
	Name        string    `json:"name"`
	IsSupporter bool      `json:"is_supporter"`
	IsAdmin     bool      `json:"is_admin"`
	jwt.RegisteredClaims
}
