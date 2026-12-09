export type NavItem = {
	href: string;
	label: string;
	icon: string;
	active: boolean;
};

export type UserMe = {
	uuid: string;
	name: string;
	email: string;
	departmentName: string;
	icon: string;
	iconBase64: string;
	isSupporter: boolean;
	isAdmin: boolean;
	lineID: string;
	lastLoggedInAt: string;
};

export type QuestionListItem = {
	uuid: string;
	title: string;
	content: string;
	supportStatus: string;
	isRequireHumanSupport: boolean;
	questionUserUUID: string;
	questionUserName: string;
	questionUserDepartment: string;
	answerDue?: string;
	answerDueDate?: string;
	tags: string[];
	createdAt: string;
	createdDate: string;
	createdTime: string;
};

export type TimelineItem = {
	uuid: string;
	content: string;
	userUuid: string;
	userName: string;
	isSupporter: boolean;
	isAdmin: boolean;
	createdAt: string;
};

export type ReferItem = {
	uuid?: string;
	name: string;
	url: string;
	userUuid?: string;
	createdAt?: string;
};

export type QuestionSummaryReference = {
	uuid?: string;
	name: string;
	url: string;
};

export type QuestionSummary = {
	uuid: string;
	title: string;
	content: string;
	answer: string;
	references: QuestionSummaryReference[];
};

export type QuestionDetail = {
	uuid: string;
	title: string;
	supportStatus: string;
	isRequireHumanSupport: boolean;
	answerDue?: string;
	questionUserUUID: string;
	questionUserName: string;
	questionUserDepartment: string;
	questionUserIcon: string;
	tags: string[];
	contents: TimelineItem[];
	answers: TimelineItem[];
	memos?: TimelineItem[];
	refers: ReferItem[];
	summary?: QuestionSummary;
	createdAt: string;
	createdDate: string;
	createdTime: string;
};

export type SummaryListItem = {
	uuid: string;
	title: string;
	content: string;
	answer: string;
	tags: string[];
	references: QuestionSummaryReference[];
	createdAt: string;
	createdDate: string;
	createdTime: string;
};

export type FAQUpdatePayload = {
	supportStatus: string;
	summary?: SummaryListItem;
};

export type TagStat = {
	name: string;
	count: number;
};

export type LogDownloadIssue = {
	password?: string;
	downloadKey?: string;
	key?: string;
	filename?: string;
};

export type ChatTimelineEntry = TimelineItem & {
	kind: 'content' | 'answer' | 'memo' | 'refer';
	refers?: ReferItem[];
	name?: string;
	url?: string;
};