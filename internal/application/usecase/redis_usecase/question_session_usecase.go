package redis_usecase

import (
	"context"
	"fmt"
	"log/slog"
	"solvi/internal/domain/entity"
	"solvi/internal/domain/interface/repository"
	"solvi/internal/domain/valueobject"
	logutils "solvi/internal/shared/logUtils"
	"time"
)

type QuestionSessionUsecase struct {
	redisRepo repository.SessionRepository
}

func NewQuestionSessionUsecase(sessionRepo repository.SessionRepository) *QuestionSessionUsecase {
	return &QuestionSessionUsecase{
		redisRepo: sessionRepo,
	}
}

func (qsu *QuestionSessionUsecase) IsResendableNoticeByTime(ctx context.Context, uuid string, waitTimeResendable time.Duration) bool {
	value, err := getSession[entity.QuestionSession](ctx, uuid, qsu.redisRepo.Get)
	if err != nil && value != nil {
		logutils.Error(ctx, logutils.LayerUsecase, op+".IsResendableNoticeByTime", "格納済みのセッション情報の取得に失敗しました", slog.String("err", err.Error()), slog.String("uuid", uuid))
		return false
	}

	// TODO; Domain要求かもしれない(5分間通知OFF)
	if value == nil || value.Value.NoticedAt.Add(waitTimeResendable).Before(time.Now()) {
		return true
	}
	return false
}

func (qsu *QuestionSessionUsecase) IsResendableNoticeByQuestioner(ctx context.Context, userUUID, questionUUID string) bool {
	userSession, err := getSession[entity.UserSession](ctx, userUUID, qsu.redisRepo.Get)

	if err != nil && userSession != nil {
		logutils.Error(ctx, logutils.LayerUsecase, op+".IsResendableNoticeByTime", "格納済みのセッション情報の取得に失敗しました", slog.String("err", err.Error()), slog.String("uuid", userUUID))
		return false
	}
	if userSession == nil {
		return true
	}

	// TODO; Domain要求かもしれない(同じページで通知OFF)
	user := userSession.Value
	page := user.CurrentPage

	if page.QuestionUUID == nil || *page.QuestionUUID == "" {
		return true
	}
	if !(page.Name == valueobject.Question.Name() && *page.QuestionUUID == questionUUID) {
		return true
	}
	return false
}

func (qsu *QuestionSessionUsecase) LWNotice(ctx context.Context, uuid string, noticeAt time.Time) (err error) {
	var session *entity.QuestionSession
	if qsu.redisRepo.IsExists(ctx, uuid) {
		session, err = getSession[entity.QuestionSession](ctx, uuid, qsu.redisRepo.Get)
		if err != nil && session != nil {
			logutils.Error(ctx, logutils.LayerUsecase, op+".LWNotice", "既存の質問情報セッションの情報の取得に失敗しました", slog.String("uuid", uuid), slog.String("err", err.Error()))
			return err
		}
		session.Value.NoticedAt = noticeAt
	}
	if session == nil {
		session = &entity.QuestionSession{
			Key:   uuid,
			Value: entity.QuestionSessionValue{NoticedAt: noticeAt},
		}
	}

	if err := qsu.redisRepo.Set(ctx, uuid, session, nil); err != nil {
		return fmt.Errorf("通知情報のセッション格納に失敗しました: %w", err)
	}
	logutils.Info(ctx, logutils.LayerUsecase, op+".LWNotice", "LW通知履歴をSessionへ保存しました", slog.String("question_uuid", uuid), slog.String("noticed_at", noticeAt.String()))

	return nil
}
