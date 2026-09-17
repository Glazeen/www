/**
 * Costanti della sezione "Collabora con noi" e della landing `/hdai`.
 *
 * I valori marcati [DECISIONE UMANA] non vanno inventati: sono isolati qui
 * perché cambiarli sia una riga sola. Vedi SPEC §4.5, §11, §16.
 */

/**
 * [DECISIONE UMANA] Indirizzo pubblico mostrato nel messaggio di successo e nel
 * fallback di errore. Deve coincidere con quello stampato sul cartonato.
 */
export const CONTACT_EMAIL = "info@glazeen.ai";

/**
 * [DECISIONE UMANA — DA CREARE] Informativa privacy.
 *
 * ⚠ Questa pagina NON esiste ancora nel sito. La SPEC §11 è esplicita: senza
 * informativa il form non può andare online. Il valore qui sotto è un
 * segnaposto che rende la pagina visualizzabile; prima del Summit va creata la
 * pagina reale (o sostituito l'URL con quello definitivo).
 */
export const PRIVACY_URL = "/privacy";

/** Sorgente del lead per la landing da QR code. Vedi SPEC §7. */
export const HDAI_SOURCE = "hdai2026-book";

/** UTM di default quando il QR viene scansionato senza parametri nell'URL. */
export const HDAI_DEFAULT_UTM = {
	utmSource: "hdai2026",
	utmMedium: "print",
	utmCampaign: "book",
} as const;

/** Illustrazione della sezione partnership. */
export const PARTNER_ILLUSTRATION = "/hdai-collaborazione.webp";

/** Opzioni del selettore "Di cosa vorresti parlare?". Ordine da SPEC §4.4. */
export const PARTNER_TYPES = [
	{
		value: "conto_terzi",
		label: "Affidarvi un progetto per un mio cliente",
	},
	{
		value: "partnership",
		label: "Partnership commerciale o segnalazione",
	},
	{
		value: "integrazione",
		label: "Integrare i vostri agenti nel mio prodotto",
	},
	{ value: "altro", label: "Altro / non so ancora" },
] as const;

export type PartnerType = (typeof PARTNER_TYPES)[number]["value"];

/**
 * Testo esatto del consenso obbligatorio. Va conservato insieme al lead
 * (SPEC §11), quindi viene inviato nel payload e non solo mostrato a schermo.
 */
export const CONSENT_PRIVACY_TEXT =
	"Ho letto l'informativa privacy e acconsento al trattamento dei miei dati per essere ricontattato.";

export const CONSENT_MARKETING_TEXT =
	"Voglio ricevere aggiornamenti e casi studio da Glazeen.ai.";

/** Limite del campo messaggio; oltre CHAR_COUNTER_FROM compare il contatore. */
export const MESSAGE_MAX = 500;
export const MESSAGE_COUNTER_FROM = 400;
