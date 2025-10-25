import { render, screen } from '@testing-library/react';
import TaskColumn from './TaskColumn';
import { STATUS_TODO, STATUS_IN_PROGRESS } from '../consts/tasks';
import type { Task } from '../types/tasks';

describe('TaskColumn', () => {
  it('renders column title from STATUS_CONFIG', () => {
    const tasks: Task[] = [];
    render(<TaskColumn status={STATUS_TODO} tasks={tasks} />);

    expect(screen.getByTestId('column-title')).toHaveTextContent('To Do');
  });

  it('renders task count correctly', () => {
    const tasks: Task[] = [
      {
        id: 1,
        title: 'Test Task 1',
        description: 'Description 1',
        status: STATUS_TODO,
      },
      {
        id: 2,
        title: 'Test Task 2',
        description: 'Description 2',
        status: STATUS_TODO,
      },
    ];

    render(<TaskColumn status={STATUS_TODO} tasks={tasks} />);

    expect(screen.getByTestId('column-count')).toHaveTextContent('2 tasks');
  });

  it('renders singular task when count is 1', () => {
    const tasks: Task[] = [
      {
        id: 1,
        title: 'Test Task',
        description: 'Description',
        status: STATUS_TODO,
      },
    ];

    render(<TaskColumn status={STATUS_TODO} tasks={tasks} />);

    expect(screen.getByTestId('column-count')).toHaveTextContent('1 task');
  });

  it('renders empty state when no tasks', () => {
    const tasks: Task[] = [];

    render(<TaskColumn status={STATUS_TODO} tasks={tasks} />);

    expect(screen.getByTestId('empty-message')).toHaveTextContent(
      'No tasks yet'
    );
  });

  it('renders task cards for each task', () => {
    const tasks: Task[] = [
      {
        id: 1,
        title: 'Task One',
        description: 'Description One',
        status: STATUS_TODO,
      },
      {
        id: 2,
        title: 'Task Two',
        description: 'Description Two',
        status: STATUS_TODO,
      },
    ];

    render(<TaskColumn status={STATUS_TODO} tasks={tasks} />);

    expect(screen.getByText('Task One')).toBeInTheDocument();
    expect(screen.getByText('Task Two')).toBeInTheDocument();
  });

  it('uses correct config for different statuses', () => {
    const tasks: Task[] = [];

    render(<TaskColumn status={STATUS_IN_PROGRESS} tasks={tasks} />);

    expect(screen.getByTestId('column-title')).toHaveTextContent('In Progress');
  });
});
