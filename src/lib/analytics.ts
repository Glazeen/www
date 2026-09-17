/**
 * Wrapper sottile sopra Umami (caricato in `index.html`).
 *
 * È volutamente isolato e a prova di assenza: se lo script non è caricato, o è
 * bloccato da un ad blocker, `track` non fa nulla e non solleva mai. Nessun
 * dato personale va passato qui dentro — solo metadati di evento.
 */

type UmamiGlobal = {
	track?: (event: string, data?: Record<string, unknown>) => void;
};

export function track(event: string, data?: Record<string, unknown>): void {
	try {
		const umami = (window as Window & { umami?: UmamiGlobal }).umami;
		umami?.track?.(event, data);
	} catch {
		// L'analytics non deve mai rompere l'interazione dell'utente.
	}
}
