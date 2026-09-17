import { CheckCircle2, Send } from "lucide-react";
import * as React from "react";
import {
	CONSENT_MARKETING_TEXT,
	CONSENT_PRIVACY_TEXT,
	CONTACT_EMAIL,
	MESSAGE_COUNTER_FROM,
	MESSAGE_MAX,
	PARTNER_TYPES,
	PRIVACY_URL,
} from "../constants/partner";
import { track } from "../lib/analytics";
import { Button } from "./ui/button";
import {
	CheckboxField,
	HoneypotField,
	InputField,
	RadioCardGroup,
	TextareaField,
} from "./ui/field";

/* ─── Modello ─────────────────────────────────────────────── */

interface Fields {
	name: string;
	company: string;
	role: string;
	email: string;
	phone: string;
	type: string;
	message: string;
	consentPrivacy: boolean;
	consentMarketing: boolean;
	website: string;
}

type FieldName = keyof Fields;
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success";

const EMPTY: Fields = {
	name: "",
	company: "",
	role: "",
	email: "",
	phone: "",
	type: "",
	message: "",
	consentPrivacy: false,
	consentMarketing: false,
	website: "",
};

/** Ordine di lettura del form: decide quale campo riceve il focus in errore. */
const FIELD_ORDER: FieldName[] = [
	"name",
	"company",
	"role",
	"email",
	"phone",
	"type",
	"message",
	"consentPrivacy",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: FieldName, fields: Fields): string | undefined {
	switch (field) {
		case "name": {
			const value = fields.name.trim();
			if (value.length < 2 || value.length > 80)
				return "Inserisci il tuo nome e cognome";
			return undefined;
		}
		case "company": {
			const value = fields.company.trim();
			if (value.length < 2 || value.length > 100)
				return "Inserisci il nome dell'azienda";
			return undefined;
		}
		case "role":
			return fields.role.trim().length > 80
				? "Massimo 80 caratteri"
				: undefined;
		case "email": {
			// I domini gratuiti sono ammessi: molti consulenti usano Gmail.
			const value = fields.email.trim();
			if (!EMAIL_RE.test(value) || value.length > 120)
				return "Inserisci un indirizzo email valido";
			return undefined;
		}
		case "phone":
			return fields.phone.trim().length > 30
				? "Massimo 30 caratteri"
				: undefined;
		case "type":
			return fields.type ? undefined : "Scegli un'opzione";
		case "message":
			return fields.message.trim().length > MESSAGE_MAX
				? `Massimo ${MESSAGE_MAX} caratteri`
				: undefined;
		case "consentPrivacy":
			return fields.consentPrivacy
				? undefined
				: "Per proseguire serve il consenso al trattamento dei dati";
		default:
			return undefined;
	}
}

/** `partner_form_start` va emesso una sola volta per sessione (SPEC §10). */
let formStartTracked = false;

/* ─── Componente ──────────────────────────────────────────── */

export interface PartnerFormProps {
	source: string;
	/** UTM usati quando l'URL non ne porta (caso QR stampato). */
	defaultUtm?: { utmSource: string; utmMedium: string; utmCampaign: string };
}

export function PartnerForm({ source, defaultUtm }: PartnerFormProps) {
	const [fields, setFields] = React.useState<Fields>(EMPTY);
	const [errors, setErrors] = React.useState<Errors>({});
	const [status, setStatus] = React.useState<Status>("idle");
	const [submitError, setSubmitError] = React.useState<string | null>(null);

	// Time-trap: il server scarta gli invii arrivati entro 3s dal mount.
	const renderedAt = React.useRef(Date.now());

	const refs = {
		name: React.useRef<HTMLInputElement>(null),
		company: React.useRef<HTMLInputElement>(null),
		role: React.useRef<HTMLInputElement>(null),
		email: React.useRef<HTMLInputElement>(null),
		phone: React.useRef<HTMLInputElement>(null),
		type: React.useRef<HTMLInputElement>(null),
		message: React.useRef<HTMLTextAreaElement>(null),
		consentPrivacy: React.useRef<HTMLInputElement>(null),
	};

	const utm = React.useMemo(() => {
		const params = new URLSearchParams(window.location.search);
		return {
			utmSource: params.get("utm_source") ?? defaultUtm?.utmSource ?? "",
			utmMedium: params.get("utm_medium") ?? defaultUtm?.utmMedium ?? "",
			utmCampaign: params.get("utm_campaign") ?? defaultUtm?.utmCampaign ?? "",
		};
	}, [defaultUtm]);

	function setField<K extends FieldName>(field: K, value: Fields[K]) {
		setFields((prev) => ({ ...prev, [field]: value }));
		// La validazione non scatta mentre si digita: è punitiva. Qui si pulisce
		// soltanto un errore già mostrato, così l'utente vede che sta rimediando.
		setErrors((prev) =>
			prev[field] === undefined ? prev : { ...prev, [field]: undefined },
		);
	}

	function handleBlur(field: FieldName) {
		// Non segnalare un campo facoltativo ancora vuoto.
		const optional = ["role", "phone", "message"].includes(field);
		if (optional && !String(fields[field]).trim()) return;
		const message = validateField(field, fields);
		setErrors((prev) => ({ ...prev, [field]: message }));
	}

	function handleFirstFocus() {
		if (formStartTracked) return;
		formStartTracked = true;
		track("partner_form_start", { source });
	}

	async function handleSubmit(event: React.FormEvent) {
		event.preventDefault();
		setSubmitError(null);

		const next: Errors = {};
		for (const field of FIELD_ORDER) {
			const message = validateField(field, fields);
			if (message) next[field] = message;
		}
		setErrors(next);

		const firstInvalid = FIELD_ORDER.find((field) => next[field]);
		if (firstInvalid) {
			// Nessuna chiamata al server se il client sa già che fallirà.
			refs[firstInvalid as keyof typeof refs]?.current?.focus();
			return;
		}

		setStatus("submitting");

		const payload = {
			name: fields.name.trim(),
			company: fields.company.trim(),
			role: fields.role.trim(),
			email: fields.email.trim().toLowerCase(),
			phone: fields.phone.trim(),
			type: fields.type,
			message: fields.message.trim(),
			consentPrivacy: fields.consentPrivacy,
			consentMarketing: fields.consentMarketing,
			consentPrivacyText: CONSENT_PRIVACY_TEXT,
			website: fields.website,
			renderedAt: renderedAt.current,
			source,
			...utm,
		};

		try {
			const apiUrl = import.meta.env.VITE_CONTACT_API_URL ?? "";
			const response = await fetch(`${apiUrl}/api/partner-lead`, {
				method: "POST",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify(payload),
			});

			if (response.ok) {
				track("generate_lead", {
					source,
					type: fields.type,
					utm_source: utm.utmSource,
				});
				setStatus("success");
				return;
			}

			if (response.status === 400) {
				const body = (await response.json().catch(() => ({}))) as {
					errors?: Errors;
				};
				setErrors(body.errors ?? {});
				const firstServerError = FIELD_ORDER.find((f) => body.errors?.[f]);
				if (firstServerError) {
					refs[firstServerError as keyof typeof refs]?.current?.focus();
				}
				track("partner_form_error", { source, reason: "validation" });
			} else {
				// 429 e 500 mostrano lo stesso messaggio generico: nessun dettaglio
				// interno arriva al client.
				track("partner_form_error", {
					source,
					reason: response.status === 429 ? "rate_limit" : "server",
				});
				setSubmitError(
					`Non siamo riusciti a inviare la richiesta. Riprova tra un momento, oppure scrivici a ${CONTACT_EMAIL}.`,
				);
			}
		} catch {
			track("partner_form_error", { source, reason: "network" });
			setSubmitError(
				`Non siamo riusciti a inviare la richiesta. Riprova tra un momento, oppure scrivici a ${CONTACT_EMAIL}.`,
			);
		} finally {
			// I dati inseriti non vengono mai azzerati su errore.
			setStatus((current) => (current === "success" ? current : "idle"));
		}
	}

	if (status === "success") {
		return (
			<div
				role="status"
				className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:border-white dark:bg-black sm:p-8"
			>
				<div className="mb-5 inline-flex border-4 border-black bg-primary p-3 dark:border-white">
					<CheckCircle2 className="h-8 w-8 text-white" strokeWidth={2.5} />
				</div>
				<h3 className="font-display text-2xl uppercase leading-none tracking-tighter text-black dark:text-white sm:text-3xl">
					Richiesta ricevuta.
				</h3>
				<p className="mt-3 text-base font-bold leading-relaxed text-black/75 dark:text-white/75">
					Ti scriviamo entro due giorni lavorativi all'indirizzo che ci hai
					lasciato. Se hai fretta, scrivici direttamente a{" "}
					<a
						href={`mailto:${CONTACT_EMAIL}`}
						className="text-primary underline decoration-4 underline-offset-4"
					>
						{CONTACT_EMAIL}
					</a>
					.
				</p>
			</div>
		);
	}

	const submitting = status === "submitting";
	const messageLength = fields.message.length;

	return (
		<form
			onSubmit={handleSubmit}
			onFocus={handleFirstFocus}
			noValidate
			className="relative flex flex-col gap-5"
		>
			<HoneypotField
				value={fields.website}
				onChange={(value) => setField("website", value)}
			/>

			<InputField
				ref={refs.name}
				id="partner-name"
				name="name"
				label="Nome e cognome"
				autoComplete="name"
				required
				disabled={submitting}
				value={fields.name}
				error={errors.name}
				onChange={(event) => setField("name", event.target.value)}
				onBlur={() => handleBlur("name")}
			/>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<InputField
					ref={refs.company}
					id="partner-company"
					name="company"
					label="Azienda"
					autoComplete="organization"
					required
					disabled={submitting}
					value={fields.company}
					error={errors.company}
					onChange={(event) => setField("company", event.target.value)}
					onBlur={() => handleBlur("company")}
				/>
				<InputField
					ref={refs.role}
					id="partner-role"
					name="role"
					label="Ruolo (facoltativo)"
					autoComplete="organization-title"
					disabled={submitting}
					value={fields.role}
					error={errors.role}
					onChange={(event) => setField("role", event.target.value)}
					onBlur={() => handleBlur("role")}
				/>
			</div>

			<div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
				<InputField
					ref={refs.email}
					id="partner-email"
					name="email"
					type="email"
					label="Email aziendale"
					autoComplete="email"
					inputMode="email"
					required
					disabled={submitting}
					value={fields.email}
					error={errors.email}
					onChange={(event) => setField("email", event.target.value)}
					onBlur={() => handleBlur("email")}
				/>
				<InputField
					ref={refs.phone}
					id="partner-phone"
					name="phone"
					type="tel"
					label="Telefono (facoltativo)"
					autoComplete="tel"
					inputMode="tel"
					disabled={submitting}
					value={fields.phone}
					error={errors.phone}
					onChange={(event) => setField("phone", event.target.value)}
					onBlur={() => handleBlur("phone")}
				/>
			</div>

			<RadioCardGroup
				name="type"
				legend="Di cosa vorresti parlare?"
				required
				disabled={submitting}
				value={fields.type}
				options={PARTNER_TYPES}
				error={errors.type}
				firstInputRef={refs.type}
				onChange={(value) => setField("type", value)}
			/>

			<TextareaField
				ref={refs.message}
				id="partner-message"
				name="message"
				label="Raccontaci in due righe (facoltativo)"
				maxLength={MESSAGE_MAX}
				disabled={submitting}
				value={fields.message}
				error={errors.message}
				hint={
					messageLength > MESSAGE_COUNTER_FROM
						? `${messageLength} / ${MESSAGE_MAX}`
						: undefined
				}
				onChange={(event) => setField("message", event.target.value)}
				onBlur={() => handleBlur("message")}
			/>

			<div className="flex flex-col gap-2 border-t-4 border-black pt-5 dark:border-white">
				<CheckboxField
					id="partner-consent-privacy"
					inputRef={refs.consentPrivacy}
					checked={fields.consentPrivacy}
					disabled={submitting}
					error={errors.consentPrivacy}
					onChange={(checked) => setField("consentPrivacy", checked)}
				>
					Ho letto l'
					<a
						href={PRIVACY_URL}
						target="_blank"
						rel="noopener"
						className="text-primary underline decoration-2 underline-offset-2"
					>
						informativa privacy
					</a>{" "}
					e acconsento al trattamento dei miei dati per essere ricontattato.
					<span className="text-primary ml-1" aria-hidden="true">
						*
					</span>
				</CheckboxField>

				<CheckboxField
					id="partner-consent-marketing"
					checked={fields.consentMarketing}
					disabled={submitting}
					onChange={(checked) => setField("consentMarketing", checked)}
				>
					{CONSENT_MARKETING_TEXT}
				</CheckboxField>
			</div>

			{submitError && (
				<p
					role="alert"
					className="border-4 border-red-700 bg-red-50 p-4 text-sm font-bold text-red-800 dark:bg-red-950 dark:text-red-200"
				>
					{submitError}
				</p>
			)}

			<Button
				type="submit"
				variant="brutalist"
				disabled={submitting}
				className="flex min-h-[56px] w-full items-center justify-center gap-3 px-6 py-4 text-lg uppercase tracking-wide disabled:cursor-not-allowed disabled:opacity-60"
			>
				{submitting ? (
					<>
						<span className="inline-block h-5 w-5 animate-spin rounded-full border-4 border-white/30 border-t-white" />
						Invio in corso…
					</>
				) : (
					<>
						<Send className="h-5 w-5" strokeWidth={2.5} />
						Invia la richiesta
					</>
				)}
			</Button>

			<p className="text-sm font-bold text-black/60 dark:text-white/60">
				Ti rispondiamo entro due giorni lavorativi. Nessuna newsletter
				automatica.
			</p>
		</form>
	);
}
