import Hero from "../components/hero";

export default function HomePage({ onContact }: { onContact: () => void }) {
	return (
		<>
			<Hero onContact={onContact} />
			<section
				className="py-12 md:py-24 bg-white dark:bg-black overflow-hidden"
				id="features"
				aria-label="I nostri valori"
			>
				<div className="container mx-auto px-6">
					{/* Heading Split */}
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16 items-start">
						<div className="lg:col-span-8">
							<h2 className="text-3xl sm:text-5xl md:text-7xl font-display uppercase leading-[0.9] tracking-tighter">
								PERCHÉ LE PMI SCELGONO GLAZEEN AI
							</h2>
						</div>
						<div className="lg:col-span-4 bg-white dark:bg-slate-900 border-4 border-black p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
							<p className="text-sm lg:text-base font-bold text-gray-800 dark:text-white uppercase tracking-wider">
								L'automazione non è un lusso, ma un vantaggio competitivo reale.
							</p>
						</div>
					</div>
					{/* Asymmetric Grid */}
					<div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
						{/* Main wide card */}
						<div className="lg:col-span-8 border-4 border-black dark:border-white p-8 bg-primary text-white shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
							<div className="flex items-center justify-between mb-8">
								<div className="bg-black text-white w-14 h-14 flex items-center justify-center border-2 border-white">
									<span className="material-symbols-outlined text-3xl">
										schedule
									</span>
								</div>
								<span className="text-7xl font-black opacity-30">01</span>
							</div>
							<h3 className="text-2xl sm:text-3xl mb-4 font-display uppercase text-white">
								SOLUZIONI PRONTE ALL'USO
							</h3>
							<p className="text-base md:text-lg font-bold text-white/90 mb-8 max-w-2xl">
								Niente setup infiniti né mesi di integrazione. I nostri agenti
								AI si attivano in pochi giorni e iniziano a generare risultati
								dal primo utilizzo. Sviluppiamo solo ciò che serve davvero alla
								tua azienda.
							</p>
							<div className="text-2xl sm:text-3xl font-black text-black bg-white px-4 py-2 inline-block">
								15h+ SALVATE / SETT.
							</div>
						</div>
						{/* Grid stacked on right */}
						<div className="lg:col-span-4 flex flex-col gap-6">
							<div className="border-4 border-black dark:border-white p-8 bg-white dark:bg-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col justify-between">
								<div>
									<div className="flex justify-between items-center mb-6">
										<div className="bg-black text-white w-12 h-12 flex items-center justify-center border-2 border-white">
											<span className="material-symbols-outlined text-2xl">
												account_balance_wallet
											</span>
										</div>
										<span className="text-4xl font-black opacity-20">02</span>
									</div>
									<h3 className="text-xl mb-2 font-display uppercase text-black dark:text-white">
										ZERO PENSIERI
									</h3>
									<p className="text-sm font-bold text-gray-600 dark:text-gray-400">
										Dall'hosting agli aggiornamenti, ci occupiamo di tutto.
									</p>
								</div>
								<div className="mt-6 text-lg font-black text-primary">
									-65% COSTI OPERATIVI
								</div>
							</div>
							<div className="border-4 border-black dark:border-white p-8 bg-white dark:bg-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] flex-1 flex flex-col justify-between">
								<div>
									<div className="flex justify-between items-center mb-6">
										<div className="bg-black text-white w-12 h-12 flex items-center justify-center border-2 border-white">
											<span className="material-symbols-outlined text-2xl">
												bar_chart
											</span>
										</div>
										<span className="text-4xl font-black opacity-20">03</span>
									</div>
									<h3 className="text-xl mb-2 font-display uppercase text-black dark:text-white">
										ROI MISURABILE
									</h3>
									<p className="text-sm font-bold text-gray-600 dark:text-gray-400">
										Traccia il tuo Business Productivity Index in tempo reale.
									</p>
								</div>
								<div className="mt-6 text-lg font-black text-primary">
									2.5X PRODUTTIVITÀ
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<section
				className="py-16 border-y-4 border-black dark:border-white bg-background-light dark:bg-background-dark text-black dark:text-white"
				id="how-it-works"
				aria-label="Il nostro processo"
			>
				<div className="container mx-auto px-6">
					<div className="flex flex-col w-full">
						<h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-10 text-center text-current">
							COME FUNZIONA
						</h2>
						<div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-black">
							<div className="brutalist-card bg-white dark:bg-slate-900 border-4 border-black dark:border-white p-4 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
								<div>
									<div className="text-4xl font-black mb-4 text-primary">
										01
									</div>
									<h3 className="text-xl font-display uppercase mb-3 text-black dark:text-white">
										SELEZIONE & ANALISI
									</h3>
									<p className="text-xs sm:text-sm font-bold uppercase text-gray-600 dark:text-gray-400">
										Consulenza gratuita per identificare dove l'AI può generare
										il massimo risparmio. Lavoriamo solo dove garantiamo un ROI.
									</p>
								</div>
							</div>
							<div className="brutalist-card bg-white dark:bg-slate-900 border-4 border-black dark:border-white p-4 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
								<div>
									<div className="text-4xl font-black mb-4 text-primary">
										02
									</div>
									<h3 className="text-xl font-display uppercase mb-3 text-black dark:text-white">
										DESIGN DI VALORE
									</h3>
									<p className="text-xs sm:text-sm font-bold uppercase text-gray-600 dark:text-gray-400">
										Progettiamo la soluzione su misura. Preventivo trasparente,
										timeline chiara e roadmap condivisa senza sorprese.
									</p>
								</div>
							</div>
							<div className="brutalist-card bg-white dark:bg-slate-900 border-4 border-black dark:border-white p-4 flex flex-col justify-between shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,1)]">
								<div>
									<div className="text-4xl font-black mb-4 text-primary">
										03
									</div>
									<h3 className="text-xl font-display uppercase mb-3 text-black dark:text-white">
										RILASCIO MVP
									</h3>
									<p className="text-xs sm:text-sm font-bold uppercase text-gray-600 dark:text-gray-400">
										L'agente entra in produzione. Il team si libera da compiti
										ripetitivi e calano i costi operativi fin da subito.
									</p>
								</div>
							</div>
						</div>
					</div>
				</div>
			</section>
			<section
				className="py-12 md:py-24 bg-background-light dark:bg-background-dark overflow-hidden border-t-4 border-black dark:border-white"
				id="testimonials"
				aria-label="Testimonianze clienti"
			>

				<div className="container mx-auto px-6">
					<h2 className="text-5xl md:text-7xl tracking-tighter mb-12 md:mb-20 md:text-center font-display uppercase">
						COSA DICONO I NOSTRI CLIENTI
					</h2>
					<div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-black dark:text-white">

						{/* Testimonial 1 */}
						<div className="v2-card v2-card-1 border-4 border-black dark:border-white p-8 flex flex-col justify-between bg-white dark:bg-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] relative">
							<div className="absolute top-4 right-4 w-6 h-6 border-2 border-black dark:border-white rounded-full flex items-center justify-center font-mono text-xs font-bold bg-primary text-white">
								✓
							</div>
							<div>
								<div className="font-mono text-[11px] uppercase tracking-widest text-primary mb-6 font-black">
									# CASE STUDY 01: CUSTOMER CARE
								</div>
								<p className="text-lg md:text-xl font-bold italic text-gray-800 dark:text-white leading-relaxed mb-8">
									"Eravamo scettici sull'AI per il supporto clienti. Pensavamo alle solite chat automatiche inutili. Invece Milena risponde in 5 secondi, sa tutto dei nostri ordini e parla in modo incredibilmente naturale. I clienti le dicono pure grazie."
								</p>
							</div>
							<div className="flex items-center gap-3 border-t-2 border-black dark:border-white pt-6">
								<div className="w-10 h-10 bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-black text-md">
									NT
								</div>
								<div>
									<p className="font-black text-black dark:text-white leading-none text-base">NinjaTesi</p>
									<p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">Fondatore · www.ninjatesi.it</p>
								</div>
								<div className="ml-auto text-[10px] font-mono font-bold bg-black text-white dark:bg-white dark:text-black px-2 py-1 uppercase">
									Risparmio 120h/mese
								</div>
							</div>
						</div>

						{/* Testimonial 2 */}
						<div className="v2-card v2-card-2 border-4 border-black dark:border-white p-8 flex flex-col justify-between bg-white dark:bg-slate-900 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] dark:shadow-[8px_8px_0px_0px_rgba(255,255,255,0.2)] relative">
							<div className="absolute top-4 right-4 w-6 h-6 border-2 border-black dark:border-white rounded-full flex items-center justify-center font-mono text-xs font-bold bg-primary text-white">
								✓
							</div>
							<div>
								<div className="font-mono text-[11px] uppercase tracking-widest text-primary mb-6 font-black">
									# CASE STUDY 02: VISION AUTOMATION
								</div>
								<p className="text-lg md:text-xl font-bold italic text-gray-800 dark:text-white leading-relaxed mb-8">
									"Inserire 50 piatti a mano da un PDF storto inviato da un ristorante era un incubo quotidiano. Con l'agente di visione basta caricare la foto e in tre secondi il database è aggiornato. Praticamente magia."
								</p>
							</div>
							<div className="flex items-center gap-3 border-t-2 border-black dark:border-white pt-6">
								<div className="w-10 h-10 bg-black text-white dark:bg-white dark:text-black flex items-center justify-center font-black text-md">
									AS
								</div>
								<div>
									<p className="font-black text-black dark:text-white leading-none text-base">AGLE Service</p>
									<p className="text-[10px] font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400 mt-1">CEO · www.agleservice.it</p>
								</div>
								<div className="ml-auto text-[10px] font-mono font-bold bg-black text-white dark:bg-white dark:text-black px-2 py-1 uppercase">
									Aggiornato in 3s
								</div>
							</div>
						</div>

					</div>
				</div>

			</section>
		</>
	);
}
