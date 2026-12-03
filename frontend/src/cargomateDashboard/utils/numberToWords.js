export const numberToWords = (value) => {
  const number = Math.round((Number(value) || 0) * 100) / 100;
  if (number === 0) return "Zero Rupees Only";

  const ones = [
    "", "One", "Two", "Three", "Four", "Five", "Six", "Seven",
    "Eight", "Nine", "Ten", "Eleven", "Twelve", "Thirteen",
    "Fourteen", "Fifteen", "Sixteen", "Seventeen", "Eighteen",
    "Nineteen",
  ];
  const tens = [
    "", "", "Twenty", "Thirty", "Forty", "Fifty",
    "Sixty", "Seventy", "Eighty", "Ninety",
  ];

  const underThousand = (n) => {
    let result = "";
    if (n >= 100) {
      result += `${ones[Math.floor(n / 100)]} Hundred `;
      n %= 100;
    }
    if (n >= 20) {
      result += `${tens[Math.floor(n / 10)]}${n % 10 ? "-" : " "}`;
      n %= 10;
    }
    if (n > 0) result += `${ones[n]} `;
    return result.trim();
  };

  const integerToWords = (n) => {
    if (n === 0) return "Zero";
    const parts = [];
    const groups = [
      ["Crore", 10000000],
      ["Lakh", 100000],
      ["Thousand", 1000],
      ["", 1],
    ];

    for (const [label, divisor] of groups) {
      if (n >= divisor) {
        const amount = Math.floor(n / divisor);
        parts.push(
          `${underThousand(amount)}${label ? ` ${label}` : ""}`.trim()
        );
        n %= divisor;
      }
    }
    return parts.join(" ").trim();
  };

  const rupees = Math.floor(number);
  const paise = Math.round((number - rupees) * 100);
  let words = `${integerToWords(rupees)} Rupees`;
  if (paise > 0) words += ` and ${integerToWords(paise)} Paise`;
  return `${words} Only`;
};
