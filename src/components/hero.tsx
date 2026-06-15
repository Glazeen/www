import { Badge } from "./ui/badge";
import { Button } from "./ui/button";

export default function Hero({ onContact }: { onContact?: () => void }) {
	return (
		<section
			className="relative pt-12 pb-24 lg:pt-32 border-b-4 border-black dark:border-white"
			aria-label="Hero"
		>
			<div className="container mx-auto px-6">
				<div className="relative z-10">

					<Badge className="text-sm sm:text-xl">
						VEDILO IN AZIONE
					</Badge>

					<h1 className="text-3xl md:text-6xl lg:text-9xl tracking-tighter mb-8 leading-none font-display uppercase">
						UN AGENTE AI PER LA <br />
						<span className="text-primary">TUA IMPRESA.</span>
					</h1>
				</div>
				<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
					<div className="col-span-auto lg:col-span-7 lg:xlpr-12">
						<p className="text-lg md:text-2xl lg:text-3xl font-bold leading-tight mb-12 border-l-8 border-primary pl-6 pr-6">
							Che si tratti di rispondere ai clienti 24/7 o sincronizzare listini scansionando foto, i nostri agenti lavorano sodo. Guarda una simulazione reale di come gestiamo il supporto in chat:
						</p>
						<div className="flex">
							<Button
								className="lg:hidden"
								variant="brutalist"
								onClick={onContact}
							>
								CREA IL TUO AGENTE ADESSO
							</Button>
							<Button
								className="hidden lg:block"
								variant="brutalist"
								size={"lg"}
								onClick={onContact}
							>
								CREA IL TUO AGENTE ADESSO
							</Button>
						</div>
					</div>
					<div className="col-span-auto lg:col-span-5 relative mt-12 lg:mt-0">
						{/* Chat box */}
						<div className="border-8 border-black dark:border-white bg-white dark:bg-black p-6 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)]">
							<div className="border-b-4 border-black dark:border-white pb-4 mb-4 flex items-center justify-between">
								<div className="flex items-center gap-2">
									<span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>
									<span className="font-black text-sm uppercase tracking-wider">
										<span>MILENA AI · ATTIVA</span>
									</span>
								</div>
								<span className="text-xs font-bold text-gray-500">LIVE DEMO</span>
							</div>
							<div className="space-y-4">
								<div className="bg-gray-100 dark:bg-slate-900 p-3 border-2 border-black rounded-lg max-w-[85%] text-sm text-black dark:text-white">
									<p className="font-bold text-xs text-gray-500 mb-1">CLIENTE</p>
									<span>Ciao! Vorrei sapere se il mio ordine #4021 è stato spedito.</span>
								</div>

								<div className="bg-primary/10 dark:bg-primary/20 p-3 border-2 border-primary rounded-lg max-w-[85%] ml-auto text-sm text-black dark:text-white">
									<p className="font-bold text-xs text-primary mb-1">
										MILENA AI
									</p>
									<span>Ciao! Certo, l'ordine #4021 è partito stamattina con Bartolini. Ti arriverà domani entro le 14:00. Posso aiutarti con altro? 😊</span>
								</div>

							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
