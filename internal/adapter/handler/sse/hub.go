package sse

import (
	"encoding/json"
	"time"
)

type Event struct {
	Event string
	Data  string
}

type Client struct {
	UserID      uint
	IsSupporter bool
	IsAdmin     bool
	Send        chan Event
}

func (c *Client) canViewAll() bool {
	return c.IsSupporter || c.IsAdmin
}

type clientMatcher func(*Client) bool

type broadcastRequest struct {
	ev      Event
	matches clientMatcher
}

type Hub struct {
	clients    map[*Client]struct{}
	register   chan *Client
	unregister chan *Client
	broadcast  chan broadcastRequest
}

func NewHub() *Hub {
	return &Hub{
		clients:    make(map[*Client]struct{}),
		register:   make(chan *Client),
		unregister: make(chan *Client),
		broadcast:  make(chan broadcastRequest),
	}
}

func (h *Hub) Run() {
	for {
		select {
		case c := <-h.register:
			h.clients[c] = struct{}{}
		case c := <-h.unregister:
			if _, ok := h.clients[c]; ok {
				close(c.Send)
				delete(h.clients, c)
			}
		case req := <-h.broadcast:
			h.deliver(req.ev, req.matches)
		}
	}
}

func (h *Hub) deliver(ev Event, matches clientMatcher) {
	for c := range h.clients {
		if !matches(c) {
			continue
		}
		select {
		case c.Send <- ev:
		default:
			// client buffer full: drop event; unregister closes the channel
		}
	}
}

func (h *Hub) enqueueBroadcast(ev Event, matches clientMatcher) {
	h.broadcast <- broadcastRequest{ev: ev, matches: matches}
}

func (h *Hub) RunSSE() {
	go func() {
		tick := time.NewTicker(time.Second)
		loc, _ := time.LoadLocation("Asia/Tokyo")
		for t := range tick.C {
			h.enqueueBroadcast(
				Event{Event: "time-tick", Data: t.In(loc).Format(time.RFC3339)},
				func(*Client) bool { return true },
			)
		}
	}()
}

func (h *Hub) Register(c *Client)   { h.register <- c }
func (h *Hub) Unregister(c *Client) { h.unregister <- c }

func (h *Hub) SendToSupporters(event string, payload interface{}) {
	data, _ := json.Marshal(payload)
	ev := Event{Event: event, Data: string(data)}
	h.enqueueBroadcast(ev, func(c *Client) bool { return c.canViewAll() })
}

func (h *Hub) SendToQuestion(event string, payload interface{}, questionUserID uint) {
	data, _ := json.Marshal(payload)
	ev := Event{Event: event, Data: string(data)}
	h.enqueueBroadcast(ev, func(c *Client) bool {
		return c.canViewAll() || c.UserID == questionUserID
	})
}

func (h *Hub) SendMemo(event string, payload interface{}) {
	data, _ := json.Marshal(payload)
	ev := Event{Event: event, Data: string(data)}
	h.enqueueBroadcast(ev, func(c *Client) bool { return c.canViewAll() })
}

func (h *Hub) SendToAll(event string, payload interface{}) {
	data, _ := json.Marshal(payload)
	ev := Event{Event: event, Data: string(data)}
	h.enqueueBroadcast(ev, func(*Client) bool { return true })
}
