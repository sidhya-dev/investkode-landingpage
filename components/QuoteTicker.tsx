import React from "react";

const quotes = [
  {
    text: "In the short run, the market is a voting machine. In the long run, it is a weighing machine.",
    author: "Benjamin Graham",
  },
  {
    text: "The stock market is a device for transferring money from the impatient to the patient.",
    author: "Warren Buffett",
  },
  {
    text: "Know what you own, and know why you own it.",
    author: "Peter Lynch",
  },
  {
    text: "Invert, always invert — turn a situation or problem upside down. Look at it backwards.",
    author: "Charlie Munger",
  },
  {
    text: "Bull markets are born on pessimism, grown on skepticism, mature on optimism, and die on euphoria.",
    author: "John Templeton",
  },
];

export default function QuoteTicker() {
  // Repeating quotes for seamless 100% to -50% translateX loop
  const repeatedQuotes = [...quotes, ...quotes, ...quotes, ...quotes];

  return (
    <div className="ticker-bar">
      <div className="ticker-inner" id="ticker-inner">
        {repeatedQuotes.map((q, idx) => (
          <span className="qt" key={idx}>
            <span className="qt-text">&ldquo;{q.text}&rdquo;</span>
            <span className="dot">&#9679;</span>
            <span className="qt-author">&mdash; {q.author}</span>
          </span>
        ))}
      </div>
    </div>
  );
}
