"use client";

import React, { useState, useEffect } from "react";

const breathStatesMeta = [
  { name: "inhale", instruction: "Inspirar", class: "inhale", stepId: 0 },
  { name: "hold-in", instruction: "Reter", class: "hold-in", stepId: 1 },
  { name: "exhale", instruction: "Expirar", class: "exhale", stepId: 2 },
  { name: "hold-out", instruction: "Reter", class: "hold-out", stepId: 3 }
];

export default function AnxietyTab() {
  // --- BOX BREATHING STATES ---
  const [isBreathingRunning, setIsBreathingRunning] = useState(false);
  const [breathStateIdx, setBreathStateIdx] = useState(0);
  const [breathCountdown, setBreathCountdown] = useState(4);
  const [progressOffset, setProgressOffset] = useState(534);

  useEffect(() => {
    if (!isBreathingRunning) {
      setProgressOffset(534);
      setBreathCountdown(4);
      setBreathStateIdx(0);
      return;
    }

    const stateDuration = 4000; // 4s
    const updateRate = 50; // 50ms smooth update
    let elapsed = 0;

    const interval = setInterval(() => {
      elapsed += updateRate;
      const ratio = elapsed / stateDuration;

      // Countdown display (4, 3, 2, 1)
      const remaining = Math.max(1, 4 - Math.floor(elapsed / 1000));
      setBreathCountdown(remaining);

      // SVG circle offset calculation (circumference: 534)
      const offset = 534 - (ratio * 534);
      setProgressOffset(offset);

      if (elapsed >= stateDuration) {
        clearInterval(interval);
        // Switch to next breathing stage
        setBreathStateIdx((prev) => (prev + 1) % 4);
        setBreathCountdown(4);
      }
    }, updateRate);

    return () => clearInterval(interval);
  }, [isBreathingRunning, breathStateIdx]);

  const handleToggleBreathing = () => {
    setIsBreathingRunning((prev) => !prev);
  };

  const getBreathCircleClass = () => {
    if (!isBreathingRunning) return "breathing-circle";
    const meta = breathStatesMeta[breathStateIdx];
    return `breathing-circle ${meta.class}`;
  };

  // --- GROUNDING EXERCISE STATES ---
  const [groundingStep, setGroundingStep] = useState(1);
  const [inputValue, setInputValue] = useState("");
  const [groundingTags, setGroundingTags] = useState({
    1: [], 2: [], 3: [], 4: [], 5: []
  });

  const handleAddTag = (stepNum) => {
    const text = inputValue.trim();
    if (text) {
      const requiredCount = 6 - stepNum;
      if (groundingTags[stepNum].length < requiredCount) {
        setGroundingTags((prev) => ({
          ...prev,
          [stepNum]: [...prev[stepNum], text]
        }));
        setInputValue("");
      }
    }
  };

  const handleRemoveTag = (stepNum, indexToRemove) => {
    setGroundingTags((prev) => ({
      ...prev,
      [stepNum]: prev[stepNum].filter((_, idx) => idx !== indexToRemove)
    }));
  };

  const handleGroundingReset = () => {
    setGroundingStep(1);
    setInputValue("");
    setGroundingTags({
      1: [], 2: [], 3: [], 4: [], 5: []
    });
  };

  const currentMeta = breathStatesMeta[breathStateIdx];

  return (
    <div className="content-tab active">
      <div className="section-title-box">
        <h2>Espaço de Alívio de Ansiedade</h2>
        <p>
          Exercícios baseados em evidências científicas para regulação imediata
          do estresse e da hiperativação do sistema nervoso.
        </p>
      </div>

      <div className="grid-2-cols">
        {/* Respiração Quadrada (Box Breathing) */}
        <div className="glass-panel pad-large flex-col align-center text-center relative-box">
          <h3>Respiração Quadrada (4-4-4-4)</h3>
          <p className="card-desc margin-bottom-large">
            Técnica usada para restaurar o ritmo cardíaco ideal e diminuir a
            resposta de luta ou fuga corporal.
          </p>

          {/* Animador de Respiração */}
          <div className="breathing-circle-wrapper">
            <svg className="breathing-ring" viewBox="0 0 200 200">
              <circle className="breathing-ring-bg" cx="100" cy="100" r="85"></circle>
              <circle
                className="breathing-ring-progress"
                cx="100"
                cy="100"
                r="85"
                style={{ strokeDashoffset: progressOffset }}
              ></circle>
            </svg>
            <div className={getBreathCircleClass()}>
              <span id="breath-instruction">
                {isBreathingRunning ? currentMeta.instruction : "Iniciar"}
              </span>
              <span id="breath-countdown">
                {isBreathingRunning ? breathCountdown : ""}
              </span>
            </div>
          </div>

          <div className="breathing-controls margin-top-large">
            <button
              onClick={handleToggleBreathing}
              className={`btn ${isBreathingRunning ? "btn-outline" : "btn-teal"}`}
            >
              {isBreathingRunning ? "Pausar Exercício" : "Iniciar Exercício"}
            </button>
          </div>

          <div className="breathing-steps-indicator margin-top">
            <span
              className={`b-step ${
                isBreathingRunning && breathStateIdx === 0 ? "active" : ""
              }`}
              id="b-step-1"
            >
              Inspirar
            </span>
            <span
              className={`b-step ${
                isBreathingRunning && breathStateIdx === 1 ? "active" : ""
              }`}
              id="b-step-2"
            >
              Prender
            </span>
            <span
              className={`b-step ${
                isBreathingRunning && breathStateIdx === 2 ? "active" : ""
              }`}
              id="b-step-3"
            >
              Expirar
            </span>
            <span
              className={`b-step ${
                isBreathingRunning && breathStateIdx === 3 ? "active" : ""
              }`}
              id="b-step-4"
            >
              Prender
            </span>
          </div>
        </div>

        {/* Exercício de Aterramento 5-4-3-2-1 */}
        <div className="glass-panel pad-large flex-col justify-between">
          <div>
            <h3>Aterramento 5-4-3-2-1</h3>
            <p className="card-desc margin-bottom">
              Uma técnica cognitiva e sensorial para acalmar a mente durante
              episódios de ansiedade intensa ou pânico.
            </p>

            <div className="grounding-wizard-container">
              {/* Estágios do Exercício */}
              {groundingStep === 1 && (
                <div className="grounding-step active">
                  <div className="g-step-badge bg-lavender-glow">5</div>
                  <h4>Coisas que você consegue VER ao seu redor</h4>
                  <p class="g-desc">Olhe à sua volta e identifique 5 coisas distintas. Pode ser uma caneta, uma planta, etc.</p>
                  <div className="input-tags-container">
                    <input
                      type="text"
                      placeholder="Ex: Planta verde na mesa"
                      className="g-input"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag(1)}
                    />
                    <button
                      onClick={() => handleAddTag(1)}
                      className="btn btn-sm btn-lavender"
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="tags-list">
                    {groundingTags[1].map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                        <span
                          className="tag-remove"
                          onClick={() => handleRemoveTag(1, idx)}
                        >
                          &times;
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {groundingStep === 2 && (
                <div className="grounding-step active">
                  <div className="g-step-badge bg-sunset-glow">4</div>
                  <h4>Coisas que você consegue TOCAR ou sentir no corpo</h4>
                  <p class="g-desc">Sinta 4 texturas ou pressões corporais diferentes. Ex: pés no chão, tecido da calça.</p>
                  <div className="input-tags-container">
                    <input
                      type="text"
                      placeholder="Ex: O vento no rosto"
                      className="g-input"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag(2)}
                    />
                    <button
                      onClick={() => handleAddTag(2)}
                      className="btn btn-sm btn-sunset"
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="tags-list">
                    {groundingTags[2].map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                        <span
                          className="tag-remove"
                          onClick={() => handleRemoveTag(2, idx)}
                        >
                          &times;
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {groundingStep === 3 && (
                <div className="grounding-step active">
                  <div className="g-step-badge bg-teal-glow">3</div>
                  <h4>Coisas que você consegue OUVIR agora</h4>
                  <p class="g-desc">Preste atenção aos sons ao fundo. Ex: pássaros, trânsito distante, computador.</p>
                  <div className="input-tags-container">
                    <input
                      type="text"
                      placeholder="Ex: Som de carros na rua"
                      className="g-input"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag(3)}
                    />
                    <button
                      onClick={() => handleAddTag(3)}
                      className="btn btn-sm btn-teal"
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="tags-list">
                    {groundingTags[3].map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                        <span
                          className="tag-remove"
                          onClick={() => handleRemoveTag(3, idx)}
                        >
                          &times;
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {groundingStep === 4 && (
                <div className="grounding-step active">
                  <div className="g-step-badge bg-gold-glow">2</div>
                  <h4>Coisas que você consegue SENTIR O CHEIRO</h4>
                  <p class="g-desc">Seja consciente de 2 odores diferentes. Ex: perfume na roupa, ar neutro.</p>
                  <div className="input-tags-container">
                    <input
                      type="text"
                      placeholder="Ex: Cheiro de café fresco"
                      className="g-input"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag(4)}
                    />
                    <button
                      onClick={() => handleAddTag(4)}
                      className="btn btn-sm btn-gold"
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="tags-list">
                    {groundingTags[4].map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                        <span
                          className="tag-remove"
                          onClick={() => handleRemoveTag(4, idx)}
                        >
                          &times;
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {groundingStep === 5 && (
                <div className="grounding-step active">
                  <div className="g-step-badge bg-rose-glow">1</div>
                  <h4>Coisa positiva que você consegue SENTIR O GOSTO</h4>
                  <p class="g-desc">Identifique 1 sabor na boca ou pense em algo com gosto agradável.</p>
                  <div className="input-tags-container">
                    <input
                      type="text"
                      placeholder="Ex: Gosto fresco de menta"
                      className="g-input"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && handleAddTag(5)}
                    />
                    <button
                      onClick={() => handleAddTag(5)}
                      className="btn btn-sm btn-rose"
                    >
                      Adicionar
                    </button>
                  </div>
                  <div className="tags-list">
                    {groundingTags[5].map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                        <span
                          className="tag-remove"
                          onClick={() => handleRemoveTag(5, idx)}
                        >
                          &times;
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {groundingStep === 6 && (
                <div className="grounding-step active">
                  <div className="success-icon-container">🎉</div>
                  <h4>Exercício Concluído!</h4>
                  <p className="g-desc text-center">
                    Muito bem. Você trouxe sua mente de volta ao momento presente. Respire fundo e sinta a estabilidade.
                  </p>
                  <button
                    className="btn btn-teal btn-block"
                    onClick={handleGroundingReset}
                  >
                    Fazer Novamente
                  </button>
                </div>
              )}
            </div>
          </div>

          {groundingStep <= 5 && (
            <div className="wizard-footer margin-top-large">
              <span className="step-progress-text">
                Passo {groundingStep} de 5
              </span>
              <div className="wizard-nav-btns">
                <button
                  onClick={() => setGroundingStep((prev) => Math.max(1, prev - 1))}
                  className={`btn btn-sm btn-outline ${
                    groundingStep === 1 ? "disabled" : ""
                  }`}
                  disabled={groundingStep === 1}
                >
                  Anterior
                </button>
                <button
                  onClick={() => setGroundingStep((prev) => Math.min(6, prev + 1))}
                  className="btn btn-sm btn-indigo"
                >
                  Próximo
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
