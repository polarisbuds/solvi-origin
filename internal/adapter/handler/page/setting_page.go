package page

import (
	"log/slog"
	"net/http"
	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) SettingPage(c *echo.Context) error {
	const op = "page.SettingPage"
	ctx := requestCtx(c)
	data := h.baseData(c, "setting")
	data["UserJSON"] = mustJSON(c, data["User"])
	logPageDebug(ctx, op, "ページ描画", pageAttrs(c)...)

	claims := authctx.Claims(c)
	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.Profile.Name(), nil); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID))
	}
	return c.Render(http.StatusOK, "setting.html", data)
}
