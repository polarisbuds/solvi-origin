package valueobject

import (
	"strings"
	"testing"
)

func TestParseHTTPURL(t *testing.T) {
	ok, err := ParseHTTPURL("https://example.com/path")
	if err != nil || !strings.HasPrefix(ok.String(), "https://example.com") {
		t.Fatalf("unexpected ok: %v err: %v", ok, err)
	}

	cases := []string{
		"",
		"javascript:alert(1)",
		"data:text/html,hi",
		"file:///etc/passwd",
		"http://",
		"://example.com",
	}
	for _, raw := range cases {
		if _, err := ParseHTTPURL(raw); err == nil {
			t.Fatalf("expected error for %q", raw)
		}
	}
}
