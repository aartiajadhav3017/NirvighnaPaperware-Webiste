export const business = {
  name: "Nirvighna Paperware",
  person: "Yuvraj Bhosale",
  phones: ["+91 7499093367", "+91 9762065366"],
  address: "Koyana, Borgaon Phata, Karjat, Raigad, Maharashtra, India",
};
export const addressQuery = encodeURIComponent(business.address);
export const directions =
  "https://www.google.com/maps/dir/?api=1&destination=" + addressQuery;
