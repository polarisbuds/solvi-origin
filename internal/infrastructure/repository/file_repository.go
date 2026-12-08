package repository

import (
	"bytes"
	"context"
	"errors"
	"fmt"
	"image"
	_ "image/jpeg"
	"image/png"
	"io"
	"log/slog"
	"os"
	"path/filepath"
	"solvi/internal/domain/valueobject"
	logutils "solvi/internal/shared/logUtils"
	"strings"

	"github.com/disintegration/imaging"
)

const opFileRepo = "FireRepository"

const maxIconDim = 4096

type FileRepository struct {
	uploadRoot *os.Root
}

func NewFileRepository(uploadDir string) (*FileRepository, error) {
	root, err := os.OpenRoot(uploadDir)
	if err != nil {
		return nil, fmt.Errorf("アップロードディレクトリを開けません: %w", err)
	}
	return &FileRepository{uploadRoot: root}, nil
}

func (repo *FileRepository) Close() error {
	if repo == nil || repo.uploadRoot == nil {
		return nil
	}
	return repo.uploadRoot.Close()
}

func sanitizeIconName(iconName string) (string, error) {
	trimmed := strings.TrimSpace(iconName)
	if trimmed == "" {
		return "", fmt.Errorf("ファイル名が空です")
	}
	base := filepath.Base(trimmed)
	if base == "." || base == ".." || base != trimmed {
		return "", fmt.Errorf("不正なアイコンファイル名です: %s", iconName)
	}
	return base, nil
}

func (repo *FileRepository) CreateFile(ctx context.Context, iconName string) (io.ReadWriteCloser, error) {
	const op = opFileRepo + ".CreateFile"
	base, err := sanitizeIconName(iconName)
	if err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "不正なファイル名", slog.String("icon_name", iconName), slog.String("err", err.Error()))
		return nil, err
	}
	f, err := repo.uploadRoot.OpenFile(base, os.O_RDWR|os.O_CREATE|os.O_TRUNC, 0600)
	if err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "アイコンファイル作成失敗", slog.String("name", base), slog.String("err", err.Error()))
		return nil, err
	}
	return f, nil
}

func (repo *FileRepository) ReadFile(ctx context.Context, iconName string) ([]byte, error) {
	const op = opFileRepo + ".ReadFile"
	base, err := sanitizeIconName(iconName)
	if err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "不正なファイル名", slog.String("icon_name", iconName), slog.String("err", err.Error()))
		return nil, err
	}
	f, err := repo.uploadRoot.Open(base)
	if err != nil {
		if errors.Is(err, os.ErrNotExist) {
			slog.Warn("アイコンファイルが見つかりませんでした", "name", iconName)
			return nil, nil
		}
		return nil, fmt.Errorf("アイコンファイルの読み込みに失敗しました: %w", err)
	}
	defer f.Close()
	return io.ReadAll(io.LimitReader(f, valueobject.MaxIconUploadBytes+1))
}

func (repo *FileRepository) ResizeImage(ctx context.Context, userID uint, reader io.Reader) (io.Reader, error) {
	const op = opFileRepo + ".ResizeImage"
	limited := io.LimitReader(reader, valueobject.MaxIconUploadBytes+1)
	data, err := io.ReadAll(limited)
	if err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "画像データ読込失敗", slog.Uint64("user_id", uint64(userID)), slog.String("err", err.Error()))
		return nil, err
	}
	if len(data) > valueobject.MaxIconUploadBytes {
		return nil, fmt.Errorf("画像が大きすぎます")
	}
	// 解像度の制限処理を撤去
	//// cfg, _, err := image.DecodeConfig(bytes.NewReader(data))
	//// if err != nil {
	//// 	logutils.Error(ctx, logutils.LayerRepository, op, "画像設定読込失敗", slog.Uint64("user_id", uint64(userID)), slog.String("err", err.Error()))
	//// 	return nil, err
	//// }
	//// if cfg.Width > maxIconDim || cfg.Height > maxIconDim {
	//// 	return nil, fmt.Errorf("画像の解像度が大きすぎます")
	//// }
	orgImg, _, err := image.Decode(bytes.NewReader(data))
	if err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "画像データ読込失敗", slog.Uint64("user_id", uint64(userID)), slog.String("err", err.Error()))
		return nil, err
	}

	var (
		buf        = bytes.NewBuffer(nil)
		resizedImg = imaging.Fill(orgImg, 256, 256, imaging.Center, imaging.Lanczos)
	)
	if err := png.Encode(buf, resizedImg); err != nil {
		logutils.Error(ctx, logutils.LayerRepository, op, "リサイズ済み画像データエンコード失敗", slog.Uint64("user_id", uint64(userID)), slog.String("err", err.Error()))
		return nil, err
	}

	return bytes.NewReader(buf.Bytes()), nil
}

func (repo *FileRepository) DeleteFile(ctx context.Context, iconName string) error {
	const op = opFileRepo + ".DeleteFile"

	base, err := sanitizeIconName(iconName)
	if err != nil {
		if strings.TrimSpace(iconName) == "" {
			return nil
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "パストラバーサル検知", slog.String("icon_name", iconName), slog.String("err", err.Error()))
		return err
	}

	info, err := repo.uploadRoot.Lstat(base)
	if err != nil {
		if os.IsNotExist(err) {
			logutils.Debug(ctx, logutils.LayerRepository, op, "削除対象ファイルが存在しないためスキップ", slog.String("name", base))
			return nil
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "アイコンファイル状態確認失敗", slog.String("name", base), slog.String("err", err.Error()))
		return fmt.Errorf("アイコンファイル状態確認失敗: %w", err)
	}

	if !info.Mode().IsRegular() {
		err := fmt.Errorf("削除対象が通常ファイルではありません: %s (mode: %v)", base, info.Mode())
		logutils.Error(ctx, logutils.LayerRepository, op, "通常ファイル外検出", slog.String("name", base), slog.String("err", err.Error()))
		return err
	}

	if err := repo.uploadRoot.Remove(base); err != nil {
		if os.IsNotExist(err) {
			logutils.Debug(ctx, logutils.LayerRepository, op, "削除時にファイルが存在しなくなっていたためスキップ", slog.String("name", base))
			return nil
		}
		logutils.Error(ctx, logutils.LayerRepository, op, "アイコンファイル削除失敗", slog.String("name", base), slog.String("err", err.Error()))
		return fmt.Errorf("アイコンファイル削除失敗: %w", err)
	}

	logutils.Info(ctx, logutils.LayerRepository, op, "アイコンファイル削除完了", slog.String("name", base))
	return nil
}
