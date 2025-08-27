import React from "react";

export default function Clock({ id, name, offset, now, onRemove }) {
  const localTime = new Date(now.getTime() + offset * 60 * 60 * 1000);
  const timeStr = localTime.toLocaleTimeString("ru-RU", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });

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
