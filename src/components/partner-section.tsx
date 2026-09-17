import * as React from "react";
import { PARTNER_ILLUSTRATION } from "../constants/partner";
import { track } from "../lib/analytics";
import { PartnerForm } from "./partner-form";

const CARDS = [
	{
		title: "Sviluppo per conto terzi",
		body: "Ci affidi il progetto, lo realizziamo noi. Resti tu l'interlocutore del cliente: noi lavoriamo dietro le quinte, anche con il tuo brand.",
	},
	{
		title: "Partnership commerciale",
		body: "Ci segnali un'opportunità, condividiamo il valore. Accordo semplice, nessun vincolo di esclusiva.",
	},
	{
		title: "Integrazione tecnologica",
		body: "Portiamo i nostri agenti dentro il tuo prodotto o la tua piattaforma, via API.",
	},
] as const;

/** Emette `partner_section_view` quando la sezione è visibile ≥50% per 1s. */
function useSectionView(
	ref: React.RefObject<HTMLElement | null>,
	source: string,
) {
	React.useEffect(() => {
		const node = ref.current;
		if (!node || typeof IntersectionObserver === "undefined") return;

		let timer: ReturnType<typeof setTimeout> | undefined;
		let fired = false;

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry.isIntersecting && !fired) {
					timer = setTimeout(() => {
						fired = true;
						track("partner_section_view", { source });
						observer.disconnect();
					}, 1000);
				} else if (timer) {
					clearTimeout(timer);
					timer = undefined;
				}
			},
			{ threshold: 0.5 },
		);

		observer.observe(node);
		return () => {
			if (timer) clearTimeout(timer);
			observer.disconnect();
		};
	}, [ref, source]);
}

export interface PartnerSectionProps {
	variant: "home" | "hdai";
	source: string;
	defaultUtm?: { utmSource: string; utmMedium: string; utmCampaign: string };
}

export function PartnerSection({
	variant,
	source,
	defaultUtm,
}: PartnerSectionProps) {
	const ref = React.useRef<HTMLElement>(null);
	useSectionView(ref, source);

	return (
		<section
			ref={ref}
			id="collabora"
			aria-labelledby="collabora-title"
			// L'header sticky è alto 80px (h-20) più 4px di bordo: senza questo
			// scroll-margin l'ancora /#collabora finisce sotto la barra.
			className="scroll-mt-[84px] border-t-4 border-black bg-white px-6 py-14 dark:border-white dark:bg-black md:py-20"
		>
			<div className="container mx-auto max-w-5xl">
				<p className="mb-3 font-mono text-xs font-bold uppercase tracking-[0.16em] text-primary">
					Partnership
				</p>
				<h2
					id="collabora-title"
					className="font-display text-3xl uppercase leading-[0.95] tracking-tighter text-black text-balance dark:text-white sm:text-4xl md:text-5xl"
				>
					Portaci il tuo progetto. Lo costruiamo insieme.
				</h2>
				<p className="mt-4 max-w-2xl text-base font-bold leading-relaxed text-black/70 dark:text-white/70 md:text-lg">
					Lavoriamo come partner tecnico di agenzie, software house e società di
					consulenza: sviluppiamo gli agenti AI che i vostri clienti chiedono,
					anche in white label. Tu mantieni la relazione, noi mettiamo la
					tecnologia.
				</p>

				{/* L'illustrazione sta sotto l'affermazione che illustra, non sopra il
				    titolo: in cima mangerebbe il budget di viewport su mobile. */}
				<div className="mt-8 border-4 border-black bg-white dark:border-white md:mt-10">
					<img
						src={PARTNER_ILLUSTRATION}
						alt=""
						width={1000}
						height={768}
						loading="lazy"
						decoding="async"
						className="block w-full"
					/>
				</div>

				{/* Card: 1 colonna sotto i 768px, 3 sopra. */}
				<div className="mt-10 grid grid-cols-1 gap-6 md:mt-12 md:grid-cols-3">
					{CARDS.map((card) => (
						<div
							key={card.title}
							className="border-4 border-black bg-white p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:border-white dark:bg-black dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)]"
						>
							<h3 className="font-display text-lg uppercase leading-tight tracking-tight text-black dark:text-white">
								{card.title}
							</h3>
							<p className="mt-3 text-sm font-normal leading-relaxed text-black/75 dark:text-white/75">
								{card.body}
							</p>
						</div>
					))}
				</div>

				{/* Form sbozzato: nessun contenitore con bordo attorno al form, solo
				    una riga di separazione. I bordi restano ai controlli. */}
				<div className="mx-auto mt-14 max-w-[720px] border-t-4 border-black pt-10 dark:border-white md:mt-20">
					<h3 className="mb-6 font-display text-2xl uppercase leading-none tracking-tighter text-black dark:text-white sm:text-3xl">
						Lasciaci i tuoi contatti
					</h3>
					<PartnerForm source={source} defaultUtm={defaultUtm} />
				</div>
			</div>

			{variant === "hdai" && (
				<p className="sr-only">
					Modulo di contatto per i partecipanti dell'Human Driven AI Summit
					2026.
				</p>
			)}
		</section>
	);
}
