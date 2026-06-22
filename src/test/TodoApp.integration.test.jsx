import { test, expect, afterEach } from 'vitest'
import { render, screen, fireEvent, cleanup } from '@testing-library/react'
import App from '../App'

afterEach(() => {
    cleanup();
    localStorage.clear();
})

// Adding a task and marking it as complete
test('add a task and mark it as complete', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: 'Test task' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: 'Testing the app' } });
    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(screen.getByText('Test task')).toBeInTheDocument();
    expect(screen.getByText('Testing the app')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /complete/i }));
    expect(screen.getByText('Test task')).toHaveClass('line-through', 'decoration-3', 'text-gray-600');
    expect(screen.getByText('Testing the app')).toHaveClass('line-through', 'decoration-3', 'text-gray-600');
});


// Deleting a task
test('add a task and delete it', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: 'Test task' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: 'Testing the app' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText('Test task')).toBeInTheDocument();
    expect(screen.getByText('Testing the app')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /delete/i }));
    expect(screen.queryByText('Test task')).not.toBeInTheDocument();
    expect(screen.queryByText('Testing the app')).not.toBeInTheDocument();
});


// Test for showing error message when task name and description are empty, and not adding a task 
test('show error message when task name and description are empty', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: '' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText(/task name and description are required./i)).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /Complete/i })).not.toBeInTheDocument();
});



// Test for showing error message when inputs are only spaces, and not adding a task
test('show error message when task name and description are only spaces', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: '           ' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: '           ' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText(/task name and description are required./i)).toBeInTheDocument();

    expect(screen.queryByRole('button', { name: /Complete/i })).not.toBeInTheDocument();
});



// Test for showing error message when task name is more than 50 characters, and not adding a task
test('show error message when task name is more than 50 characters', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: 'a'.repeat(51) } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: 'Valid description' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText(/task name should not be more than 50 words./i)).toBeInTheDocument();
});

// Test for showing error message when task description is more than 100 characters, and not adding a task
test('show error message when task description is more than 100 characters', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: 'Valid task name' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: 'a'.repeat(101) } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.getByText(/task description should not be more than 100 words./i)).toBeInTheDocument();
});


// Test for showing error is cleared after adding a valid task
test('show error is cleared after adding a valid task', () => {
    render(<App />);

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: '' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: '' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));

    expect(screen.getByText(/task name and description are required./i)).toBeInTheDocument();

    fireEvent.change(screen.getByLabelText(/task name/i), { target: { value: 'Valid task name' } });
    fireEvent.change(screen.getByLabelText(/task description/i), { target: { value: 'Valid task description' } });

    fireEvent.click(screen.getByRole('button', { name: /add task/i }));
    expect(screen.queryByText(/task name and description are required./i)).not.toBeInTheDocument();
});