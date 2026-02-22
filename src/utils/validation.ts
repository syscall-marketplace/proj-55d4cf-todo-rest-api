import { ValidationError } from '../types/todo.js';

export function validateTitle(title: unknown): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (typeof title !== 'string') {
    errors.push({ field: 'title', message: 'Title must be a string' });
  } else if (title.trim().length === 0) {
    errors.push({ field: 'title', message: 'Title cannot be empty' });
  }
  
  return errors;
}

export function validateBoolean(value: unknown, fieldName: string): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (value !== undefined && typeof value !== 'boolean') {
    errors.push({ field: fieldName, message: `${fieldName} must be a boolean` });
  }
  
  return errors;
}