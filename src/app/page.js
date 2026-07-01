"use client";

import React, { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import Header from "@/components/Header";
import DashboardTab from "@/components/DashboardTab";
import RoutineTab from "@/components/RoutineTab";
import SleepTab from "@/components/SleepTab";
import AnxietyTab from "@/components/AnxietyTab";
import MoodTab from "@/components/MoodTab";

const initialRoutinesState = {
  morning: {},
  afternoon: {},
  evening: {}
};

export default function Home() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [routinesState, setRoutinesState] = useState(initialRoutinesState);
  const [moodLogs, setMoodLogs] = useState([]);
  const [mounted, setMounted] = useState(false);

  // Avoid hydration mismatch by waiting for client-side mounting
  useEffect(() => {
    setMounted(true);

    // 1. Check routines reset (daily reset)
    const storedDate = localStorage.getItem("serene_routines_date");
    const todayStr = new Date().toDateString();

    let initialRoutines = initialRoutinesState;
    if (storedDate === todayStr) {
      const saved = localStorage.getItem("serene_routines_state");
      if (saved) {
        try {
          initialRoutines = JSON.parse(saved);
        } catch (e) {
          console.error("Erro ao ler serene_routines_state", e);
        }
      }
    } else {
      localStorage.setItem("serene_routines_date", todayStr);
      localStorage.setItem("serene_routines_state", JSON.stringify(initialRoutinesState));
    }
    setRoutinesState(initialRoutines);

    // 2. Load mood history
    const savedMoods = localStorage.getItem("serene_mood_logs");
    if (savedMoods) {
      try {
        setMoodLogs(JSON.parse(savedMoods));
      } catch (e) {
        console.error("Erro ao ler serene_mood_logs", e);
      }
    }
  }, []);

  // Update routine state & localStorage
  const handleToggleTask = (category, taskId, checked) => {
    setRoutinesState((prev) => {
      const updated = {
        ...prev,
        [category]: {
          ...prev[category],
          [taskId]: checked
        }
      };
      localStorage.setItem("serene_routines_state", JSON.stringify(updated));
      return updated;
    });
  };

  // Save mood entry
  const handleSaveMood = (anxiety, energy, notes) => {
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, "0");
    const mins = String(now.getMinutes()).padStart(2, "0");
    
    const moodEntry = {
      id: "mood_" + Date.now(),
      timestamp: now.toISOString(),
      timeStr: `${hrs}:${mins}`,
      dateStr: now.toLocaleDateString("pt-BR", { day: "numeric", month: "short" }),
      anxiety: Number(anxiety),
      energy: Number(energy),
      notes: notes ? notes.trim() : ""
    };

    setMoodLogs((prev) => {
      const updated = [moodEntry, ...prev];
      localStorage.setItem("serene_mood_logs", JSON.stringify(updated));
      return updated;
    });
  };

  // Helper for dashboard quick logging
  const handleSaveMoodQuick = (anxiety, energy) => {
    handleSaveMood(anxiety, energy, "Registro rápido");
  };

  // Clear mood logs
  const handleClearMoods = () => {
    if (window.confirm("Deseja realmente limpar todo o histórico de humor?")) {
      setMoodLogs([]);
      localStorage.removeItem("serene_mood_logs");
    }
  };

  // Calculate progress stats
  const getRoutineProgress = () => {
    let total = 12; // 4 morning, 4 afternoon, 4 evening tasks
    let completed = 0;

    Object.keys(routinesState.morning).forEach((key) => {
      if (routinesState.morning[key]) completed++;
    });
    Object.keys(routinesState.afternoon).forEach((key) => {
      if (routinesState.afternoon[key]) completed++;
    });
    Object.keys(routinesState.evening).forEach((key) => {
      if (routinesState.evening[key]) completed++;
    });

    return { completed, total };
  };

  // Prevent rendering on server side until client mounted (hydration safety)
  if (!mounted) {
    return (
      <div className="app-container" style={{ opacity: 0 }}>
        <main className="main-content"></main>
      </div>
    );
  }

  const routineProgress = getRoutineProgress();
  const lastMood = moodLogs.length > 0 ? moodLogs[0] : null;

  return (
    <div className="app-container">
      {/* Sidebar de Navegação */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Conteúdo Principal */}
      <main className="main-content">
        {/* Header com Relógio, Boas-Vindas e Citações */}
        <Header />

        {/* Abas de Conteúdo */}
        {activeTab === "dashboard" && (
          <DashboardTab
            routineProgress={routineProgress}
            setActiveTab={setActiveTab}
            lastMood={lastMood}
            onSaveMoodQuick={handleSaveMoodQuick}
          />
        )}

        {activeTab === "routine" && (
          <RoutineTab
            routinesState={routinesState}
            onToggleTask={handleToggleTask}
          />
        )}

        {activeTab === "sleep" && <SleepTab />}

        {activeTab === "anxiety" && <AnxietyTab />}

        {activeTab === "mood" && (
          <MoodTab
            moodLogs={moodLogs}
            onSaveMood={handleSaveMood}
            onClearMoods={handleClearMoods}
          />
        )}
      </main>
    </div>
  );
}
