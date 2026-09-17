import { Check } from "lucide-react";
import * as React from "react";
import { cn } from "../../lib/utils";

/**
 * Primitive di form in stile "Honest Blueprint": bordo inchiostro, nessun
 * raggio, nessuna ombra sugli input (l'ombra è riservata all'azione primaria).
 *
 * Regole trasversali rispettate qui:
 * - `text-base` = 16px, altrimenti iOS Safari zooma al focus.
 * - area di tap minima 44px su ogni controllo.
 * - lo stato non dipende mai dal solo colore: bordo più spesso + icona.
 */

const CONTROL_BASE =
	"w-full border-4 border-black dark:border-white bg-white dark:bg-black text-black dark:text-white font-bold px-4 py-3 text-base transition-colors focus:outline-none focus:border-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const CONTROL_ERROR = "border-red-700 dark:border-red-500";

function FieldLabel({
	htmlFor,
	children,
	required,
}: {
	htmlFor: string;
	children: React.ReactNode;
	required?: boolean;
}) {
	return (
		<label
			htmlFor={htmlFor}
			className="text-xs font-black uppercase tracking-widest text-black dark:text-white"
		>
			{children}
			{required && (
				<span className="text-primary ml-1" aria-hidden="true">
					*
				</span>
			)}
		</label>
	);
}

function FieldError({ id, message }: { id: string; message?: string }) {
	if (!message) return null;
	return (
		<p
			id={id}
			className="mt-0.5 text-xs font-bold text-red-700 dark:text-red-400"
		>
			{message}
		</p>
	);
}

/* ─── Input ───────────────────────────────────────────────── */

interface InputFieldProps
	extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> {
	id: string;
	label: string;
	error?: string;
}

export const InputField = React.forwardRef<HTMLInputElement, InputFieldProps>(
	({ id, label, error, required, className, ...props }, ref) => {
		const errorId = `${id}-error`;
		return (
			<div className="flex flex-col gap-1.5">
				<FieldLabel htmlFor={id} required={required}>
					{label}
				</FieldLabel>
				<input
					ref={ref}
					id={id}
					aria-invalid={error ? true : undefined}
					aria-describedby={error ? errorId : undefined}
					className={cn(
						CONTROL_BASE,
						"min-h-[48px]",
						error && CONTROL_ERROR,
						className,
					)}
					{...props}
				/>
				<FieldError id={errorId} message={error} />
			</div>
		);
	},
);
InputField.displayName = "InputField";

/* ─── Textarea ────────────────────────────────────────────── */

interface TextareaFieldProps
	extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "id"> {
	id: string;
	label: string;
	error?: string;
	/** Mostrato sotto il campo, es. contatore caratteri. */
	hint?: string;
}

export const TextareaField = React.forwardRef<
	HTMLTextAreaElement,
	TextareaFieldProps
>(({ id, label, error, hint, required, className, ...props }, ref) => {
	const errorId = `${id}-error`;
	const hintId = `${id}-hint`;
	return (
		<div className="flex flex-col gap-1.5">
			<FieldLabel htmlFor={id} required={required}>
				{label}
			</FieldLabel>
			<textarea
				ref={ref}
				id={id}
				rows={4}
				aria-invalid={error ? true : undefined}
				aria-describedby={
					cn(error && errorId, hint && hintId).trim() || undefined
				}
				className={cn(
					CONTROL_BASE,
					"resize-none",
					error && CONTROL_ERROR,
					className,
				)}
				{...props}
			/>
			{hint && (
				<p
					id={hintId}
					className="text-right text-xs font-bold tabular-nums text-black/50 dark:text-white/50"
				>
					{hint}
				</p>
			)}
			<FieldError id={errorId} message={error} />
		</div>
	);
});
TextareaField.displayName = "TextareaField";

/* ─── Radio a card ────────────────────────────────────────── */

interface RadioCardGroupProps {
	name: string;
	legend: string;
	required?: boolean;
	value: string;
	options: ReadonlyArray<{ value: string; label: string }>;
	error?: string;
	disabled?: boolean;
	onChange: (value: string) => void;
	/** Applicato al primo input, per poter dare il focus al gruppo in errore. */
	firstInputRef?: React.Ref<HTMLInputElement>;
}

export function RadioCardGroup({
	name,
	legend,
	required,
	value,
	options,
	error,
	disabled,
	onChange,
	firstInputRef,
}: RadioCardGroupProps) {
	const errorId = `${name}-error`;
	return (
		<fieldset
			className="border-0 p-0 m-0"
			aria-invalid={error ? true : undefined}
			aria-describedby={error ? errorId : undefined}
		>
			<legend className="mb-3 p-0 text-xs font-black uppercase tracking-widest text-black dark:text-white">
				{legend}
				{required && (
					<span className="text-primary ml-1" aria-hidden="true">
						*
					</span>
				)}
			</legend>

			<div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
				{options.map((option, index) => {
					const id = `${name}-${option.value}`;
					const selected = value === option.value;
					return (
						<label
							key={option.value}
							htmlFor={id}
							className={cn(
								"relative flex min-h-[44px] cursor-pointer items-center gap-3 border-4 bg-white p-3 transition-colors dark:bg-black",
								// Lo stato selezionato si legge anche senza colore:
								// riempimento pieno + segno di spunta.
								selected
									? "border-black bg-primary text-white dark:border-white"
									: "border-black text-black hover:bg-black/5 dark:border-white dark:text-white dark:hover:bg-white/10",
								error && !selected && CONTROL_ERROR,
								disabled && "cursor-not-allowed opacity-60",
							)}
						>
							<input
								ref={index === 0 ? firstInputRef : undefined}
								id={id}
								type="radio"
								name={name}
								value={option.value}
								checked={selected}
								disabled={disabled}
								onChange={() => onChange(option.value)}
								className="peer sr-only"
							/>
							<span
								aria-hidden="true"
								className={cn(
									"flex h-5 w-5 shrink-0 items-center justify-center border-[3px] border-black bg-white",
									selected && "text-primary",
								)}
							>
								{selected && <Check className="h-3.5 w-3.5" strokeWidth={5} />}
							</span>
							<span
								className={cn(
									"text-sm font-bold leading-tight",
									selected && "text-white",
								)}
							>
								{option.label}
							</span>
							{/* Anello di focus visibile: l'input è sr-only, quindi il
							    contorno va disegnato sulla card. */}
							<span
								aria-hidden="true"
								className="pointer-events-none absolute -inset-1 hidden peer-focus-visible:block outline-2 outline-offset-0 outline-primary"
							/>
						</label>
					);
				})}
			</div>

			<FieldError id={errorId} message={error} />
		</fieldset>
	);
}

/* ─── Checkbox ────────────────────────────────────────────── */

interface CheckboxFieldProps {
	id: string;
	checked: boolean;
	disabled?: boolean;
	error?: string;
	onChange: (checked: boolean) => void;
	children: React.ReactNode;
	inputRef?: React.Ref<HTMLInputElement>;
}

export function CheckboxField({
	id,
	checked,
	disabled,
	error,
	onChange,
	children,
	inputRef,
}: CheckboxFieldProps) {
	const errorId = `${id}-error`;
	return (
		<div className="flex flex-col gap-1.5">
			<label
				htmlFor={id}
				className={cn(
					"group relative flex min-h-[44px] cursor-pointer items-start gap-3 py-1",
					disabled && "cursor-not-allowed opacity-60",
				)}
			>
				<input
					ref={inputRef}
					id={id}
					type="checkbox"
					checked={checked}
					disabled={disabled}
					aria-invalid={error ? true : undefined}
					aria-describedby={error ? errorId : undefined}
					onChange={(event) => onChange(event.target.checked)}
					className="peer sr-only"
				/>
				<span
					aria-hidden="true"
					className={cn(
						"mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center border-4 bg-white text-black transition-colors peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary",
						checked ? "border-black bg-primary text-white" : "border-black",
						error && !checked && CONTROL_ERROR,
					)}
				>
					{checked && <Check className="h-4 w-4" strokeWidth={5} />}
				</span>
				<span className="text-sm font-bold leading-snug text-black dark:text-white">
					{children}
				</span>
			</label>
			<FieldError id={errorId} message={error} />
		</div>
	);
}

/**
 * Honeypot anti-bot. Fuori schermo e non focusabile, ma **non** `display:none`:
 * alcuni bot ignorano i campi nascosti così, e alcuni screen reader li
 * annuncerebbero comunque. Vedi SPEC §9.
 */
export function HoneypotField({
	value,
	onChange,
}: {
	value: string;
	onChange: (value: string) => void;
}) {
	return (
		<div
			aria-hidden="true"
			className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden"
		>
			<label htmlFor="partner-website">Non compilare questo campo</label>
			<input
				id="partner-website"
				name="website"
				type="text"
				tabIndex={-1}
				autoComplete="off"
				value={value}
				onChange={(event) => onChange(event.target.value)}
			/>
		</div>
	);
}
