export default function handler(req, res) {
  const quotes = [
    "Branje je potovanje brez meja.",
    "Vsaka stran te približa cilju.",
    "Znanje je moč, beri naprej!",
    "Majhni koraki vodijo do velikih dosežkov.",
    "Knjige so zaklad, ki ga nikoli ne izgubiš."
  ];

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  res.status(200).json({ quote: randomQuote });
}
