package page

import (
	"log/slog"
	"net/http"

	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/shared/config"
	logutils "solvi/internal/shared/logUtils"

	"github.com/labstack/echo/v5"
)

func (h *Handler) LogoutPage(c *echo.Context) error {
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	if err := h.deps.Session.Logout(ctx, claims.UserUUID); err != nil {
		logutils.Error(ctx, logutils.LayerHandler, "Handler.LogoutPage", "ログアウト処理失敗", slog.String("uuid", claims.UserUUID), slog.String("err", err.Error()))
	}

	c.SetCookie(&http.Cookie{Name: authctx.CookieNameToken, Value: "", Path: config.CookiePath(), MaxAge: -1})
	return c.Render(http.StatusOK, "logout.html", map[string]interface{}{})
}
