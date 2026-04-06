(function (global) {
  function formatINR(value) {
    if (typeof value !== "number" || Number.isNaN(value)) return "—";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      maximumFractionDigits: value % 1 === 0 ? 0 : 2,
      minimumFractionDigits: 0,
    }).format(value);
  }

  function formatNumber(value, maxFrac) {
    maxFrac = maxFrac === undefined ? 2 : maxFrac;
    if (typeof value !== "number" || Number.isNaN(value)) return "—";
    return new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: maxFrac,
      minimumFractionDigits: 0,
    }).format(value);
  }

  function parsePositiveNumber(raw) {
    var n = parseFloat(String(raw).replace(/,/g, ""));
    if (Number.isNaN(n) || n < 0) return null;
    return n;
  }

  global.FinanceCalcUtils = {
    formatINR: formatINR,
    formatNumber: formatNumber,
    parsePositiveNumber: parsePositiveNumber,
  };
})(typeof window !== "undefined" ? window : this);
