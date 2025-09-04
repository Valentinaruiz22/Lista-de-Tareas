import { useState } from "react";
import { PencilIcon, TrashIcon } from "@heroicons/react/24/solid";

export default function TodoItem({ tarea, toggleCompleted, eliminarTarea, editarTarea }) {
  // Estado para saber si estoy editando
  const [editando, setEditando] = useState(false);
  // Estado para guardar el nuevo texto mientras escribes
  const [nuevoTexto, setNuevoTexto] = useState(tarea.text);

  const guardarEdicion = () => {
    const text = nuevoTexto.trim();
    if (!text) return;
    editarTarea(tarea.id, text); // Llamamos a la función del padre
    setEditando(false);
  };

  return (
    <div className="flex items-center gap-3 justify-between border-b border-gray-300 p-3 shadow-sm rounded">

      {editando ? (
        <input
          className="flex-1 border rounded p-1"
          value={nuevoTexto}
          onChange={(e) => setNuevoTexto(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") guardarEdicion();
            if (e.key === "Escape") {
              setEditando(false);
              setNuevoTexto(tarea.text);
            }
          }}
          autoFocus
        />
      ) : (
        <span className={tarea.completed ? "line-through" : "text-gray-400"}>
          {tarea.text}
        </span>
      )}

      <input
        className="w-4 h-4"
        type="checkbox"
        checked={tarea.completed}
        onChange={() => toggleCompleted(tarea.id)}
      />

      {/* Botón para editar */}
      <button onClick={() => { setEditando(true); setNuevoTexto(tarea.text); }}>
        <PencilIcon className="w-5 h-5 text-blue-500" />
      </button>

      {/* Botón para eliminar */}
      <button onClick={() => eliminarTarea(tarea.id)}>
        <TrashIcon className="w-5 h-5 text-green-500" />
      </button>
    </div>
  );
}
