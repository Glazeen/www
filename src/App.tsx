import * as React from "react";
import { BrowserRouter, Route, Routes } from "react-router";
import { ContactModal } from "./components/contact-modal";
import Footer from "./components/footer";
import Navbar from "./components/navbar";
import ChiSiamoPage from "./pages/ChiSiamoPage";
import HdaiPage from "./pages/HdaiPage";
import HomePage from "./pages/HomePage";

export default function App() {
	const [isContactOpen, setIsContactOpen] = React.useState(false);

	return (
		<BrowserRouter>
			<div className="scheme-light relative flex min-h-screen overflow-x-hidden flex-col text-black dark:text-white bg-background-light dark:bg-background-dark font-body selection:bg-primary selection:text-white">
				<ContactModal
					open={isContactOpen}
					onClose={() => setIsContactOpen(false)}
				/>
				<Navbar onContact={() => setIsContactOpen(true)} />
				<main className="flex-1">
					<Routes>
						<Route
							path="/"
							element={<HomePage onContact={() => setIsContactOpen(true)} />}
						/>
						<Route
							path="/chi-siamo"
							element={
								<ChiSiamoPage onContact={() => setIsContactOpen(true)} />
							}
						/>
						{/* Destinazione del QR code sul volume degli atti HDAI.
						    Il matching di react-router ignora già maiuscole e slash
						    finale, quindi /HDAI e /hdai/ arrivano qui. */}
						<Route path="/hdai" element={<HdaiPage />} />
					</Routes>
				</main>
				<Footer />
			</div>
		</BrowserRouter>
	);
}
