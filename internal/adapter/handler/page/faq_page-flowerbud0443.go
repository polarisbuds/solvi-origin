//go:build flowerbud0443

package page

import (
	"log/slog"
	"net/http"
	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) FAQPage(c *echo.Context) error {
	const op = "page.FAQPage"
	ctx := requestCtx(c)
	items, err := h.deps.Question.ListSummaries(ctx)
	if err != nil {
		logPageError(ctx, op, "FAQ一覧取得失敗", err, pageAttrs(c)...)
		return err
	}
	data := h.baseData(c, "faq")
	data["Summaries"] = items
	data["SummariesJSON"] = mustJSON(c, items)
	logPageDebug(ctx, op, "ページ描画", pageAttrs(c)...)

	claims := authctx.Claims(c)
	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.FAQ.Name(), nil); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID))
	}
	return c.Render(http.StatusOK, "faq.html", data)
}
