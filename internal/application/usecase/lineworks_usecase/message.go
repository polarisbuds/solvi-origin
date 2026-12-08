package lineworks_usecase

import (
	"strings"
	"time"
	"unicode/utf8"

	"solvi/internal/shared/config"
)

const summaryLimit = 200

func QuestionLink(baseURL, questionUUID string) string {
	origin := strings.TrimRight(strings.TrimSpace(baseURL), "/") + config.GetBasePath()
	return origin + "/questions/" + questionUUID
}

func Summarize(content string) string {
	content = strings.TrimSpace(content)
	if utf8.RuneCountInString(content) <= summaryLimit {
		return content
	}
	runes := []rune(content)
	return string(runes[:summaryLimit]) + "…"
}

const datetimeFormat = "2006/01/02 15:04"

func ReceivedMessage(questionUUID, department, askerName, title, summary, link string, due *time.Time) string {
	var answerDue = "回答期日: "
	if due != nil {
		answerDue = due.Format(datetimeFormat) + "\n"
	} else {
		answerDue = "指定無し\n"
	}

	return "【新規受付 #" + questionUUID + "】\n" +
		"質問者: 【" + department + "】 " + askerName + "さん\n" +
		"件名: " + title + "\n" +
		"内容: " + summary + "\n" +
		answerDue +
		"\n■質問ページ\n" + link
}

func AddAnswerMessage(questionUUID, title, link string, createdAt time.Time) string {
	return "【回答のお知らせ】\n" +
		"質問が回答されました。\n" +
		"質問日時: " + createdAt.Format(datetimeFormat) + "\n" +
		"タイトル: " + title + "\n\n" +
		"内容は次のページで確認できます。\n" +
		"\n■質問ページ\n" + link
}

func AnsweredMessage(questionUUID, link, assignee string) string {
	return "【対応完了 #" + questionUUID + "】\n" +
		"対応が完了しました。\n" +
		"内容は次のページで確認できます。\n" +
		"回答者: " + assignee + "さん\n" +
		"\n■質問ページ\n" + link
}

func ReopenedMessage(questionUUID, comment, assignee, link string) string {
	return "【再対応依頼 #" + questionUUID + "】\n" +
		"追加コメント: " + comment + "\n" +
		"前回担当: " + assignee + "さん\n" +
		"\n■質問ページ\n" + link
}
