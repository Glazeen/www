import { useEffect } from "react";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";

const TEAM_MEMBERS = [
	{
		name: "Alfonso Cannavale",
		initials: "AC",
		role: "CEO & AI ENGINEER",
		focus: "AI TESTING & EVALUATION · AUTOMAZIONE · STRATEGY",
		bio: "Specializzato in AI Testing & Evaluation e architetture di agenti intelligenti. Si occupa della visione strategica e dello sviluppo delle soluzioni AI core che alimentano i prodotti Glazeen.",
	},
	{
		name: "Membro 2",
		initials: "M2",
		role: "CTO & FULL-STACK ENGINEER",
		focus: "CLOUD · DEVOPS · ARCHITETTURA",
		bio: "Esperto in architetture cloud-native e sistemi distribuiti. Progetta l'infrastruttura scalabile e le pipeline di deploy che garantiscono ai clienti affidabilità enterprise e zero downtime.",
	},
	{
		name: "Membro 3",
		initials: "M3",
		role: "CXO & UX ENGINEER",
		focus: "DESIGN · FRONTEND · AI INTERACTION",
		bio: "Responsabile della user experience su tutti i prodotti Glazeen. Progetta interfacce e interazioni intuitive per le soluzioni AI, dal frontend design ai flussi conversazionali, garantendo che ogni touchpoint sia chiaro, accessibile e orientato al risultato.",
	},
	// {
	// 	name: "Membro 4",
	// 	initials: "M4",
	// 	role: "COO & BUSINESS DEVELOPMENT",
	// 	focus: "STRATEGIA · CRESCITA · RELAZIONI",
	// 	bio: "Si occupa dello sviluppo commerciale e delle relazioni con i clienti. Traduce le esigenze delle PMI in roadmap concrete, garantendo che ogni soluzione generi valore misurabile dal primo giorno.",
	// },
] as const;

const VALUES = [
	{
		number: "01",
		title: "PRAGMATISMO",
		description:
			"Sviluppiamo solo ciò che serve davvero alle aziende. Niente feature inutili, niente complessità gratuita. Ogni funzionalità nasce da un bisogno reale osservato sul campo.",
	},
	{
		number: "02",
		title: "SEMPLICITÀ",
		description:
			"Riduciamo la complessità, automatizziamo la manutenzione e rendiamo tutto plug & play. I nostri clienti non devono essere esperti di tecnologia per ottenere risultati.",
	},
	{
		number: "03",
		title: "MISURABILITÀ",
		description:
			"Ogni progetto ha una metrica chiara di miglioramento. Ore risparmiate, errori ridotti, ticket chiusi più velocemente — se non possiamo dimostrarlo, non lo facciamo.",
	},
] as const;

export default function ChiSiamoPage({ onContact }: { onContact: () => void }) {
	useEffect(() => {
		document.title = "Chi Siamo — Il Team Glazeen | Automazione AI per PMI";

		const metaDescription = document.querySelector('meta[name="description"]');
		if (metaDescription) {
			metaDescription.setAttribute(
				"content",
				"Un team di neo-laureati in informatica con la missione di portare tecnologie AI cutting-edge a supporto delle PMI italiane. Scopri il team Glazeen, le nostre competenze e i valori che guidano ogni progetto.",
			);
		}

		return () => {
			document.title =
				"Automazione AI per PMI Italiane | Agenti Intelligenti — Glazeen";
			if (metaDescription) {
				metaDescription.setAttribute(
					"content",
					"Agenti AI pronti all'uso per le PMI italiane. Riduciamo i costi operativi fino al 65%, automatizziamo i processi ripetitivi e portiamo soluzioni enterprise nel tuo business. Richiedi una consulenza gratuita.",
				);
			}
		};
	}, []);

	return (
		<>
			{/* Hero */}
			<section
				className="relative pt-12 pb-16 lg:pt-24 lg:pb-24 border-b-4 border-black dark:border-white"
				aria-label="Chi Siamo"
			>
				<div className="container mx-auto px-6">
					<Badge className="text-sm sm:text-xl">
						CHI SIAMO — IL TEAM GLAZEEN
					</Badge>
					<h1 className="text-3xl md:text-6xl lg:text-8xl xl:text-9xl tracking-tighter mb-8 leading-none font-display uppercase">
						COMPETENZA E <span className="text-primary">VISIONE</span>
					</h1>
					<div className="grid grid-cols-1 xl:grid-cols-12 xl:items-end gap-8 xl:gap-12">
						<div className="xl:col-span-7">
							<p className="text-lg md:text-2xl lg:text-3xl font-bold leading-tight border-l-8 border-primary pl-6">
								Un team di neo-laureati in informatica con l'ambizione di
								portare tecnologie cutting-edge a supporto delle piccole e medie
								imprese italiane.
							</p>
						</div>
						<div className="xl:col-span-5">
							<p className="text-base lg:text-lg font-bold border-l-4 border-primary pl-6 italic opacity-80">
								Non vendiamo tecnologia in astratto: costruiamo soluzioni
								operative che migliorano la produttività, riducono gli attriti e
								garantiscono continuità operativa nel tempo.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Vision */}
			<section
				className="py-12 md:py-24 bg-primary text-white border-b-4 border-black dark:border-white"
				aria-label="La nostra visione"
			>
				<div className="container mx-auto px-6">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
						<div className="lg:col-span-4">
							<h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tighter font-display uppercase leading-[0.9] opacity-30">
								LA NOSTRA VISIONE
							</h2>
						</div>
						<div className="lg:col-span-8">
							<blockquote className="text-2xl md:text-3xl lg:text-4xl font-black leading-tight mb-8">
								"Costruire un ecosistema SaaS modulare, interconnesso e
								misurabile che diventi il centro operativo digitale delle
								imprese."
							</blockquote>
							<p className="text-base md:text-lg font-bold opacity-80 max-w-2xl">
								La nostra visione nasce da un'osservazione diretta: le PMI
								italiane vogliono innovare, ma si scontrano con costi proibitivi
								e soluzioni pensate per le grandi aziende. Noi crediamo che ogni
								impresa meriti strumenti di livello enterprise — senza la
								complessità enterprise. Gli agenti AI sono il nostro primo passo
								concreto verso questa trasformazione: una porta d'ingresso che
								ci permette di conoscere i bisogni reali delle aziende,
								costruire fiducia e misurare con dati concreti l'impatto delle
								nostre soluzioni.
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* Team */}
			<section
				className="py-12 md:py-24 bg-white dark:bg-black border-b-4 border-black dark:border-white"
				aria-label="Il team"
			>

				<div className="container mx-auto px-6">
					<h2 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tighter font-display uppercase leading-[0.9] mb-12 lg:mb-20">
						IL TEAM
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-0 border-4 border-black dark:border-white">
						{TEAM_MEMBERS.map((member, index) => {
							const isLastRow1Col = index === TEAM_MEMBERS.length - 1;
							const isLastInRow2Col = index % 2 === 1;
							const isBottomRow2Col = index >= TEAM_MEMBERS.length - 2;
							const isLastCol4 = index === TEAM_MEMBERS.length - 1;

							return (
								<div
									key={member.name}
									className={[
										"p-8 md:p-10 lg:p-12 border-black dark:border-white group hover:bg-primary transition-colors",
										// Mobile: bottom border except last
										isLastRow1Col ? "" : "border-b-4",
										// Tablet 2-col: right border on left items, bottom border except bottom row
										isLastInRow2Col ? "md:border-r-0" : "md:border-r-4",
										isBottomRow2Col ? "md:border-b-0" : "",
										// Desktop 4-col: right border except last, no bottom borders
										"xl:border-b-0",
										isLastCol4 ? "xl:border-r-0" : "xl:border-r-4",
									].join(" ")}
								>
									{/* Avatar with initials */}
									<div className="bg-black text-white w-20 h-20 md:w-24 md:h-24 flex items-center justify-center mb-6 md:mb-8 border-4 border-primary">
										<span className="text-2xl md:text-3xl font-black">
											{member.initials}
										</span>
									</div>

									{/* Name & Role */}
									<h3 className="text-2xl md:text-3xl lg:text-4xl mb-2 group-hover:text-white font-display uppercase">
										{member.name}
									</h3>
									<div className="text-sm font-black text-primary group-hover:text-black mb-4 tracking-widest">
										{member.role}
									</div>

									{/* Focus tags */}
									<div className="text-xs font-black uppercase tracking-widest opacity-60 group-hover:opacity-100 group-hover:text-white/80 mb-6 border-b-2 border-black/20 dark:border-white/20 group-hover:border-white/40 pb-4">
										{member.focus}
									</div>

									{/* Bio */}
									<p className="text-sm md:text-base font-bold group-hover:text-white/90 leading-relaxed">
										{member.bio}
									</p>
								</div>
							);
						})}
					</div>
				</div>

			</section>

			{/* Values / DNA */}
			<section
				className="py-12 md:py-24 bg-black text-white border-b-4 border-black dark:border-white"
				aria-label="I nostri principi"
			>
				<div className="container mx-auto px-6">
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
						<div className="lg:col-span-4">
							<h2 className="text-4xl md:text-6xl lg:text-7xl tracking-tighter font-display uppercase leading-[0.9] mb-4">
								IL NOSTRO DNA
							</h2>
							<p className="text-base font-bold opacity-60 italic">
								I principi che guidano ogni decisione, ogni riga di codice, ogni
								rapporto con i nostri clienti.
							</p>
						</div>
						<div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-8">
							{VALUES.map((value) => (
								<div
									key={value.number}
									className="p-8 border-4 border-white shadow-[12px_12px_0px_0px_rgba(255,255,255,0.2)] hover:shadow-[12px_12px_0px_0px_rgba(0,104,250,1)] transition-shadow"
								>
									<div className="text-5xl md:text-6xl font-black mb-6 text-primary">
										{value.number}
									</div>
									<h3 className="text-2xl md:text-3xl mb-4 font-display uppercase">
										{value.title}
									</h3>
									<p className="font-bold opacity-80 text-sm leading-relaxed">
										{value.description}
									</p>
								</div>
							))}
						</div>
					</div>
				</div>
			</section>

			{/* CTA */}
			<section
				className="py-16 md:py-32 bg-background-light dark:bg-background-dark"
				aria-label="Contattaci"
			>
				<div className="container mx-auto px-6 text-center">
					<h2 className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl tracking-tighter font-display uppercase leading-[0.9] mb-8">
						LAVORIAMO <span className="text-primary">INSIEME</span>
					</h2>
					<p className="text-base md:text-xl font-bold max-w-2xl mx-auto mb-12 opacity-80">
						Hai un processo da automatizzare? Un'idea da esplorare? Parliamone.
						La prima consulenza è sempre gratuita — e già dal primo incontro
						saprai esattamente cosa possiamo fare per la tua azienda.
					</p>
					<div className="flex justify-center">
						<Button
							className="lg:hidden"
							variant="brutalist"
							onClick={onContact}
						>
							RICHIEDI UNA CONSULENZA
						</Button>
						<Button
							className="hidden lg:block"
							variant="brutalist"
							size="lg"
							onClick={onContact}
						>
							RICHIEDI UNA CONSULENZA GRATUITA
						</Button>
					</div>
				</div>
			</section>
		</>
	);
}
