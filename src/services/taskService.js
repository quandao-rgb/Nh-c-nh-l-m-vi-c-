import { calculateTaskReward } from "./pointService";

const id = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const createTask = (payload, userId) => {
  const isHighPriority = payload.priority === "high";

  return {
    id: id("task"),
    title: payload.title.trim(),
    description: payload.description.trim(),
    category: payload.category,
    priority: payload.priority,
    status: "todo",
    startDate: payload.startDate,
    dueDate: payload.dueDate,
    reminderTime: payload.reminderTime,
    repeatType: payload.repeatType,
    isGroupTask: payload.isGroupTask,
    groupId: payload.isGroupTask ? payload.groupId : "",
    assignedTo: payload.isGroupTask ? payload.assignedTo : userId,
    createdBy: userId,
    requirePhotoProof: payload.requirePhotoProof,
    requiresApproval: payload.isGroupTask && payload.requiresApproval,
    pointsReward: isHighPriority ? 20 : 10,
    createdAt: new Date().toISOString(),
    completedAt: null,
  };
};

export const updateTaskStatus = (tasks, taskId, status) =>
  tasks.map((task) => {
    if (task.id !== taskId) {
      return task;
    }

    return {
      ...task,
      status,
      startedAt: status === "in_progress" && !task.startedAt ? new Date().toISOString() : task.startedAt,
    };
  });

export const completeTask = (tasks, taskId, options = {}) => {
  let reward = 0;
  let pendingReview = false;

  const nextTasks = tasks.map((task) => {
    if (task.id !== taskId || task.status === "completed") {
      return task;
    }

    if (options.forceReview) {
      pendingReview = true;
      return {
        ...task,
        status: "pending_review",
      };
    }

    reward = calculateTaskReward(task);
    return {
      ...task,
      status: "completed",
      completedAt: new Date().toISOString(),
      pointsReward: reward,
    };
  });

  return {
    tasks: nextTasks,
    reward,
    pendingReview,
  };
};

export const rejectTask = (tasks, taskId) =>
  tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          status: "rejected",
          completedAt: null,
        }
      : task,
  );

export const assignTask = (tasks, taskId, userId) =>
  tasks.map((task) =>
    task.id === taskId
      ? {
          ...task,
          assignedTo: userId,
          isGroupTask: Boolean(task.groupId),
        }
      : task,
  );

export const createProgressReport = (payload) => ({
  id: id("report"),
  taskId: payload.taskId,
  userId: payload.userId,
  imageUrl: payload.imageUrl,
  note: payload.note.trim(),
  reportType: payload.reportType,
  createdAt: new Date().toISOString(),
});

export const createComment = (payload) => ({
  id: id("comment"),
  taskId: payload.taskId,
  userId: payload.userId,
  userName: payload.userName,
  content: payload.content.trim(),
  createdAt: new Date().toISOString(),
});
