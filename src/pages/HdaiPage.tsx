import * as React from "react";
import { PartnerSection } from "../components/partner-section";
import { HDAI_DEFAULT_UTM, HDAI_SOURCE } from "../constants/partner";

const PAGE_TITLE = "Collabora con Glazeen.ai — Human Driven AI Summit 2026";
const PAGE_DESCRIPTION =
	"Sviluppiamo agenti AI per conto terzi, anche in white label. Se ci hai conosciuti all'HDAI Summit di Pompei, lasciaci i tuoi contatti.";
const PAGE_URL = "https://glazeen.ai/hdai";

/**
 * Metadati di pagina senza aggiungere una libreria: il sito è una SPA, quindi
 * i tag vanno scritti al mount e ripristinati all'uscita.
 */
function useDocumentMeta() {
	React.useEffect(() => {
		const previousTitle = document.title;
		document.title = PAGE_TITLE;

		const targets: Array<[string, string]> = [
			['meta[name="description"]', PAGE_DESCRIPTION],
			['meta[property="og:title"]', PAGE_TITLE],
			['meta[property="og:description"]', PAGE_DESCRIPTION],
			['meta[property="og:url"]', PAGE_URL],
			['meta[name="twitter:title"]', PAGE_TITLE],
			['meta[name="twitter:description"]', PAGE_DESCRIPTION],
		];

		const restore: Array<() => void> = [];

		for (const [selector, value] of targets) {
			const element = document.querySelector(selector);
			if (!element) continue;
			const previous = element.getAttribute("content") ?? "";
			element.setAttribute("content", value);
			restore.push(() => element.setAttribute("content", previous));
		}

		const canonical = document.querySelector('link[rel="canonical"]');
		if (canonical) {
			const previous = canonical.getAttribute("href") ?? "";
			canonical.setAttribute("href", PAGE_URL);
			restore.push(() => canonical.setAttribute("href", previous));
		}

		return () => {
			document.title = previousTitle;
			for (const undo of restore) undo();
		};
	}, []);
}

export default function HdaiPage() {
	useDocumentMeta();

	return (
		<>
			{/* ── Hero evento ──────────────────────────────────────────
			    Direzione A, "il cartonato": la pagina si presenta come
			    l'oggetto stampato da cui arriva chi scansiona il QR. ── */}
			<section
				aria-labelledby="hdai-title"
				className="bg-background-light px-5 pb-12 pt-8 dark:bg-background-dark sm:px-6 md:pb-20 md:pt-14"
			>
				<div className="container mx-auto max-w-3xl">
					<div className="-rotate-[1.5deg] border-4 border-black bg-white p-5 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] dark:border-white dark:bg-black dark:shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] sm:p-8 md:p-10">
						{/* Occhiello: una riga sola, punto-separata. Tre blocchi
						    impilati qui costerebbero mezza schermata su mobile. */}
						<p className="font-mono text-[11px] font-bold uppercase leading-relaxed tracking-[0.07em] text-primary sm:text-xs">
							Human Driven AI Summit 2026 · Pompei · 18–19 settembre
						</p>

						<hr className="my-4 border-0 border-t-[3px] border-dashed border-black dark:border-white md:my-5" />

						<h1
							id="hdai-title"
							className="font-display text-[2.5rem] leading-[0.94] tracking-tighter text-black text-balance dark:text-white sm:text-6xl md:text-7xl"
						>
							Ci siamo incontrati{" "}
							<span className="text-primary">a Pompei.</span>
						</h1>

						<p className="mt-4 text-sm font-bold leading-relaxed text-black/80 dark:text-white/80 sm:text-base md:mt-6 md:text-lg">
							Glazeen.ai ha sostenuto la pubblicazione degli atti del Summit. Se
							stai leggendo questa pagina dal volume o ci hai conosciuti in
							sala, questo è il posto giusto per parlare di progetti.
						</p>
					</div>
				</div>
			</section>

			<PartnerSection
				variant="hdai"
				source={HDAI_SOURCE}
				defaultUtm={HDAI_DEFAULT_UTM}
			/>
		</>
	);
}
