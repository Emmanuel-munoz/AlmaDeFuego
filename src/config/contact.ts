const configuredNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() || "";
const internationalNumber = /^[1-9]\d{7,14}$/;
export const whatsappNumber = internationalNumber.test(configuredNumber)
  ? configuredNumber
  : "573137885183";
export const instagramProfile = "https://www.instagram.com/almadifuego/";
export const inquiryGreeting =
  "¡Hola, Alma de Fuego! 🔥 Quiero reunir a mi gente alrededor de la parrilla. ¿Me cuentan cómo son sus experiencias y cómo puedo cotizar mi evento?";

export function whatsappUrl(number: string, message: string) {
  return internationalNumber.test(number)
    ? `https://wa.me/${number}?text=${encodeURIComponent(message)}`
    : undefined;
}

export const inquiryUrl = whatsappUrl(whatsappNumber, inquiryGreeting)!;
