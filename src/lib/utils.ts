import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function hasField(obj: unknown, field: string): boolean {
    return typeof obj === 'object' && obj !== null && field in obj;
}

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
