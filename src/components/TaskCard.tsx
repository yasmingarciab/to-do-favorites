// src/components/TaskCard.tsx
import type { task } from "../types";

interface TaskCardProps {
  item: task;
}

export default function TaskCard({ item }: TaskCardProps) {
  return (
    <div style={{
      border: "1px solid gray",
      borderRadius: "8px",
      padding: "0.2rem",
      margin: "0.2rem",
      width: "200px"
    }}>
      <p>{item.text}</p>
      {item.isDone && <span style={{ color: "green" }}>Feito</span>}
    </div>
  );
}