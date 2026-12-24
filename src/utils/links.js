import { business } from "../data/business";
export const phone = (number) => "tel:" + number.replaceAll(" ", "");
export const whatsapp = (
  message = "I would like to enquire about your paperware products.",
) =>
  "https://wa.me/" +
  business.phones[0].replace(/\D/g, "") +
  "?text=" +
  encodeURIComponent("Hello " + business.name + ", " + message);
