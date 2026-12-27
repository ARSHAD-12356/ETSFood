export const ETSFOODS_LOGO = "/assets/logo/logo_clean.png"
export const ETSFOODS_OFFICIAL_LOGO = "/assets/logo/official-logo-transparent-clean.png"

// WhatsApp line that receives website enquiries (country code, digits only)
export const ETSFOODS_WHATSAPP = "918240182949"
export const ETSFOODS_WHATSAPP_DISPLAY = "+91 82401 82949"
export const whatsappLink = (text?: string) =>
  `https://wa.me/${ETSFOODS_WHATSAPP}${text ? `?text=${encodeURIComponent(text)}` : ""}`
