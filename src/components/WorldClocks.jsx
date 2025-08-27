import React, { useState, useEffect } from "react";
import Clock from "./Clock";

export default function WorldClocks() {
  const [clocks, setClocks] = useState([]);
  const [now, setNow] = useState(new Date());
  const [newClock, setNewClock] = useState({ name: "", offset: "" });

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const removeClock = (id) => setClocks(clocks.filter((c) => c.id !== id));

  const addClock = () => {
    if (newClock.name.trim() && newClock.offset !== "") {
      setClocks([
        ...clocks,
        {
          id: Date.now(),
          name: newClock.name,
          offset: Number(newClock.offset),
        },
      ]);
      setNewClock({ name: "", offset: "" });
    }
  };

  return (
    <div style={{ padding: 24 }}>
      <h1>Мировые часы</h1>
      <div style={{ display: "grid", gap: 12 }}>
        {clocks.map((c) => (
          <Clock
            key={c.id}
            id={c.id}
            name={c.name}
            offset={c.offset}
            now={now}
            onRemove={removeClock}
          />
        ))}
      </div>
      <div style={{ marginTop: 20 }}>
        <input
          type="text"
          value={newClock.name}
          onChange={(e) => setNewClock({ ...newClock, name: e.target.value })}
          placeholder="Название"
          style={{ marginRight: 10, padding: 5 }}
        />
        <input
          type="number"
          value={newClock.offset}
          onChange={(e) => setNewClock({ ...newClock, offset: e.target.value })}
          placeholder="Смещение от UTC (например, 3 для Москвы)"
          style={{ marginRight: 10, padding: 5 }}
        />
        <button onClick={addClock} style={{ padding: 5 }}>
          Добавить
        </button>
      </div>
    </div>
  );
}
