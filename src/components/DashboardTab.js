"use client";

import React, { useState, useEffect } from "react";

const anxietyLabels = {
  1: 'Muito Calmo 🧘',
  2: 'Calmo 😊',
  3: 'Equilibrado 😐',
  4: 'Tenso 😰',
  5: 'Altamente Ansioso 🚨'
};

const energyLabels = {
  1: 'Exausto 🔋',
  2: 'Cansado 💤',
  3: 'Ok 😐',
  4: 'Disposto 💪',
  5: 'Super Energizado ⚡'
};

export default function DashboardTab({ 
  routineProgress, 
  setActiveTab, 
  lastMood, 
  onSaveMoodQuick 
}) {
  const [anxiety, setAnxiety] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [savedGlow, setSavedGlow] = useState(false);

  const percent = routineProgress.total > 0 
    ? Math.round((routineProgress.completed / routineProgress.total) * 100) 
    : 0;

  let progressStatusDesc = "Você ainda não iniciou suas rotinas hoje. Faça uma pequena tarefa!";
  if (percent > 0 && percent < 40) {
    progressStatusDesc = "Bom começo! A consistência em pequenos passos constrói a estabilidade emocional.";
  } else if (percent >= 40 && percent < 80) {
    progressStatusDesc = "Ótimo ritmo! Você está ativamente cuidando da sua mente e do seu sono.";
  } else if (percent >= 80 && percent < 100) {
    progressStatusDesc = "Quase lá! Falta muito pouco para completar seu dia consciente.";
  } else if (percent === 100) {
    progressStatusDesc = "Incrível! Você completou toda a sua rotina diária. Sinta orgulho deste momento.";
  }

  const handleQuickSave = () => {
    onSaveMoodQuick(anxiety, energy);
    setSavedGlow(true);
    setTimeout(() => setSavedGlow(false), 1000);
  };

  // Get dynamic colors for slider labels
  const getAnxietyClass = (val) => {
    if (val <= 2) return "slider-val label-ansiedade calmo";
    if (val >= 4) return "slider-val label-ansiedade ansioso";
    return "slider-val";
  };

  const getEnergyClass = (val) => {
    if (val <= 2) return "slider-val label-energia cansado";
    if (val >= 4) return "slider-val label-energia ativo";
    return "slider-val";
  };

  // Determine last mood emoji
  const getLastMoodEmoji = () => {
    if (!lastMood) return "🧘";
    if (lastMood.anxiety >= 4) return "😰";
    if (lastMood.energy >= 4 && lastMood.anxiety <= 2) return "⚡";
    if (lastMood.anxiety <= 2) return "😌";
    return "🧘";
  };

  return (
    <div className="dashboard-grid">
      {/* Card de Progresso Geral da Rotina */}
      <div className="dashboard-card glass-panel card-wide">
        <div className="card-header">
          <h3>Progresso da Rotina de Hoje</h3>
          <span className="badge">
            {routineProgress.completed}/{routineProgress.total}
          </span>
        </div>
        <div className="progress-bar-container">
          <div className="progress-bar" style={{ width: `${percent}%` }}></div>
        </div>
        <p className="progress-text">{progressStatusDesc}</p>
      </div>

      {/* Card de Atalho de Respiração Rápida */}
      <div className="dashboard-card glass-panel flex-col align-center text-center">
        <div className="card-icon-container bg-teal-glow">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="card-icon teal-text"
          >
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v8" />
            <path d="M8 12h8" />
          </svg>
        </div>
        <h3>Pausa para Respirar</h3>
        <p className="card-desc">
          Sente ansiedade crescendo? Faça 1 minuto de Respiração Quadrada.
        </p>
        <button
          onClick={() => setActiveTab("anxiety")}
          className="btn btn-teal"
          style={{ width: "100%" }}
        >
          Respirar Agora
        </button>
      </div>

      {/* Card de Calculadora de Sono Rápida */}
      <div className="dashboard-card glass-panel flex-col align-center text-center">
        <div className="card-icon-container bg-indigo-glow">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="card-icon indigo-text"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
          </svg>
        </div>
        <h3>Calculadora de Sono</h3>
        <p className="card-desc">
          Planeje sua noite para acordar sem aquela sensação de cansaço extremo.
        </p>
        <button
          onClick={() => setActiveTab("sleep")}
          className="btn btn-indigo"
          style={{ width: "100%" }}
        >
          Calcular Horários
        </button>
      </div>

      {/* Card do Estado Emocional Atual */}
      <div className="dashboard-card glass-panel card-wide flex-row-desktop">
        <div className="flex-1">
          <h3>Como está seu bem-estar agora?</h3>
          <p className="card-desc margin-bottom">
            Registre rapidamente seus níveis de estresse e humor.
          </p>
          <div className="mood-quick-register">
            <div className="slider-group">
              <div className="slider-header">
                <span>Calma vs. Ansiedade</span>
                <span className={getAnxietyClass(anxiety)}>
                  {anxietyLabels[anxiety]}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={anxiety}
                onChange={(e) => setAnxiety(Number(e.target.value))}
                className="slider-input"
                id="slider-anxiety"
              />
            </div>
            <div className="slider-group">
              <div className="slider-header">
                <span>Energia vs. Cansaço</span>
                <span className={getEnergyClass(energy)}>
                  {energyLabels[energy]}
                </span>
              </div>
              <input
                type="range"
                min="1"
                max="5"
                value={energy}
                onChange={(e) => setEnergy(Number(e.target.value))}
                className="slider-input"
                id="slider-energy"
              />
            </div>
            <button className="btn btn-sunset" onClick={handleQuickSave}>
              Registrar Estado
            </button>
          </div>
        </div>
        <div className="divider-v"></div>
        <div className="flex-1 text-center flex-col justify-center">
          <h4>Último Registro</h4>
          <div 
            className="last-mood-box"
            style={
              savedGlow 
                ? { boxShadow: "0 0 20px rgba(99, 102, 241, 0.4)", transition: "box-shadow 0.3s ease" } 
                : {}
            }
          >
            <span className="last-mood-emoji">{getLastMoodEmoji()}</span>
            <p id="last-mood-text">
              {lastMood 
                ? `Ansiedade: ${anxietyLabels[lastMood.anxiety]} | Energia: ${energyLabels[lastMood.energy]} ${lastMood.notes ? `("${lastMood.notes.substring(0, 20)}...")` : ""}`
                : "Ainda sem registros para hoje."}
            </p>
            <span className="last-mood-time">
              {lastMood 
                ? `${lastMood.dateStr} às ${lastMood.timeStr}`
                : "--:--"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
