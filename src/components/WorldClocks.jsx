import React, { useState } from "react";
import Clock from "./Clock";

export default function WorldClocks() {
  const [clocks, setClocks] = useState([]);
  const [newClock, setNewClock] = useState({ name: "", timezone: "" });

  const removeClock = (id) => setClocks(clocks.filter((c) => c.id !== id));

  const addClock = () => {
    if (newClock.name.trim() && newClock.timezone.trim()) {
      setClocks([...clocks, { id: Date.now(), ...newClock }]);
      setNewClock({ name: "", timezone: "" });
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
            timezone={c.timezone}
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
          type="text"
          value={newClock.timezone}
          onChange={(e) =>
            setNewClock({ ...newClock, timezone: e.target.value })
          }
          placeholder="Временная зона (например, Europe/Moscow)"
          style={{ marginRight: 10, padding: 5 }}
        />
        <button onClick={addClock} style={{ padding: 5 }}>
          Добавить
        </button>
      </div>
    </div>
  );
}
