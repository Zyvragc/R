// Configuration principale du restaurant
// Change ici فقط المعلومات ديال المطعم، وباقي الموقع يتبدل بسهولة.
const RESTAURANT_CONFIG = {
  name: "Restaurant",
  phone: "0537770777",
  whatsapp: "212537770777",
  address: "Adresse du restaurant, Maroc",
  googleMaps: "https://share.google/dfTFnv0o03PpocvNz",
  instagram: "https://www.instagram.com/",
  facebook: "https://www.facebook.com/",
  tiktok: "https://www.tiktok.com/",
  currency: "DH"
};

function openWhatsApp(message) {
  const text = encodeURIComponent(message || "Bonjour, je souhaite réserver une table.");
  window.open(`https://wa.me/${RESTAURANT_CONFIG.whatsapp}?text=${text}`, "_blank");
}

function sendReservationWhatsApp(event) {
  event.preventDefault();
  const form = event.target;
  const name = form.querySelector('[name="name"]')?.value || "";
  const phone = form.querySelector('[name="phone"]')?.value || "";
  const date = form.querySelector('[name="date"]')?.value || "";
  const time = form.querySelector('[name="time"]')?.value || "";
  const guests = form.querySelector('[name="guests"]')?.value || "";
  const note = form.querySelector('[name="note"]')?.value || "";
  const msg = `Bonjour, je souhaite réserver une table chez ${RESTAURANT_CONFIG.name}.%0A%0ANom: ${name}%0ATéléphone: ${phone}%0ADate: ${date}%0AHeure: ${time}%0APersonnes: ${guests}%0AMessage: ${note}`;
  window.open(`https://wa.me/${RESTAURANT_CONFIG.whatsapp}?text=${msg}`, "_blank");
}

function orderDish(name) {
  const msg = `Bonjour, je souhaite commander: ${name}`;
  openWhatsApp(msg);
}
