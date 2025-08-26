import React, { useState, useEffect } from "react";

export default function Clock({ id, name, timezone, onRemove }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const timeStr = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
    timeZone: timezone,
  }).format(now);

  return (
    <div
      style={{
        border: "1px solid #ccc",
        borderRadius: 12,
        padding: 16,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 12,
      }}
    >
      <div>
        <div style={{ fontWeight: "bold", fontSize: 18 }}>{name}</div>
        <div style={{ fontFamily: "monospace", fontSize: 24 }}>{timeStr}</div>
      </div>
      <button onClick={() => onRemove(id)}>❌</button>
    </div>
  );
}
