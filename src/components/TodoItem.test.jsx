import { test, expect, vi, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import TodoItem from './TodoItem'

afterEach(() => {
  cleanup();
  localStorage.clear();
})

// Test to check if the task item is rendered correctly
test('renders task item text', () => {
  render(
    <TodoItem
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: false
      }}
      onDelete={() => { }}
      onToggleComplete={() => { }}
    />
  )

  expect(screen.getByText('Test task name')).toBeInTheDocument()
  expect(screen.getByText('Testing components')).toBeInTheDocument()
});



// Test to check if the Complete button calls the onToggleComplete function when clicked and the task is not marked as completed
test('call onToggleComplete when the Complete button is clicked', () => {
  const testToggle = vi.fn();
  render(
    <TodoItem
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: false
      }}
      onDelete={() => { }}
      onToggleComplete={testToggle}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: /complete/i }));
  expect(testToggle).toHaveBeenCalledTimes(1);
});



// Test to check if the Delete buttons calls the onDelete function when clicked
test('call onDelete when the Delete button is clicked', () => {
  const testDelete = vi.fn();
  render(
    <TodoItem
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: false
      }}
      onDelete={testDelete}
      onToggleComplete={() => { }}
    />
  );

  fireEvent.click(screen.getByRole('button', { name: /delete/i }));
  expect(testDelete).toHaveBeenCalledTimes(1);
});



// Test to check if the Undo button calls the onToggleComplete function when clicked and the task is marked as completed
test('call onToggleComplete when the Undo button is Clicked', () => {
  const testToggle = vi.fn();

  render(
    <TodoItem
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: true
      }}
      onDelete={() => { }}
      onToggleComplete={testToggle}
    />
  );
  fireEvent.click(screen.getByRole('button', { name: /undo/i }));
  expect(testToggle).toHaveBeenCalledTimes(1);
});


// Test to check if the task name and description have the correct styles when the task is marked as completed
test('task name and description have correct styles when task is completed', () => {
  render(
    <TodoItem
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: true
      }}
      onDelete={() => { }}
      onToggleComplete={() => { }}
    />
  );

  const taskName = screen.getByText('Test task name');
  expect(taskName).toHaveClass('line-through', 'decoration-3', 'text-gray-600');
  
  const taskDescription = screen.getByText('Testing components');
  expect(taskDescription).toHaveClass('line-through', 'decoration-3', 'text-gray-600');
});


// Test to check if the task name and description have the correct styles when the task is not marked as completed
test('task name and description have correct styles when task is not completed', () => {
  render(
    <TodoItem 
      task={{
        id: 1,
        name: 'Test task name',
        description: 'Testing components',
        isCompleted: false
      }}
      onDelete={() => { }}
      onToggleComplete={() => { }}
    />
  );
  const taskName = screen.getByText('Test task name');
  expect(taskName).toHaveClass('text-orange-300');

  const taskDescription = screen.getByText('Testing components');
  expect(taskDescription).toHaveClass('text-orange-300');

});