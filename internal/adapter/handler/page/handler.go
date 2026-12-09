package page

import (
	sessuc "solvi/internal/application/usecase/redis_usecase"
)

type Deps struct {
	Session *sessuc.UserSessionUsecase
}

type Handler struct {
	deps Deps
}

func New(deps Deps) *Handler {
	return &Handler{deps: deps}
}