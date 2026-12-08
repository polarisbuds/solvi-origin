package valueobject

import (
	"fmt"
	"net/url"
	"strings"
)

// HTTPURL は http / https のみ許可する参照 URL。
type HTTPURL struct {
	value string
}

func (u HTTPURL) String() string {
	return u.value
}

func ParseHTTPURL(raw string) (HTTPURL, error) {
	raw = strings.TrimSpace(raw)
	if raw == "" {
		return HTTPURL{}, fmt.Errorf("URLが空です")
	}
	parsed, err := url.Parse(raw)
	if err != nil || parsed.Scheme == "" || parsed.Host == "" {
		return HTTPURL{}, fmt.Errorf("不正なURLです")
	}
	switch strings.ToLower(parsed.Scheme) {
	case "http", "https":
		return HTTPURL{value: parsed.String()}, nil
	default:
		return HTTPURL{}, fmt.Errorf("許可されていないURLスキームです")
	}
}
