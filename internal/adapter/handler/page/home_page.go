package page

import (
	"log/slog"
	"net/http"

	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) HomePage(c *echo.Context) error {
	const op = "page.HomePage"
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	items, err := h.deps.Question.List(ctx, claims.UserID, claims.IsSupporter, claims.IsAdmin)
	if err != nil {
		logPageError(ctx, op, "質問一覧取得失敗", err, append(pageAttrs(c), slog.Uint64("user_id", uint64(claims.UserID)))...)
		return err
	}
	data := h.baseData(c, "home")
	data["Questions"] = items
	data["QuestionsJSON"] = mustJSON(c, items)
	data["UserJSON"] = mustJSON(c, data["User"])

	logPageDebug(ctx, op, "ページ描画", pageAttrs(c)...)
	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.Home.Name(), nil); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID))
	}
	return c.Render(http.StatusOK, "home.html", data)
}
