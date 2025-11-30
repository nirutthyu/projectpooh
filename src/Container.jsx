import { useState, useEffect } from "react";

export default function Container() {
  const [time] = useState(new Date().getHours());
  const [quote, setQuote] = useState("");

  const quotes = [
    "You are doing more than enough, just keep going.",
    "Make yourself a priority, Its okay to disappoint people sometimes.",
    "You gotta smile, little girl!",
    "Remember you chose something not everyone would choose to do.",
    "One step at a time is still progress.",
    "Believe in yourself, you’ve made it this far.",
    "Sometime it is enough if it makes sense to you alone.",
    "Slow down, take a breath 🧘‍♀️",
    "Trust your guts, take action.",
    "Small steps every day lead to big results.",
    "Remember to take care of yourself too twin.",
    "When you feel behind,remember someone is out there looking up to you!",
    "We gotta build a home champ,cmon!",
    "Whatever you do make sure you make the little girl in you happy.",
    "We did not come this far to only come this far, get it?",
    "Everyday is a special day, make it count.",
    "You are the best daughter a family could have possibly got.",
    "We got a dream, remember?",
    "If it make you happy, does not have to make sense to others.",
    "Please dont overthink it.",
    "If they never did, here it comes, Thankyou for being what you are.",
    "Your opinions do matter.",
    "We have come so far from where we started.",
    "Lets not forget the kid in you.",
    "Did you drink enough water today?",
    "Send niru some good food know?",
    "Time for a little joke ig, Why did the scarecrow become a successful motivational speaker?Because he was outstanding in his field!",
  ];

  // Pick a random quote when component loads
  useEffect(() => {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  const greeting =
    time < 12 ? "Good morning" : time < 15 ? "Good afternoon" : "Good evening";

  return (
    <div className="container">
      <p className="greeting">{greeting} Harini Baskaran ;)</p>
      <div className="divider"></div>
      <p
        className="letter-text typing"
        onAnimationEnd={(e) => e.target.classList.add("done")}
      >
        {quote}
      </p>
    </div>
  );
}
