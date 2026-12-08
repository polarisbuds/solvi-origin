package repository

import (
	"context"
	"errors"
	"fmt"
	"log/slog"
	"solvi/internal/domain/entity"
	domainrepo "solvi/internal/domain/interface/repository"
	logutils "solvi/internal/shared/logUtils"
	"time"

	"gorm.io/gorm"
)

const opUserRepo = "UserRepository"

type UserRepository struct {
	db       *gorm.DB
	fileRepo domainrepo.FileRepository
}

func NewUserRepository(db *gorm.DB, fileRepo domainrepo.FileRepository) *UserRepository {
	return &UserRepository{db: db, fileRepo: fileRepo}
}

func (r *UserRepository) GetByID(ctx context.Context, id uint) (*entity.User, error) {
	const op = opUserRepo + ".GetByID"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索", slog.Uint64("user_id", uint64(id)))
	var user entity.User
	if err := r.db.WithContext(ctx).First(&user, id).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			logutils.Debug(ctx, logutils.LayerRepository, op, "レコードなし", slog.Uint64("user_id", uint64(id)))
			return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "DB検索失敗", slog.Uint64("user_id", uint64(id)), slog.String("err", err.Error()))
		return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
	}
	if user.Icon != nil {
		icon, err := r.GetIcon(&user)
		if err != nil {
			logutils.Error(ctx, logutils.LayerRepository, op, "アイコン取得失敗", slog.Uint64("user_id", uint64(id)), slog.String("err", err.Error()))
		}
		if icon != nil {
			user.IconBlob = icon
		}
	}
	return &user, nil
}

func (r *UserRepository) GetByUUID(ctx context.Context, uuid string) (*entity.User, error) {
	const op = opUserRepo + ".GetByUUID"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索", slog.String("user_uuid", uuid))
	var user entity.User
	if err := r.db.WithContext(ctx).Where("uuid = ?", uuid).First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			logutils.Debug(ctx, logutils.LayerRepository, op, "レコードなし", slog.String("user_uuid", uuid))
			return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "DB検索失敗", slog.String("user_uuid", uuid), slog.String("err", err.Error()))
		return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
	}
	if user.Icon != nil {
		icon, err := r.GetIcon(&user)
		if err != nil {
			logutils.Error(ctx, logutils.LayerRepository, op, "アイコン取得失敗", slog.String("user_uuid", uuid), slog.String("err", err.Error()))
		}
		if icon != nil {
			user.IconBlob = icon
		}
	}
	return &user, nil
}

func (r *UserRepository) GetByEmail(ctx context.Context, email string) (*entity.User, error) {
	const op = opUserRepo + ".GetByEmail"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索", slog.String("email", email))
	var user entity.User
	if err := r.db.WithContext(ctx).Where("email = ?", email).First(&user).Error; err != nil {
		if errors.Is(err, gorm.ErrRecordNotFound) {
			logutils.Debug(ctx, logutils.LayerRepository, op, "レコードなし", slog.String("email", email))
			return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "DB検索失敗", slog.String("email", email), slog.String("err", err.Error()))
		return nil, fmt.Errorf("ユーザが見つかりません: %w", err)
	}
	if user.Icon != nil {
		icon, err := r.GetIcon(&user)
		if err != nil {
			logutils.Warn(ctx, logutils.LayerRepository, op, "アイコン取得失敗", slog.String("email", email), slog.String("err", err.Error()))
		}
		if icon != nil {
			user.IconBlob = icon
		}
	}
	return &user, nil
}

func (r *UserRepository) CountAdmins(ctx context.Context) (int64, error) {
	const op = opUserRepo + ".CountAdmins"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索")
	var count int64
	if err := r.db.WithContext(ctx).Model(&entity.User{}).Where("is_admin = ?", true).Count(&count).Error; err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB検索失敗", slog.String("err", err.Error()))
		return 0, fmt.Errorf("管理者数の取得に失敗しました: %w", err)
	}
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索完了", slog.Int64("count", count))
	return count, nil
}

func (r *UserRepository) ListAll(ctx context.Context) ([]entity.User, error) {
	const op = opUserRepo + ".ListAll"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索")
	var users []entity.User
	if err := r.db.WithContext(ctx).Order("id ASC").Find(&users).Error; err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB検索失敗", slog.String("err", err.Error()))
		return nil, fmt.Errorf("ユーザが取得できません: %w", err)
	}
	for _, user := range users {
		if user.Icon != nil {
			icon, err := r.GetIcon(&user)
			if err != nil {
				logutils.Error(ctx, logutils.LayerRepository, op, "アイコン取得失敗", slog.Uint64("user_id", uint64(user.ID)), slog.String("err", err.Error()))
			}
			if icon != nil {
				user.IconBlob = icon
			}
		}
	}
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB検索完了", slog.Int("count", len(users)))
	return users, nil
}

func (r *UserRepository) Create(ctx context.Context, user *entity.User) error {
	const op = opUserRepo + ".Create"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB作成", slog.String("email", user.Email))
	if err := r.db.WithContext(ctx).Create(user).Error; err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB作成失敗", slog.String("email", user.Email), slog.String("err", err.Error()))
		return err
	}
	return nil
}

func (r *UserRepository) Update(ctx context.Context, user *entity.User) error {
	const op = opUserRepo + ".Update"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB更新", slog.Uint64("user_id", uint64(user.ID)))
	if err := r.db.WithContext(ctx).Save(user).Error; err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB更新失敗", slog.Uint64("user_id", uint64(user.ID)), slog.String("err", err.Error()))
		return err
	}
	return nil
}

func (r *UserRepository) SoftDeleteByUUID(ctx context.Context, uuid string) error {
	const op = opUserRepo + ".SoftDeleteByUUID"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB削除", slog.String("user_uuid", uuid))
	if err := r.db.WithContext(ctx).Where("uuid = ?", uuid).Delete(&entity.User{}).Error; err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB削除失敗", slog.String("user_uuid", uuid), slog.String("err", err.Error()))
		return err
	}
	return nil
}

func (r *UserRepository) GetIcon(user *entity.User) ([]byte, error) {
	if user.Icon == nil {
		return nil, nil
	}
	return r.fileRepo.ReadFile(context.Background(), *user.Icon)
}

func (r *UserRepository) UpdateLineWorksLoginID(ctx context.Context, uuid, lineWorksID string) error {
	const op = opUserRepo + ".UpdateLineWorksLoginID"
	if _, err := gorm.G[entity.User](r.db).Where("uuid = ?", uuid).Limit(1).Update(ctx, "line_works_login_id", lineWorksID); err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB更新失敗", slog.String("uuid", uuid))
		return fmt.Errorf("DBの更新に失敗しました: %w", err)
	}
	return nil
}

func (r *UserRepository) UpdateLastLoggedInAt(ctx context.Context, user *entity.User, loggedInAt time.Time) error {
	const op = opUserRepo + ".UpdateLastLoggedInAt"
	logutils.Debug(ctx, logutils.LayerRepository, op, "DB更新", slog.String("uuid", user.UUID.String()))

	if _, err := gorm.G[entity.User](r.db).Where("uuid = ?", user.UUID.String()).Limit(1).Update(ctx, "last_logged_in_at", loggedInAt); err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "DB更新失敗", slog.String("uuid", user.UUID.String()))
		return fmt.Errorf("DBの更新に失敗しました: %w", err)
	}
	return nil
}
