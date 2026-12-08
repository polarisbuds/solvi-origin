package converter

import (
	"encoding/base64"
	"fmt"
	"html/template"
	outputmodel "solvi/internal/application/model/output_model"
	"solvi/internal/domain/entity"
)

const datetimeFormat = "2006/01/02 15:04:05"

func UserEntityToOutput(u *entity.User) outputmodel.UserOutput {
	icon := ""
	base64Text := ""
	if u.Icon != nil {
		icon = *u.Icon
		base64Icon := base64.StdEncoding.EncodeToString(u.IconBlob)
		base64Text = fmt.Sprintf("%s,%s", iconPNGDataURLPrefix, base64Icon)
	}

	var lastLoggedInAt string
	if u.LastLoggedInAt != nil {
		lastLoggedInAt = u.LastLoggedInAt.Format(datetimeFormat)
	}

	return outputmodel.UserOutput{
		UUID:           u.UUID.String(),
		Name:           u.Name,
		Email:          u.Email,
		DepartmentName: u.DepartmentName,
		Icon:           icon,
		IconBase64:     template.URL(base64Text),
		IsSupporter:    u.IsSupporter,
		IsAdmin:        u.IsAdmin,
		LineID:         u.LineWorksLoginID,
		LastLoggedInAt: lastLoggedInAt,
	}
}
