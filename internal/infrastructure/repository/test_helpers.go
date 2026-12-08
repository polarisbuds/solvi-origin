package repository

import (
	"testing"

	"gorm.io/gorm"
)

func NewUserRepositoryForTest(t *testing.T, db *gorm.DB) *UserRepository {
	uploadDir := t.TempDir()
	fileRepo, err := NewFileRepository(uploadDir)
	if err != nil {
		t.Fatal(err)
	}
	return NewUserRepository(db, fileRepo)
}
