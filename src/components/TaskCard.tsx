"use client";

import { Task } from "../hooks/useTasks";

interface TaskCardProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export function TaskCard({ task, onToggle, onDelete }: TaskCardProps) {
  return (
    <div
      className={`group relative flex items-center justify-between p-6 transition-all duration-300 brutal-border hover:brutal-border-active bg-charcoal-light ${
        task.completed ? "opacity-50 grayscale hover:grayscale-0" : ""
      }`}
    >
      <div className="flex items-center gap-6 flex-1 overflow-hidden">
        <button
          onClick={() => onToggle(task.id)}
          className={`shrink-0 w-8 h-8 flex items-center justify-center border-2 transition-all duration-200 ${
            task.completed
              ? "bg-neon-green border-neon-green"
              : "border-white/30 hover:border-neon-green"
          }`}
          aria-label={task.completed ? "Mark as pending" : "Mark as completed"}
        >
          {task.completed && (
            <svg
              className="w-5 h-5 text-black"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="square"
                strokeLinejoin="miter"
                strokeWidth={3}
                d="M5 13l4 4L19 7"
              />
            </svg>
          )}
        </button>

        <span
          className={`text-lg md:text-2xl font-bold uppercase truncate transition-all duration-300 ${
            task.completed ? "text-white/40 line-through" : "text-white"
          }`}
        >
          {task.title}
        </span>
      </div>

      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 shrink-0 ml-4 p-2 text-white/40 hover:text-red-500 transition-colors uppercase text-sm font-bold tracking-widest"
        aria-label="Delete task"
      >
        [DEL]
      </button>

      {/* Decorative Index / Decorator */}
      <div className="absolute top-0 left-0 w-1 h-full bg-neon-green opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
  );
}
