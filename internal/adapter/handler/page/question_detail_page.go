package page

import (
	"log/slog"
	"net/http"

	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"
	"solvi/internal/shared/config"

	"github.com/labstack/echo/v5"
)

func (h *Handler) QuestionDetailPage(c *echo.Context) error {
	const op = "page.QuestionDetailPage"
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	uuid := c.Param("uuid")
	detail, err := h.deps.Question.Get(ctx, claims.UserID, claims.IsSupporter, claims.IsAdmin, uuid)
	if err != nil {
		logPageWarn(ctx, op, "質問取得失敗、一覧へリダイレクト", append(pageAttrs(c), slog.String("question_uuid", uuid), slog.String("err", err.Error()))...)
		return c.Redirect(http.StatusFound, config.PublicPath("/"))
	}
	data := h.baseData(c, "detail")
	data["Question"] = detail
	data["QuestionJSON"] = mustJSON(c, detail)
	data["UserJSON"] = mustJSON(c, data["User"])
	logPageDebug(ctx, op, "ページ描画", append(pageAttrs(c), slog.String("question_uuid", uuid))...)

	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.Question.Name(), &uuid); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID), slog.String("question_uuid", uuid))
	}

	return c.Render(http.StatusOK, "question_detail.html", data)
}
