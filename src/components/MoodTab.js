"use client";

import React, { useState } from "react";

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

export default function MoodTab({ moodLogs, onSaveMood, onClearMoods }) {
  const [anxiety, setAnxiety] = useState(3);
  const [energy, setEnergy] = useState(3);
  const [notes, setNotes] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveMood(anxiety, energy, notes);
    setNotes("");
    setAnxiety(3);
    setEnergy(3);
  };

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

  return (
    <div className="content-tab active">
      <div className="section-title-box">
        <h2>Diário de Bem-Estar e Humor</h2>
        <p>
          Registrar seus estados internos ajuda na autopercepção e permite notar
          como a adesão à rotina influencia positivamente nos níveis de ansiedade.
        </p>
      </div>

      <div className="grid-2-cols">
        {/* Novo Registro de Humor */}
        <div className="glass-panel pad-large">
          <h3>Registrar Estado Mental</h3>
          <p className="card-desc margin-bottom">
            Faça uma checagem rápida com você mesmo. Seja honesto e acolhedor.
          </p>

          <form onSubmit={handleSubmit} className="mood-form">
            <div className="slider-group">
              <div className="slider-header">
                <span>Nível de Ansiedade (1 = Calmo, 5 = Altamente Ansioso)</span>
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
                id="form-slider-anxiety"
              />
            </div>

            <div className="slider-group">
              <div className="slider-header">
                <span>Nível de Energia (1 = Exausto, 5 = Super Disposto)</span>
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
                id="form-slider-energy"
              />
            </div>

            <div className="form-group margin-top">
              <label htmlFor="mood-notes">
                Notas / Sentimentos (O que está causando isso?)
              </label>
              <textarea
                id="mood-notes"
                placeholder="Ex: Sentindo um pouco de cobrança com o trabalho acumulado, mas a respiração ajudou..."
                rows="3"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              ></textarea>
            </div>

            <button type="submit" className="btn btn-indigo btn-block margin-top">
              Salvar Registro
            </button>
          </form>
        </div>

        {/* Histórico de Registros */}
        <div className="glass-panel pad-large flex-col justify-between">
          <div>
            <div className="card-header justify-between">
              <h3>Histórico Recente</h3>
              <button
                className="btn btn-sm btn-outline text-danger"
                onClick={onClearMoods}
              >
                Limpar Tudo
              </button>
            </div>
            <p className="card-desc margin-bottom">
              Seus últimos registros de saúde mental.
            </p>

            <div className="mood-history-list">
              {moodLogs.length === 0 ? (
                <div className="empty-state-results">
                  <span class="empty-emoji">📓</span>
                  <p>Nenhum registro encontrado. Crie o primeiro!</p>
                </div>
              ) : (
                moodLogs.map((entry) => (
                  <div key={entry.id} className="history-card">
                    <div className="history-card-header">
                      <span className="history-date">
                        {entry.dateStr} às {entry.timeStr}
                      </span>
                    </div>
                    <div className="history-metrics">
                      <span className="metric-pill ansiedade">
                        😰 Ansiedade: {entry.anxiety}/5
                      </span>
                      <span className="metric-pill energia">
                        ⚡ Energia: {entry.energy}/5
                      </span>
                    </div>
                    {entry.notes && (
                      <p className="history-note">"{entry.notes}"</p>
                    )}
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
