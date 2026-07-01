"use client";

import React, { useState } from "react";

export default function SleepTab() {
  const [calcMode, setCalcMode] = useState("wake"); // "wake" or "sleep"
  const [wakeTime, setWakeTime] = useState("07:00");
  const [results, setResults] = useState(null);
  const [selectedCardIdx, setSelectedCardIdx] = useState(null);

  const formatTime = (date) => {
    const hours = String(date.getHours()).padStart(2, "0");
    const minutes = String(date.getMinutes()).padStart(2, "0");
    return `${hours}:${minutes}`;
  };

  const parseTimeStr = (timeStr) => {
    const [hours, minutes] = timeStr.split(":").map(Number);
    const date = new Date();
    date.setHours(hours, minutes, 0, 0);
    return date;
  };

  const handleCalculateBedtimes = () => {
    const targetWake = parseTimeStr(wakeTime);
    const calculatedResults = [];
    const fallAsleepBuffer = 15; // minutes

    // 3 to 6 cycles (4.5h to 9h)
    for (let cycles = 6; cycles >= 3; cycles--) {
      const sleepDurationMinutes = cycles * 90;
      const totalMinutesBack = sleepDurationMinutes + fallAsleepBuffer;
      const bedtime = new Date(targetWake.getTime() - totalMinutesBack * 60 * 1000);

      calculatedResults.push({
        time: formatTime(bedtime),
        cycles,
        hours: (sleepDurationMinutes / 60).toFixed(1),
        recommended: cycles === 5 || cycles === 6,
      });
    }

    setResults({ list: calculatedResults, isBedtime: true });
    setSelectedCardIdx(null);
  };

  const handleCalculateWakeTimes = () => {
    const now = new Date();
    const calculatedResults = [];
    const fallAsleepBuffer = 15; // minutes

    // 3 to 6 cycles
    for (let cycles = 3; cycles <= 6; cycles++) {
      const sleepDurationMinutes = cycles * 90;
      const totalMinutesAhead = sleepDurationMinutes + fallAsleepBuffer;
      const wakeTimeVal = new Date(now.getTime() + totalMinutesAhead * 60 * 1000);

      calculatedResults.push({
        time: formatTime(wakeTimeVal),
        cycles,
        hours: (sleepDurationMinutes / 60).toFixed(1),
        recommended: cycles === 5 || cycles === 6,
      });
    }

    setResults({ list: calculatedResults, isBedtime: false });
    setSelectedCardIdx(null);
  };

  return (
    <div className="content-tab active">
      <div className="section-title-box">
        <h2>Calculadora de Ciclos de Sono</h2>
        <p>
          Acordar no final de um ciclo de sono de 90 minutos evita a inércia do
          sono (aquela sensação de cansaço extremo ao acordar).
        </p>
      </div>

      <div className="grid-2-cols">
        {/* Calculadora */}
        <div className="glass-panel pad-large">
          <h3>Planejar meu Despertar</h3>
          <p className="card-desc margin-bottom">
            O cérebro passa por ciclos completos de sono de aproximadamente 90
            minutos. Idealmente, devemos dormir de 5 a 6 ciclos completos.
          </p>

          <div className="calc-tabs">
            <button
              onClick={() => {
                setCalcMode("wake");
                setResults(null);
              }}
              className={`calc-tab-btn ${calcMode === "wake" ? "active" : ""}`}
            >
              Quero Acordar às...
            </button>
            <button
              onClick={() => {
                setCalcMode("sleep");
                setResults(null);
              }}
              className={`calc-tab-btn ${calcMode === "sleep" ? "active" : ""}`}
            >
              Vou dormir agora
            </button>
          </div>

          {/* Formulário: Quero acordar às */}
          {calcMode === "wake" ? (
            <div className="calc-form-group">
              <label htmlFor="wake-hour">Escolha o horário de despertar:</label>
              <div className="input-time-wrapper">
                <input
                  type="time"
                  id="wake-hour"
                  value={wakeTime}
                  onChange={(e) => setWakeTime(e.target.value)}
                />
              </div>
              <button
                className="btn btn-indigo btn-block"
                onClick={handleCalculateBedtimes}
              >
                Calcular Horário de Dormir
              </button>
            </div>
          ) : (
            /* Formulário: Vou dormir agora */
            <div className="calc-form-group">
              <p className="card-desc text-highlight">
                Calcularemos os melhores horários para você definir seu
                despertador se for deitar exatamente agora.
              </p>
              <button
                className="btn btn-teal btn-block"
                onClick={handleCalculateWakeTimes}
              >
                Calcular Horário de Despertar
              </button>
            </div>
          )}
        </div>

        {/* Resultados */}
        <div className="glass-panel pad-large flex-col justify-between">
          <div>
            <h3>Resultados Sugeridos</h3>
            <p className="card-desc margin-bottom">
              {results
                ? results.isBedtime
                  ? "Para acordar renovado no horário escolhido, procure deitar-se em um destes horários:"
                  : "Se você adormecer agora, defina o alarme para um destes horários para acordar no fim de um ciclo:"
                : "Insira um horário ou selecione \"dormir agora\" para calcular."}
            </p>
            <div className="sleep-results-grid">
              {results ? (
                results.list.map((res, idx) => (
                  <div
                    key={idx}
                    onClick={() => setSelectedCardIdx(idx)}
                    className={`sleep-card ${
                      res.recommended ? "recommended" : ""
                    } ${selectedCardIdx === idx ? "selected" : ""}`}
                  >
                    <div>
                      <span className="sleep-time-badge">{res.time}</span>
                      {res.recommended && (
                        <span className="badge" style={{ marginLeft: "0.75rem" }}>
                          Recomendado
                        </span>
                      )}
                    </div>
                    <div className="sleep-card-details">
                      <span className="sleep-cycles-count">
                        {res.cycles} Ciclos
                      </span>
                      <div className="sleep-duration">{res.hours}h de sono</div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="empty-state-results">
                  <span className="empty-emoji">💤</span>
                  <p>Os horários recomendados aparecerão aqui.</p>
                </div>
              )}
            </div>
          </div>
          {results && (
            <div className="sleep-alert-info" style={{ marginTop: "1rem" }}>
              <span className="alert-icon-s">ℹ️</span>
              <p>
                Calculado adicionando 15 minutos (média que uma pessoa leva para
                adormecer).
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
