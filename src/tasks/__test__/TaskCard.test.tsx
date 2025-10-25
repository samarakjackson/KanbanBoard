import { render, screen } from '@testing-library/react';
import { STATUS_TODO } from '../../consts/tasks.ts';
import type { Task } from '../../types/tasks.ts';
import TaskCard from '../TaskCard.tsx';

describe('TaskCard', () => {
  it('renders title, description and status', () => {
    const task: Task = {
      id: 42,
      title: 'Test Task',
      description: 'This is a test',
      status: STATUS_TODO,
      order: 0,
    };

    render(<TaskCard task={task} />);

    expect(screen.getByTestId('task-title')).toHaveTextContent('Test Task');
    expect(screen.getByTestId('task-desc')).toHaveTextContent('This is a test');
    expect(screen.getByTestId('task-status')).toHaveTextContent('To Do');
  });
});
