package api

import (
	"log/slog"
	"net/http"
	"strings"

	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) Me(c *echo.Context) error {
	const op = "api.Me"
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	user, err := h.deps.Setting.GetProfile(ctx, claims.UserID)
	if err != nil {
		logHandlerWarn(ctx, op, "プロフィール取得失敗", http.StatusInternalServerError, append(handlerAttrs(c), slog.Uint64("user_id", uint64(claims.UserID)), slog.String("err", err.Error()))...)
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
	}
	return c.JSON(http.StatusOK, user)
}

func (h *Handler) ListFAQs(c *echo.Context) error {
	const op = "api.ListFAQs"
	ctx := requestCtx(c)
	items, err := h.deps.Question.ListSummaries(ctx)
	if err != nil {
		logHandlerWarn(ctx, op, "FAQ一覧取得失敗", http.StatusInternalServerError, append(handlerAttrs(c), slog.String("err", err.Error()))...)
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
	}
	return c.JSON(http.StatusOK, items)
}

func (h *Handler) ListLogDates(c *echo.Context) error {
	const op = "api.ListLogDates"
	ctx := requestCtx(c)
	dates := []string{}
	if h.deps.Log != nil {
		dates = h.deps.Log.ListAvailableDates(ctx)
	}
	return c.JSON(http.StatusOK, dates)
}

func (h *Handler) ReportPage(c *echo.Context) error {
	const op = "api.ReportPage"
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	var req struct {
		Name         string  `json:"name"`
		QuestionUUID *string `json:"questionUuid"`
	}
	if err := c.Bind(&req); err != nil {
		logHandlerWarn(ctx, op, "リクエスト不正", http.StatusBadRequest, handlerAttrs(c)...)
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "invalid request"})
	}
	name := strings.TrimSpace(req.Name)
	if !allowedPageName(name) {
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "invalid page name"})
	}
	if name == valueobject.Question.Name() {
		if req.QuestionUUID == nil || strings.TrimSpace(*req.QuestionUUID) == "" {
			return c.JSON(http.StatusBadRequest, map[string]string{"error": "questionUuid required"})
		}
		uuid := strings.TrimSpace(*req.QuestionUUID)
		req.QuestionUUID = &uuid
	} else {
		req.QuestionUUID = nil
	}
	if err := h.deps.UserSession.PageTransition(ctx, claims.UserUUID, name, req.QuestionUUID); err != nil {
		logHandlerWarn(ctx, op, "セッション更新失敗", http.StatusInternalServerError, append(handlerAttrs(c), slog.String("err", err.Error()))...)
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": err.Error()})
	}
	return c.JSON(http.StatusOK, map[string]string{"ok": "true"})
}

func allowedPageName(name string) bool {
	switch name {
	case valueobject.Home.Name(),
		valueobject.Question.Name(),
		valueobject.NewQuestion.Name(),
		valueobject.Profile.Name(),
		valueobject.Tag.Name(),
		valueobject.Log.Name():
		return true
	default:
		return false
	}
}
