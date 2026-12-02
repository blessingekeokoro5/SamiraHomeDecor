/* Holiday dates are midnight in Adelaide (ACDT). */
const HolidayClosure = (() => {
  const start = Date.parse("2026-12-20T00:00:00+10:30");
  const end = Date.parse("2027-02-08T00:00:00+10:30");
  const dispatchText = "Order processed from 8 February 2027";
  const exempt = product => /^(gift(s| cards?| hampers?)?|hampers?|packaging|lifestyle gifts)$/i.test(product.cat || "")
    || product.hamper || product.giftCard || /^(hamper|giftcard)-/.test(product.id || "");
  const delayed = (product, now = Date.now()) => now >= start && now < end && !exempt(product);

  const page = location.pathname.replace(/\/$/, "").replace(/\.html$/i, "").split("/").pop().toLowerCase();
  const excludedCollection = value => /^(?:gifts?|packaging|hampers?|corporate[- ]gifting|lifestyle)(?:$|[- &])/i.test(value || "");
  const params = new URLSearchParams(location.search);
  const giftPage = excludedCollection(page)
    || (page === "shop" && (excludedCollection(params.get("cat")) || excludedCollection(params.get("collection"))));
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

    host.querySelector("dialog").showModal();
  }

  document.addEventListener("DOMContentLoaded", () => mount());

  return { delayed, dispatchText, mount };
})();
