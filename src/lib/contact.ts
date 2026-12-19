import { business } from "@/lib/business";

/** wa.me link with a prefilled message. Plain module so server pages can use it too. */
export const whatsappHref = (text = "Hallo First Class Key, ich habe eine Anfrage: ") =>
  `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(text)}`;
