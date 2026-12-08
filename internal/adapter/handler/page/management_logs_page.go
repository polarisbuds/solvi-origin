package page

import (
	"log/slog"
	"net/http"
	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) ManagementLogsPage(c *echo.Context) error {
	const op = "page.ManagementLogsPage"
	ctx := requestCtx(c)
	data := h.baseData(c, "management-logs")
	dates := []string{}
	if h.deps.Log != nil {
		dates = h.deps.Log.ListAvailableDates(ctx)
	}
	data["LogDatesJSON"] = mustJSON(c, dates)
	logPageDebug(ctx, op, "ページ描画", pageAttrs(c)...)

	claims := authctx.Claims(c)
	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.Log.Name(), nil); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID))
	}
	return c.Render(http.StatusOK, "management_logs.html", data)
}
