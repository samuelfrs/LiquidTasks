"use client";

import { useState } from "react";

interface TaskInputProps {
  onAdd: (title: string) => void;
}

export function TaskInput({ onAdd }: TaskInputProps) {
  const [value, setValue] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (value.trim()) {
      onAdd(value);
      setValue("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full relative group z-10 flex">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="WHAT NEEDS TO BE DONE?"
        className="w-full bg-transparent border-b-2 border-white/20 text-white placeholder-white/30 text-xl md:text-3xl font-black py-4 pl-0 pr-36 md:pr-48 outline-none transition-all duration-300 focus:border-neon-green"
      />
      <button
        type="submit"
        disabled={!value.trim()}
        className="absolute right-0 bottom-4 text-neon-green font-bold text-xl md:text-2xl uppercase opacity-0 translate-x-4 transition-all duration-300 group-focus-within:opacity-100 group-focus-within:translate-x-0 disabled:opacity-0"
      >
        ADD [ENTER]
      </button>
    </form>
  );
}
