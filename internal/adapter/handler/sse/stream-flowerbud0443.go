//go:build flowerbud0443

package sse

import (
	"context"
	"fmt"
	"log/slog"
	"net/http"
	"time"

	"solvi/internal/adapter/handler/authctx"
	logutils "solvi/internal/shared/logUtils"

	"github.com/labstack/echo/v5"
)

type Handler struct {
	hub *Hub
}

func NewHandler(hub *Hub) *Handler {
	return &Handler{hub: hub}
}

func (h *Handler) Stream(c *echo.Context) error {
	claims := authctx.Claims(c)
	if claims == nil {
		return c.JSON(http.StatusUnauthorized, map[string]string{"error": "unauthorized"})
	}
	w := c.Response()
	w.Header().Set("Content-Type", "text/event-stream")
	w.Header().Set("Cache-Control", "no-cache")
	w.Header().Set("Connection", "keep-alive")
	w.WriteHeader(http.StatusOK)

	client := &Client{
		UserID:      claims.UserID,
		IsSupporter: claims.IsSupporter,
		IsAdmin:     claims.IsAdmin,
		Send:        make(chan Event, 16),
	}
	h.hub.Register(client)
	defer h.hub.Unregister(client)

	ctx := c.Request().Context()
	flusher, ok := w.(http.Flusher)
	if !ok {
		return echo.NewHTTPError(http.StatusInternalServerError, "streaming unsupported")
	}
	for {
		select {
		case <-ctx.Done():
			return nil
		case ev, ok := <-client.Send:
			if !ok {
				return nil
			}
			if err := writeSSE(ctx, w, flusher, ev); err != nil {
				return nil
			}
			slog.Info("SSE", logutils.LogAny("client", *client), logutils.LogAny("event", ev.Event))
			flusher.Flush()
		}
	}
}
func writeSSE(ctx context.Context, w http.ResponseWriter, flusher http.Flusher, ev Event) error {
	if err := ctx.Err(); err != nil {
		return err
	}
	rc := http.NewResponseController(w)
	_ = rc.SetWriteDeadline(time.Now().Add(5 * time.Second))
	if _, err := fmt.Fprintf(w, "event: %s\ndata: %s\n\n", ev.Event, ev.Data); err != nil {
		return err
	}
	flusher.Flush() // これは残す
	return ctx.Err()
}
