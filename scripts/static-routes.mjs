/**
 * GitHub Pages non conosce le rotte client-side: una richiesta diretta a
 * /hdai (quella del QR code stampato sul volume) troverebbe un 404 secco.
 *
 * Qui, dopo la build, ogni rotta nota viene materializzata come cartella con
 * il suo index.html. Pages la serve con 200 vero, senza redirect e senza il
 * lampo bianco del trucco "404 che rimbalza su index". Il 404.html resta come
 * rete di sicurezza per tutto il resto (incluse le varianti di maiuscole, su
 * cui Pages è sensibile mentre react-router no).
 */
import { copyFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const DIST = "dist";
const ROUTES = ["hdai", "chi-siamo"];

const index = join(DIST, "index.html");

for (const route of ROUTES) {
	const dir = join(DIST, route);
	mkdirSync(dir, { recursive: true });
	copyFileSync(index, join(dir, "index.html"));
	console.log(`static-routes: /${route}/`);
}

copyFileSync(index, join(DIST, "404.html"));
console.log("static-routes: 404.html");
