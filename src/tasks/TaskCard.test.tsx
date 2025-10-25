import { render, screen } from '@testing-library/react';
import TaskCard from './TaskCard';
import { STATUS_TODO } from '../consts/tasks';
import type { Task } from '../types/tasks';

describe('TaskCard', () => {
  it('renders title, description and status', () => {
    const task: Task = {
      id: 42,
      title: 'Test Task',
      description: 'This is a test',
      status: STATUS_TODO,
    };

    render(<TaskCard task={task} />);

    expect(screen.getByTestId('task-title')).toHaveTextContent('Test Task');
    expect(screen.getByTestId('task-desc')).toHaveTextContent('This is a test');
    expect(screen.getByTestId('task-status')).toHaveTextContent('To Do');
  });
});
