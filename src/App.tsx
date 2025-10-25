import './App.css';
import { useTasks } from './hooks/useTasks';
import { useDragAndDrop } from './hooks/useDragAndDrop';
import { TaskColumn } from './tasks/TaskColumn';
import { STATUS_CONFIG } from './consts/tasks';
import { Container, Stack } from './components/layout';
import { DndContext, DragOverlay, closestCenter } from '@dnd-kit/core';
import { useState } from 'react';
import TaskCard from './tasks/TaskCard';
import { TaskModal } from './tasks/TaskModal';
import type { Status } from './types/tasks';

function App() {
  const { tasks, updateStatus, updateTask, reorderTask, addTask } = useTasks();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  const { activeTask, sensors, handleDragStart, handleDragEnd } =
    useDragAndDrop({
      tasks,
      updateStatus,
      reorderTask,
    });

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
    >
      <div className="min-h-screen bg-gray-50 px-8 py-8">
        <Container maxWidth="max-w-7xl" px={4} py={4}>
          <Stack direction="col">
            <div
              className="mb-8 flex items-start justify-between"
              data-testid="app-header"
            >
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Task Board</h1>
                <p className="mt-2 text-gray-600">
                  Manage your tasks across different stages - drag and drop to
                  move them!
                </p>
              </div>
              <button
                onClick={() => setIsCreateModalOpen(true)}
                className="rounded bg-violet-600 px-4 py-2 font-medium text-white shadow-sm transition-colors hover:bg-violet-700"
              >
                + Add Task
              </button>
            </div>

            <div className="flex w-full gap-4">
              {Object.values(STATUS_CONFIG).map((statusConfig) => (
                <TaskColumn
                  key={statusConfig.id}
                  status={statusConfig.id as Status}
                  tasks={tasks[statusConfig.id as Status] ?? []}
                  onUpdateTask={updateTask}
                  activeTaskStatus={activeTask?.status ?? null}
                />
              ))}
            </div>
          </Stack>
        </Container>
      </div>

      <DragOverlay>
        {activeTask ? (
          <TaskCard task={activeTask} style={{ opacity: 0.9 }} />
        ) : null}
      </DragOverlay>

      <TaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={addTask}
        mode="create"
      />
    </DndContext>
  );
}

export default App;
