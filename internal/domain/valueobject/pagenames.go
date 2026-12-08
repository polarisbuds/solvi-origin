package valueobject

import "fmt"

type PageName int

const (
	Login PageName = iota
	Home
	Question
	NewQuestion
	FAQ
	Profile
	Tag
	Users
	Log
)

const (
	Logout PageName = 99
)

func (p PageName) Name() string {
	switch p {
	case Login:
		return "Login"
	case Logout:
		return "Logout"
	case Home:
		return "Home"
	case Question:
		return "Question"
	case NewQuestion:
		return "Question.New"
	case FAQ:
		return "FAQ"
	case Profile:
		return "Profile"
	case Tag:
		return "Tag"
	case Users:
		return "User"
	case Log:
		return "Log"
	default:
		panic(fmt.Sprintf("unexpected valueobject.PageName: %#v", p))
	}
}
