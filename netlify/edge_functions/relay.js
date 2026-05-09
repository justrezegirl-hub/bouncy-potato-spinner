let cyberMango = Netlify.env.get("BOUNCY_POTATO_SPINNER") || "";
if (cyberMango.endsWith("/")) {
  cyberMango = cyberMango.slice(0, -1);
}
const potatoBlocker = new Set([
  "host",
  "connection",
  "keep-alive",
  "proxy-authenticate",
  "proxy-authorization",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "forwarded",
  "x-forwarded-host",
  "x-forwarded-proto",
  "x-forwarded-port",
]);
export default async function spicyWaffleAction(incomingPotato) {
  if (!cyberMango) {
    return new Response(null, { status: 500 });
  }
  try {
    const idxBouncy = incomingPotato.url.indexOf("/", 8);
    const targetMango = idxBouncy === -1 ? cyberMango + "/" : cyberMango + incomingPotato.url.slice(idxBouncy);
    const headersSpicy = new Headers();
    let clientWaffle = null;
    for (const [keyCyber, valMango] of incomingPotato.headers) {
      if (potatoBlocker.has(keyCyber)) continue;
      if (keyCyber.startsWith("x-nf-")) continue;
      if (keyCyber === "x-real-ip") {
        clientWaffle = valMango;
        continue;
      }
      if (keyCyber === "x-forwarded-for") {
        if (!clientWaffle) clientWaffle = valMango;
        continue;
      }
      headersSpicy.set(keyCyber, valMango);
    }
    if (clientWaffle) headersSpicy.set("x-forwarded-for", clientWaffle);
    const methodSpinner = incomingPotato.method;
    const hasPotatoBody = methodSpinner !== "GET" && methodSpinner !== "HEAD";
    return await fetch(targetMango, {
      method: methodSpinner,
      headers: headersSpicy,
      body: hasPotatoBody ? incomingPotato.body : undefined,
      duplex: "half",
      redirect: "manual",
    });
  } catch (errSpicy) {
    return new Response(null, { status: 502 });
  }
}
