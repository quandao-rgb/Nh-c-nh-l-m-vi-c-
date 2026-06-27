import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import {
  getBadges,
  getComments,
  getGroups,
  getReports,
  getTasks,
  getUser,
  initializeDemoStorage,
  resetDemoStorage,
  saveBadges,
  saveComments,
  saveGroups,
  saveReports,
  saveTasks,
  saveUser,
} from "./storageService";
import { addDemoMemberToGroup, createGroup as buildGroup } from "./groupService";
import { addPointsToUser } from "./pointService";
import { applyCompletionStreak } from "./streakService";
import {
  assignTask,
  completeTask,
  createComment,
  createProgressReport,
  createTask,
  rejectTask,
  updateTaskStatus,
} from "./taskService";

const AppDataContext = createContext(null);

export const useAppData = () => {
  const context = useContext(AppDataContext);
  if (!context) {
    throw new Error("useAppData must be used inside AppDataProvider");
  }
  return context;
};

export function AppDataProvider({ children }) {
  initializeDemoStorage();

  const [user, setUser] = useState(() => getUser());
  const [tasks, setTasks] = useState(() => getTasks());
  const [groups, setGroups] = useState(() => getGroups());
  const [badges, setBadges] = useState(() => getBadges());
  const [reports, setReports] = useState(() => getReports());
  const [comments, setComments] = useState(() => getComments());
  const [toast, setToast] = useState(null);

  useEffect(() => saveUser(user), [user]);
  useEffect(() => saveTasks(tasks), [tasks]);
  useEffect(() => saveGroups(groups), [groups]);
  useEffect(() => saveBadges(badges), [badges]);
  useEffect(() => saveReports(reports), [reports]);
  useEffect(() => saveComments(comments), [comments]);

  const showToast = useCallback((message, type = "success") => {
    const nextToast = { id: Date.now(), message, type };
    setToast(nextToast);
    window.setTimeout(() => {
      setToast((current) => (current?.id === nextToast.id ? null : current));
    }, 3200);
  }, []);

  const updateUser = useCallback((patch) => {
    setUser((current) => ({
      ...current,
      ...patch,
    }));
  }, []);

  const addTask = useCallback(
    (payload) => {
      const task = createTask(payload, user.id);
      setTasks((current) => [task, ...current]);
      return task;
    },
    [user.id],
  );

  const startTask = useCallback((taskId) => {
    setTasks((current) => updateTaskStatus(current, taskId, "in_progress"));
  }, []);

  const finishTask = useCallback((taskId, options = {}) => {
    let result = { reward: 0, pendingReview: false };

    setTasks((current) => {
      result = completeTask(current, taskId, options);
      return result.tasks;
    });

    if (result.reward > 0) {
      setUser((current) => applyCompletionStreak(addPointsToUser(current, result.reward)));
    }

    return result;
  }, []);

  const approveTask = useCallback((taskId) => finishTask(taskId, { forceReview: false }), [finishTask]);

  const requestChanges = useCallback((taskId) => {
    setTasks((current) => rejectTask(current, taskId));
  }, []);

  const reassignTask = useCallback((taskId, userId) => {
    setTasks((current) => assignTask(current, taskId, userId));
  }, []);

  const addReport = useCallback(
    (payload) => {
      const report = createProgressReport({ ...payload, userId: user.id });
      setReports((current) => [report, ...current]);

      if (report.reportType === "progress") {
        setUser((current) => addPointsToUser(current, 3));
        setTasks((current) => updateTaskStatus(current, payload.taskId, "in_progress"));
      }

      return report;
    },
    [user.id],
  );

  const addComment = useCallback(
    (payload) => {
      const comment = createComment({
        ...payload,
        userId: user.id,
        userName: user.name,
      });
      setComments((current) => [comment, ...current]);
      return comment;
    },
    [user.id, user.name],
  );

  const createNewGroup = useCallback(
    (payload) => {
      const group = buildGroup(payload, user);
      setGroups((current) => [group, ...current]);
      return group;
    },
    [user],
  );

  const addDemoMember = useCallback((groupId) => {
    let addedGroup = null;
    setGroups((current) =>
      current.map((group) => {
        if (group.id !== groupId) {
          return group;
        }
        addedGroup = addDemoMemberToGroup(group);
        return addedGroup;
      }),
    );
    return addedGroup;
  }, []);

  const resetWorkspace = useCallback(() => {
    resetDemoStorage();
    setUser(getUser());
    setTasks(getTasks());
    setGroups(getGroups());
    setBadges(getBadges());
    setReports(getReports());
    setComments(getComments());
  }, []);

  const value = useMemo(
    () => ({
      user,
      tasks,
      groups,
      badges,
      reports,
      comments,
      toast,
      updateUser,
      addTask,
      startTask,
      finishTask,
      approveTask,
      requestChanges,
      reassignTask,
      addReport,
      addComment,
      createNewGroup,
      addDemoMember,
      resetWorkspace,
      showToast,
    }),
    [
      user,
      tasks,
      groups,
      badges,
      reports,
      comments,
      toast,
      updateUser,
      addTask,
      startTask,
      finishTask,
      approveTask,
      requestChanges,
      reassignTask,
      addReport,
      addComment,
      createNewGroup,
      addDemoMember,
      resetWorkspace,
      showToast,
    ],
  );

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}
