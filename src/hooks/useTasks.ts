import { useState, useEffect } from "react";

export interface Task {
  id: string;
  title: string;
  completed: boolean;
  createdAt: number;
}

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    const defaultTasks = [
      {
        id: crypto.randomUUID(),
        title: "APPROVE NEO-BRUTALIST DESIGN",
        completed: true,
        createdAt: Date.now() - 10000,
      },
      {
        id: crypto.randomUUID(),
        title: "OVERRIDE MAINFRAME UI",
        completed: false,
        createdAt: Date.now() - 5000,
      },
      {
        id: crypto.randomUUID(),
        title: "INITIATE SUBROUTINES",
        completed: false,
        createdAt: Date.now(),
      }
    ];

    const stored = window.localStorage.getItem("liquid-tasks");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setTasks(parsed);
        } else {
          setTasks(defaultTasks);
        }
      } catch (err: unknown) {
        console.error("Failed to parse tasks from localStorage", err);
        setTasks(defaultTasks);
      }
    } else {
      setTasks(defaultTasks);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
    setTimeout(() => setIsMounted(true), 0);
  }, []);

  useEffect(() => {
    if (isMounted) {
      window.localStorage.setItem("liquid-tasks", JSON.stringify(tasks));
    }
  }, [tasks, isMounted]);

  const addTask = (title: string) => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  };

  const deleteTask = (id: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  return { tasks, addTask, toggleTask, deleteTask, isMounted };
}
