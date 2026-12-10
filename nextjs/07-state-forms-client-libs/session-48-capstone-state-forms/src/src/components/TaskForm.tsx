"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useTasks } from "@/store/tasks";

const schema = z.object({ title: z.string().min(3, "حداقل ۳ کاراکتر") });

export function TaskForm() {
  const addTask = useTasks((s) => s.addTask);
  const { register, handleSubmit, reset, formState: { errors } } = useForm({ resolver: zodResolver(schema) });

  const onSubmit = (data: { title: string }) => {
    addTask(data.title);
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-6">
      <input {...register("title")} placeholder="وظیفه جدید..." className="flex-1 border rounded-lg px-3 py-2" />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg">Add</button>
      {errors.title && <span className="text-red-500 text-sm">{errors.title.message}</span>}
    </form>
  );
}
