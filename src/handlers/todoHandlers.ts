import { Request, Response } from 'express';
import { TodoStore } from '../data/store.js';
import { validateTitle, validateBoolean } from '../utils/validation.js';
import { ErrorResponse } from '../types/todo.js';

const store = new TodoStore();

export function createTodo(req: Request, res: Response): void {
  const { title } = req.body;

  const errors = validateTitle(title);
  if (errors.length > 0) {
    const response: ErrorResponse = { error: 'Validation failed', details: errors };
    res.status(400).json(response);
    return;
  }

  const todo = store.create(title.trim());
  res.status(201).json(todo);
}

export function getAllTodos(_req: Request, res: Response): void {
  const todos = store.getAll();
  res.status(200).json(todos);
}

export function getTodoById(req: Request, res: Response): void {
  const { id } = req.params;
  const todo = store.getById(id);

  if (!todo) {
    const response: ErrorResponse = { error: 'Todo not found' };
    res.status(404).json(response);
    return;
  }

  res.status(200).json(todo);
}

export function updateTodo(req: Request, res: Response): void {
  const { id } = req.params;
  const { title, completed } = req.body;

  const errors = [
    ...(title !== undefined ? validateTitle(title) : []),
    ...validateBoolean(completed, 'completed'),
  ];

  if (errors.length > 0) {
    const response: ErrorResponse = { error: 'Validation failed', details: errors };
    res.status(400).json(response);
    return;
  }

  const updates: { title?: string; completed?: boolean } = {};
  if (title !== undefined) updates.title = title.trim();
  if (completed !== undefined) updates.completed = completed;

  const todo = store.update(id, updates);

  if (!todo) {
    const response: ErrorResponse = { error: 'Todo not found' };
    res.status(404).json(response);
    return;
  }

  res.status(200).json(todo);
}

export function deleteTodo(req: Request, res: Response): void {
  const { id } = req.params;
  const deleted = store.delete(id);

  if (!deleted) {
    const response: ErrorResponse = { error: 'Todo not found' };
    res.status(404).json(response);
    return;
  }

  res.status(200).json({ message: 'Todo deleted successfully' });
}
