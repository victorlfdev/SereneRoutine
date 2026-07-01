"use client";

import React, { useState, useEffect } from "react";

const quotes = [
  "Respire fundo. A maior parte das suas preocupações são apenas histórias que você conta a si mesmo.",
  "O seu ritmo é único. Não há pressa, apenas presença.",
  "Você não precisa resolver tudo hoje. Concentre-se apenas no próximo passo calmo.",
  "O segredo de acordar bem começa na forma como você acolhe sua noite de sono.",
  "Ansiedade é apenas energia querendo se movimentar. Respire e dê espaço a ela.",
  "Pequenos hábitos consistentes criam uma mente inabalável e serena."
];

export default function Header() {
  const [time, setTime] = useState("");
  const [dateStr, setDateStr] = useState("");
  const [greeting, setGreeting] = useState("Olá, seja bem-vindo!");
  const [quote, setQuote] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    
    // Choose a random quote
    const randIndex = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[randIndex]);

    const updateTime = () => {
      const now = new Date();
      
      // Hours, minutes, seconds
      const hrs = String(now.getHours()).padStart(2, '0');
      const mins = String(now.getMinutes()).padStart(2, '0');
      const secs = String(now.getSeconds()).padStart(2, '0');
      setTime(`${hrs}:${mins}:${secs}`);

      // Date string
      const options = { weekday: 'long', day: 'numeric', month: 'long' };
      let formattedDate = now.toLocaleDateString('pt-BR', options);
      formattedDate = formattedDate.charAt(0).toUpperCase() + formattedDate.slice(1);
      setDateStr(formattedDate);

      // Greeting
      const hour = now.getHours();
      if (hour >= 5 && hour < 12) {
        setGreeting("Bom dia, cultive a calma!");
      } else if (hour >= 12 && hour < 18) {
        setGreeting("Boa tarde, respire fundo!");
      } else {
        setGreeting("Boa noite, prepare-se para o repouso.");
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  // Return placeholder during server rendering to prevent hydration mismatches
  if (!mounted) {
    return (
      <header className="main-header">
        <div className="welcome-box">
          <h1 id="greeting-text">Olá, seja bem-vindo!</h1>
          <p id="motivational-quote">Carregando sua dose de tranquilidade...</p>
        </div>
        <div className="header-widgets">
          <div className="time-widget">
            <span id="current-time">00:00:00</span>
            <span id="current-date">Carregando...</span>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="main-header">
      <div className="welcome-box">
        <h1 id="greeting-text">{greeting}</h1>
        <p id="motivational-quote">{quote}</p>
      </div>
      <div className="header-widgets">
        <div className="time-widget">
          <span id="current-time">{time}</span>
          <span id="current-date">{dateStr}</span>
        </div>
      </div>
    </header>
  );
}
