"use client";

import React, { useState } from "react";

const routines = {
  morning: [
    { id: 'm1', title: 'Hidratação Imediata', duration: '5 min', desc: 'Beba 300ml-500ml de água logo ao levantar para reidratar e acordar os órgãos.' },
    { id: 'm2', title: 'Exposição à Luz Solar', duration: '10 min', desc: 'Pegue sol direto nos olhos (sem óculos escuros). Ajuda a sincronizar o relógio biológico.' },
    { id: 'm3', title: 'Alongamento ou Caminhada', duration: '10 min', desc: 'Movimentos leves ativam o fluxo sanguíneo e ajudam no despertar muscular.' },
    { id: 'm4', title: 'Definir 3 Intenções', duration: '5 min', desc: 'Escreva 3 prioridades para o dia. Direciona a atenção cognitiva e reduz a ansiedade de sobrecarga.' }
  ],
  afternoon: [
    { id: 'a1', title: 'Pausa de Movimento', duration: '10 min', desc: 'Levante-se, estique os braços, caminhe um pouco. Reduz a tensão acumulada nas costas e pescoço.' },
    { id: 'a2', title: 'Limite de Cafeína', duration: '5 min', desc: 'Corte cafés ou estimulantes após as 14h. Evita que a cafeína interfira no sono profundo à noite.' },
    { id: 'a3', title: 'Check-in de Estresse', duration: '5 min', desc: 'Avalie como está sua respiração. Faça 1 a 2 minutos de respirações profundas se sentir tensão.' },
    { id: 'a4', title: 'Limpeza de Tela/Mesa', duration: '5 min', desc: 'Feche abas desnecessárias do navegador e organize papéis. Menos estímulo visual traz calma.' }
  ],
  evening: [
    { id: 'e1', title: 'Desconexão de Telas', duration: '30-60 min antes', desc: 'Desligue computador e guarde o celular. A luz azul bloqueia a produção de melatonina.' },
    { id: 'e2', title: 'Ambiente de Penumbra', duration: '10 min', desc: 'Apague luzes brancas do teto; use lâmpadas amareladas/indiretas para sinalizar o repouso.' },
    { id: 'e3', title: 'Banho Morno', duration: '15 min', desc: 'O resfriamento natural do corpo após o banho morno induz ao sono profundo mais rapidamente.' },
    { id: 'e4', title: 'Diário de Gratidão', duration: '5 min', desc: 'Anote 3 coisas positivas do dia ou pensamentos soltos para esvaziar a mente e adormecer em paz.' }
  ]
};

export default function RoutineTab({ routinesState, onToggleTask }) {
  const [activeSubTab, setActiveSubTab] = useState("morning");

  return (
    <div className="content-tab active">
      <div className="section-title-box">
        <h2>Cronograma da Minha Rotina</h2>
        <p>
          Subdivida seu dia em blocos calmos. Completar hábitos consistentes reduz a
          fadiga mental e a ansiedade.
        </p>
      </div>

      {/* Tabs de Período do Dia */}
      <div className="tabs-container">
        <button
          onClick={() => setActiveSubTab("morning")}
          className={`tab-btn ${activeSubTab === "morning" ? "active" : ""}`}
        >
          <span className="tab-icon">☀️</span> Manhã (Foco & Energia)
        </button>
        <button
          onClick={() => setActiveSubTab("afternoon")}
          className={`tab-btn ${activeSubTab === "afternoon" ? "active" : ""}`}
        >
          <span className="tab-icon">🌤️</span> Tarde (Consciência & Ritmo)
        </button>
        <button
          onClick={() => setActiveSubTab("evening")}
          className={`tab-btn ${activeSubTab === "evening" ? "active" : ""}`}
        >
          <span className="tab-icon">🌙</span> Noite (Desaceleração & Sono)
        </button>
      </div>

      {/* Conteúdo das Tabs de Rotina */}
      <div className="routine-tabs-content">
        {/* Tab Manhã */}
        {activeSubTab === "morning" && (
          <div className="routine-tab active">
            <div className="science-tip border-gold">
              <span className="tip-icon">💡</span>
              <p>
                <strong>Dica de Neurociência:</strong> Expor os olhos à luz
                natural nos primeiros 30 minutos de vigília interrompe a
                produção de melatonina e sincroniza seu ritmo circadiano,
                facilitando o despertar.
              </p>
            </div>
            <div className="task-list">
              {routines.morning.map((task) => (
                <div key={task.id} className="task-item">
                  <label className="task-checkbox-wrapper">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={!!routinesState.morning[task.id]}
                      onChange={(e) =>
                        onToggleTask("morning", task.id, e.target.checked)
                      }
                    />
                    <span className="checkmark"></span>
                  </label>
                  <div className="task-content">
                    <div className="task-title-row">
                      <span className="task-title">{task.title}</span>
                      <span className="task-duration">{task.duration}</span>
                    </div>
                    <p className="task-desc">{task.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Tarde */}
        {activeSubTab === "afternoon" && (
          <div className="routine-tab active">
            <div className="science-tip border-teal">
              <span className="tip-icon">💡</span>
              <p>
                <strong>Dica de Produtividade Calma:</strong> Evite cafeína após
                as 14h. A meia-vida da cafeína no organismo varia de 5 a 7
                horas, prejudicando a profundidade do sono de ondas lentas,
                mesmo que você consiga adormecer.
              </p>
            </div>
            <div className="task-list">
              {routines.afternoon.map((task) => (
                <div key={task.id} className="task-item">
                  <label className="task-checkbox-wrapper">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={!!routinesState.afternoon[task.id]}
                      onChange={(e) =>
                        onToggleTask("afternoon", task.id, e.target.checked)
                      }
                    />
                    <span className="checkmark"></span>
                  </label>
                  <div className="task-content">
                    <div className="task-title-row">
                      <span className="task-title">{task.title}</span>
                      <span className="task-duration">{task.duration}</span>
                    </div>
                    <p className="task-desc">{task.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Noite */}
        {activeSubTab === "evening" && (
          <div className="routine-tab active">
            <div className="science-tip border-lavender">
              <span className="tip-icon">💡</span>
              <p>
                <strong>Dica de Desaceleração:</strong> Reduza luzes brancas e
                azuis pelo menos 1 hora antes de deitar. A luz azul bloqueia o
                pico natural de melatonina, avisando ao cérebro que ainda é dia
                e gerando alerta e ansiedade.
              </p>
            </div>
            <div className="task-list">
              {routines.evening.map((task) => (
                <div key={task.id} className="task-item">
                  <label className="task-checkbox-wrapper">
                    <input
                      type="checkbox"
                      className="task-checkbox"
                      checked={!!routinesState.evening[task.id]}
                      onChange={(e) =>
                        onToggleTask("evening", task.id, e.target.checked)
                      }
                    />
                    <span className="checkmark"></span>
                  </label>
                  <div className="task-content">
                    <div className="task-title-row">
                      <span className="task-title">{task.title}</span>
                      <span className="task-duration">{task.duration}</span>
                    </div>
                    <p className="task-desc">{task.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
