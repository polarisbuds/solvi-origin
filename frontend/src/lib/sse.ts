import { withBase } from './path';
import type {
	FAQUpdatePayload,
	QuestionDetail,
	QuestionListItem,
	UserMe
} from './types';

const SOLVI_SSE_EVENTS = [
	'time-tick',
	'create-question',
	'create-content',
	'create-answer',
	'create-memo',
	'create-refer',
	'update-question',
	'update-faq',
	'update-user',
	'delete-question'
] as const;

export type SolviSSEEvent = (typeof SOLVI_SSE_EVENTS)[number];

export type SolviSSECallbacks = {
	onEvent?: (name: SolviSSEEvent, detail: unknown) => void;
};

function parseEventDetail(name: string, data: string): unknown {
	let parsed: unknown = data;
	try {
		parsed = JSON.parse(data);
	} catch {
		return data;
	}
	return parsed;
}

export function connectSolviSSE(callbacks: SolviSSECallbacks = {}) {
	const es = new EventSource(withBase('/sse'));

	const handler = (name: SolviSSEEvent) => (event: MessageEvent) => {
		const detail = parseEventDetail(name, event.data);
		callbacks.onEvent?.(name, detail);
		if (typeof window !== 'undefined') {
			window.dispatchEvent(new CustomEvent(name, { detail }));
		}
	};

	for (const name of SOLVI_SSE_EVENTS) {
		es.addEventListener(name, handler(name));
	}

	const close = () => es.close();
	window.addEventListener('pagehide', close, { once: true });
	window.addEventListener('pageshow', (e) => {
		if (e.persisted) {
			close();
			location.reload();
		}
	});

	return () => {
		close();
		window.removeEventListener('pagehide', close);
	};
}

export function asQuestionListItem(d: unknown): QuestionListItem {
	return d as QuestionListItem;
}

export function asQuestionDetail(d: unknown): QuestionDetail {
	return d as QuestionDetail;
}

export function asUserMe(d: unknown): UserMe {
	return d as UserMe;
}

export function asFAQUpdate(d: unknown): FAQUpdatePayload {
	return d as FAQUpdatePayload;
}