//go:build flowerbud0443

package api

import (
	"log/slog"
	"net/http"
	"time"

	"solvi/internal/adapter/handler/authctx"
	outputmodel "solvi/internal/application/model/output_model"
	"solvi/internal/domain/valueobject"
	"solvi/internal/shared/config"

	"github.com/labstack/echo/v5"
)

func (h *Handler) Login(c *echo.Context) error {
	const op = "api.Login"
	ctx := requestCtx(c)
	var req struct {
		Method   string `json:"method"`
		Email    string `json:"email"`
		Password string `json:"password"`
	}
	if err := c.Bind(&req); err != nil {
		logHandlerWarn(ctx, op, "リクエスト不正", http.StatusBadRequest, handlerAttrs(c)...)
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "invalid request"})
	}
	var (
		token string
		user  outputmodel.UserOutput
		err   error
	)
	switch req.Method {
	case "ldap":
		token, user, err = h.deps.Auth.LoginLDAP(ctx, req.Email, req.Password)
	case "basic":
		token, user, err = h.deps.Auth.LoginBasic(ctx, req.Email, req.Password)
	default:
		logHandlerWarn(ctx, op, "認証方式不正", http.StatusBadRequest, append(handlerAttrs(c), slog.String("method", req.Method))...)
		return c.JSON(http.StatusBadRequest, map[string]string{"error": "invalid method"})
	}

	if err != nil {
		logHandlerDebug(ctx, op, "ログイン失敗", http.StatusUnauthorized, append(handlerAttrs(c), slog.String("email", req.Email), slog.String("auth_method", req.Method))...)
		return c.JSON(http.StatusUnauthorized, map[string]string{"error": err.Error()})
	}

	uuid := user.UUID
	sess, err := h.deps.UserSession.GetSession(ctx, uuid)
	if err != nil {
		logHandlerDebug(ctx, op, "セッション取得失敗(多重ログインチェック)", http.StatusUnauthorized, append(handlerAttrs(c), slog.String("uuid", uuid), slog.String("email", req.Email), slog.String("auth_method", req.Method))...)
		panic(err)
	}
	if sess != nil {
		if sess.Value.JTI != token {
			logHandlerDebug(ctx, op, "多重ログインチェックNG", http.StatusUnauthorized, append(handlerAttrs(c), slog.String("uuid", uuid), slog.String("email", req.Email), slog.String("auth_method", req.Method))...)
			return c.JSON(http.StatusUnauthorized, map[string]string{"error": "You have been logged out because another device logged into this account."})
		}
	}

	now := time.Now()
	if err := h.deps.UserSession.Login(ctx, uuid, token, valueobject.Login.Name(), now); err != nil {
		logHandlerDebug(ctx, op, "セッション作成失敗", http.StatusUnauthorized, append(handlerAttrs(c), slog.String("uuid", uuid), slog.String("email", req.Email), slog.String("auth_method", req.Method))...)
		return c.JSON(http.StatusInternalServerError, map[string]string{"error": "create session failed"})
	}

	setTokenCookie(c, token)
	return c.JSON(http.StatusOK, user)
}

func setTokenCookie(c *echo.Context, token string) {
	c.SetCookie(&http.Cookie{Name: authctx.CookieNameToken, Value: token, Path: config.CookiePath(), HttpOnly: true, SameSite: http.SameSiteLaxMode, MaxAge: 3600})
}

func (h *Handler) Logout(c *echo.Context) error {
	const op = "api.Logout"
	ctx := requestCtx(c)
	c.SetCookie(&http.Cookie{Name: authctx.CookieNameToken, Value: "", Path: config.CookiePath(), MaxAge: -1})
	logHandlerInfo(ctx, op, "ログアウト成功", handlerAttrs(c)...)
	return c.JSON(http.StatusOK, map[string]string{"ok": "true"})
}
