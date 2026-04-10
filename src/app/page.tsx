"use client";

import { Header } from "@/components/Header";
import { TaskInput } from "@/components/TaskInput";
import { TaskCard } from "@/components/TaskCard";
import { useTasks } from "@/hooks/useTasks";

export default function Home() {
  const { tasks, addTask, toggleTask, deleteTask, isMounted } = useTasks();

  return (
    <main className="max-w-4xl mx-auto w-full px-6 min-h-screen flex flex-col pt-8 pb-24">
      <Header />
      
      <div className="mb-16">
        <TaskInput onAdd={addTask} />
      </div>

      <div className="flex flex-col gap-4">
        {!isMounted ? (
          <div className="w-full h-24 border border-white/5 animate-pulse bg-charcoal-light" />
        ) : tasks.length === 0 ? (
          <div className="text-white/30 font-bold uppercase tracking-widest text-center py-12 border-2 border-dashed border-white/10">
            [0] TASKS AWAITING EXECUTION
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onToggle={toggleTask}
              onDelete={deleteTask}
            />
          ))
        )}
      </div>
    </main>
  );
}
