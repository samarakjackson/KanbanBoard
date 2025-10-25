import './App.css';
import { useTasks } from './hooks/useTasks';
import { useDragAndDrop } from './hooks/useDragAndDrop';
import { useIsMobile } from './hooks/useIsMobile';
import { STATUS_CONFIG } from './consts/tasks';
import { Box, Container, Flex, Stack } from './components/layout';
import { Button } from './components/Button';
import { DndContext, DragOverlay, closestCenter } from '@dnd-kit/core';
import { useState } from 'react';
import TaskCard from './tasks/TaskCard';
import { TaskModal } from './tasks/TaskModal';
import type { Status } from './types/tasks';
import StatusSection from './tasks/StatusSection.tsx';

function App() {
  const { tasks, updateStatus, updateTask, reorderTask, addTask, resetTasks } =
    useTasks();
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const isMobile = useIsMobile();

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
      <Box w="screen" h="screen" overflow="hidden" bg="gray-50">
        <Container
          maxWidth="max-w-7xl"
          py={2}
          w="full"
          h="full"
          overflow="hidden"
          className="flex flex-col"
        >
          <Stack direction="col" w="full" h="full" overflow="hidden">
            <Flex
              direction="col"
              gap={4}
              mb={{ base: 4, sm: 6, md: 8 }}
              align="start"
              justify="between"
              className="flex-shrink-0 sm:flex-row sm:items-start"
              data-testid="app-header"
              px={4}
              py={2}
            >
              <Box>
                <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                  Task Board
                </h1>
                <p className="mt-2 text-sm text-gray-600 sm:text-base">
                  Manage your tasks across different stages
                </p>
              </Box>
              <Flex
                direction="row"
                gap={2}
                className="flex-wrap sm:flex-shrink-0"
              >
                <Button
                  onClick={() => setIsCreateModalOpen(true)}
                  color="violet"
                >
                  + Add Task
                </Button>
                <Button onClick={resetTasks} color="gray">
                  Reset to Sample Tasks
                </Button>
              </Flex>
            </Flex>

            <Flex
              direction="col"
              w="full"
              h="full"
              overflowX="hidden"
              overflowY="auto"
              className="flex-1 md:flex-row md:overflow-x-visible md:overflow-y-visible"
            >
              {Object.values(STATUS_CONFIG).map((statusConfig) => (
                <StatusSection
                  key={statusConfig.id}
                  status={statusConfig.id as Status}
                  tasks={tasks[statusConfig.id as Status] ?? []}
                  onUpdateTask={updateTask}
                  activeTaskStatus={activeTask?.status ?? null}
                  isMobile={isMobile}
                  onStatusChange={updateStatus}
                />
              ))}
            </Flex>
          </Stack>
        </Container>
      </Box>

      <DragOverlay>
        {activeTask ? (
          <TaskCard task={activeTask} style={{ opacity: 0.9 }} />
        ) : null}
      </DragOverlay>

      <TaskModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreate={addTask}
      />
    </DndContext>
  );
}

export default App;
