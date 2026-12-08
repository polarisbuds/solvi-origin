//go:build flowerbud0443

package page

import (
	"log/slog"
	"net/http"

	"solvi/internal/adapter/handler/authctx"
	"solvi/internal/domain/valueobject"

	"github.com/labstack/echo/v5"
)

func (h *Handler) ManagementUsersPage(c *echo.Context) error {
	const op = "page.ManagementUsersPage"
	ctx := requestCtx(c)
	claims := authctx.Claims(c)
	users, err := h.deps.Management.ListUsers(ctx)
	if err != nil {
		logPageError(ctx, op, "ユーザ一覧取得失敗", err, pageAttrs(c)...)
		return err
	}
	data := h.baseData(c, "management")
	data["Users"] = users
	data["UsersJSON"] = mustJSON(c, users)
	data["CurrentUserUUID"] = claims.UUID
	logPageDebug(ctx, op, "ページ描画", pageAttrs(c)...)

	if err := h.deps.Session.PageTransition(ctx, claims.UUID, valueobject.Users.Name(), nil); err != nil {
		logPageError(ctx, op, "セッション書き込み失敗", err, slog.String("user_uuid", claims.UUID))
	}
	return c.Render(http.StatusOK, "management_users.html", data)
}
