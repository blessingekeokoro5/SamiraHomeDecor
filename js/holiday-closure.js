/* Holiday dates are midnight in Adelaide (ACDT). */
const HolidayClosure = (() => {
  const start = Date.parse("2026-12-20T00:00:00+10:30");
  const end = Date.parse("2027-02-08T00:00:00+10:30");
  const dispatchText = "Dispatches from 8 February 2027";
  const exempt = product => /^(gift(s| cards?| hampers?)?|hampers?|packaging|lifestyle gifts)$/i.test(product.cat || "")
    || product.hamper || product.giftCard || /^(hamper|giftcard)-/.test(product.id || "");
  const delayed = (product, now = Date.now()) => now >= start && now < end && !exempt(product);

  function mount(product) {
    const host = document.getElementById("holidayNotice");
    if (!host || host.firstElementChild || Date.now() >= end || (product && exempt(product))) return;
    try { if (sessionStorage.getItem("shd-holiday-dismissed")) return; } catch {}

    host.innerHTML = `
      <aside class="holiday-bar" aria-label="Holiday closure notice">
        <strong>🎄 Holiday Closure Notice</strong>
        <span data-holiday-countdown></span>
        <button type="button" data-holiday-open>Read holiday notice</button>
        <button type="button" data-holiday-dismiss aria-label="Dismiss holiday announcement">×</button>
      </aside>
      <dialog class="holiday-dialog" aria-labelledby="holiday-title">
        <h2 id="holiday-title">🎄 Holiday Closure Notice</h2>
        <p>Samira Home Decor will take a Christmas and New Year break from <strong>20 December 2026</strong> and reopen on <strong>8 February 2027</strong>.</p>
        <p><strong>Already placed an order?</strong> Your order will be dispatched as advised in your email. Existing orders are proceeding as planned, with deliveries completed by <strong>18 December 2026</strong>.</p>
        <p>Checkout stays open throughout the break. <strong>Gifts &amp; Packaging orders dispatch as usual.</strong> All other new orders placed during the break dispatch from <strong>8 February 2027</strong>.</p>
        <p>You can browse our collections, save favourites to your wishlist and plan future purchases. Thank you for your support. We look forward to welcoming you back in February!</p>
        <form method="dialog"><button type="submit">Close notice</button></form>
      </dialog>`;

    const dialog = host.querySelector("dialog");
    const countdown = host.querySelector("[data-holiday-countdown]");
    host.querySelector("[data-holiday-open]").onclick = () => dialog.showModal();
    host.querySelector("[data-holiday-dismiss]").onclick = () => {
      try { sessionStorage.setItem("shd-holiday-dismissed", "1"); } catch {}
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
        countdown.textContent = "Shop online anytime · Gifts & Packaging dispatch as usual · Other orders dispatch from 8 February";
        return;
      }
      const hours = Math.ceil((start - now) / 3600000);
      countdown.textContent = `Starts 20 December · ${Math.floor(hours / 24)}d ${hours % 24}h to go`;
    }
    const timer = setInterval(update, 30000);
    update();
  }

  return { delayed, dispatchText, mount };
})();
