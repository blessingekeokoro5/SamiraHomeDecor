(function (root) {
  function standardFee(lines) {
    const kitchenLines = lines.filter(line => line.kitchenStandardDelivery);
    const supplierSubtotalCents = kitchenLines.reduce((sum, line) =>
      sum + Math.round(line.supplierCost * 100) * line.qty, 0);
    return kitchenLines.length && supplierSubtotalCents < 13000 ? 11.95 : 0;
  }

  if (typeof module === "object" && module.exports) module.exports = { standardFee };
  else root.KitchenDelivery = { standardFee };
})(globalThis);
