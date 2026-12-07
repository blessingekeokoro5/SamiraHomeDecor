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
        <p><strong>20 December 2026 – 7 February 2027</strong><br>Reopening: <strong>8 February 2027</strong></p>
        <h3>1. Existing Orders</h3>
        <p>Confirmed orders will be completed before <strong>18 December 2026</strong>.</p>
        <h3>2. Gifts &amp; Packaging — Open</h3>
        <p>Orders processed and dispatched as usual.</p>
        <h3>3. Furniture, Home Décor &amp; Other Collections</h3>
        <p>You’re welcome to browse these collections during our holiday break. You can place orders for these items from <strong>8 February 2027</strong>, when we reopen.</p>
        <p>Thank you for your support. <strong>Happy holidays!</strong></p>`}
        <form method="dialog"><button type="submit">Close notice</button></form>
      </dialog>`;

    host.querySelector("dialog").showModal();
  }

  document.addEventListener("DOMContentLoaded", () => mount());

  return { delayed, dispatchText, mount };
})();
