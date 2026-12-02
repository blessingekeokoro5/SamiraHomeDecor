/* Holiday dates are midnight in Adelaide (ACDT). */
const HolidayClosure = (() => {
  const start = Date.parse("2026-12-20T00:00:00+10:30");
  const end = Date.parse("2027-02-08T00:00:00+10:30");
  const dispatchText = "Order processed from 8 February 2027";
  const exempt = product => /^(gift(s| cards?| hampers?)?|hampers?|packaging|lifestyle gifts)$/i.test(product.cat || "")
    || product.hamper || product.giftCard || /^(hamper|giftcard)-/.test(product.id || "");
  const delayed = (product, now = Date.now()) => now >= start && now < end && !exempt(product);

  const page = location.pathname.replace(/\/$/, "").replace(/\.html$/i, "").split("/").pop().toLowerCase();
  const giftPage = /^(gifts?(?:[-& ].*)?|packaging(?:-.*)?|hamper(?:s|-.*)?|corporate-gifting(?:-.*)?|lifestyle)$/.test(page)
    || (page === "shop" && exempt({ cat: new URLSearchParams(location.search).get("cat") }));
  let shown = false;

  function mount(product) {
    if (shown || Date.now() >= end || giftPage || (product && exempt(product))) return;
    if (page === "product" && !product) return;
    if (["cart", "checkout"].includes(page) && typeof getCart === "function") {
      const cart = getCart();
      if (cart.length && cart.every(exempt)) return;
    }

    const host = document.getElementById("holidayNotice") || document.createElement("div");
    if (!host.isConnected) document.body.prepend(host);
    shown = true;

    host.innerHTML = `
      <aside class="holiday-bar" aria-label="Holiday closure notice">
        <strong>🎄 Holiday Closure Notice</strong>
        <span data-holiday-countdown></span>
        <button type="button" data-holiday-open>Read holiday notice</button>
        <button type="button" data-holiday-dismiss aria-label="Dismiss holiday announcement">×</button>
      </aside>
      <dialog class="holiday-dialog" aria-labelledby="holiday-title">
        ${page === "cleaning-services" ? `<h2 id="holiday-title">🎄 Cleaning Services Holiday Notice</h2>
        <p><strong>Cleaning bookings for 2026 are now closed.</strong> We’re completing confirmed bookings before our Christmas and New Year closure on <strong>20 December 2026</strong>.</p>
        <p>Cleaning Services will reopen on <strong>8 February 2027</strong>.</p>
        <p>Thank you for your support. <strong>Happy holidays!</strong></p>` : `<h2 id="holiday-title">🎄 Holiday Closure Notice</h2>
        <p>Samira Home Decor will be taking a Christmas and New Year break from <strong>20 December 2026</strong>, reopening on <strong>8 February 2027</strong>.</p>
        <h3>Existing Orders</h3>
        <p>If you have already placed an order, it will be processed and dispatched as advised. All confirmed orders will be completed before <strong>18 December 2026</strong>.</p>
        <h3>Gifts &amp; Packaging Remain Open</h3>
        <p>Our <strong>Gifts &amp; Packaging</strong> collection will continue trading throughout the holiday period, with orders being processed and dispatched as usual.</p>
        <h3>All Other Collections</h3>
        <p>Orders placed for furniture, home décor, and other product categories during the closure period will be processed from <strong>8 February 2027</strong>.</p>
        <p>In the meantime, you're welcome to browse our collections, save your favourites to your wishlist, and plan your future purchases. Thank you for your continued support, and we look forward to serving you in 2027. <strong>Happy holidays!</strong></p>`}
        <form method="dialog"><button type="submit">Close notice</button></form>
      </dialog>`;

    const dialog = host.querySelector("dialog");
    const countdown = host.querySelector("[data-holiday-countdown]");
    host.querySelector("[data-holiday-open]").onclick = () => dialog.showModal();
    host.querySelector("[data-holiday-dismiss]").onclick = () => {
      clearInterval(timer);
      host.remove();
    };
    function update() {
      const now = Date.now();
      if (now >= end) {
        clearInterval(timer);
        host.remove();
        return;
      }
      if (now >= start) {
        countdown.textContent = "Shop online anytime · Gifts & Packaging dispatch as usual · Other orders processed from 8 February";
        return;
      }
      const hours = Math.ceil((start - now) / 3600000);
      countdown.textContent = `Starts 20 December · ${Math.floor(hours / 24)}d ${hours % 24}h to go`;
    }
    const timer = setInterval(update, 30000);
    update();
    try {
      if (!sessionStorage.getItem("shd-holiday-popup-v2")) {
        dialog.showModal();
        sessionStorage.setItem("shd-holiday-popup-v2", "1");
      }
    } catch {}
  }

  document.addEventListener("DOMContentLoaded", () => mount());

  return { delayed, dispatchText, mount };
})();
