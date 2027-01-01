import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

const fieldClass =
  "w-full min-h-11 bg-surface text-paper placeholder:text-muted border border-line px-4 text-sm outline-none transition-shadow duration-quick ease-out focus-visible:shadow-border-hover";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(fieldClass, "rounded-md", className)} {...props} />;
}

export function Textarea({ className, ...props }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(fieldClass, "min-h-32 rounded-lg py-3 resize-y", className)}
      {...props}
    />
  );
}

export function NativeSelect({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(fieldClass, "rounded-md appearance-none pr-10 bg-surface", className)}
      {...props}
    />
  );
}
