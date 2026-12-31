import type { AstroComponentFactory } from "astro/runtime/server/index.js";
import Consultoria from "../components/dibujos/Consultoria.astro";
import FactQr from "../components/dibujos/FactQr.astro";
import Pallana from "../components/dibujos/Pallana.astro";
import Pendify from "../components/dibujos/Pendify.astro";
import Portafolio from "../components/dibujos/Portafolio.astro";
import RegistroServicios from "../components/dibujos/RegistroServicios.astro";
import WhatsappMcp from "../components/dibujos/WhatsappMcp.astro";

/** Un proyecto sin dibujo enseña su primera captura. */
export const dibujos: Record<string, AstroComponentFactory> = {
  pendify: Pendify,
  pallana: Pallana,
  "whatsapp-mcp": WhatsappMcp,
  "consultoria-academica": Consultoria,
  "fact-qr": FactQr,
  "registro-de-servicios": RegistroServicios,
  portafolio: Portafolio,
};

export const tieneDibujo = (id: string) => id in dibujos;
