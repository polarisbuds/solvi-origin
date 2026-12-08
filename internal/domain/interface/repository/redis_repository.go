package repository

import (
	"context"
)

type SessionRepository interface {
	Set(ctx context.Context, uuid string, value any, isKeepExpiration *bool) error
	Get(ctx context.Context, uuid string) (value []byte, err error)
	IsExists(ctx context.Context, uuid string) bool
	Delete(ctx context.Context, key ...string) error
}
