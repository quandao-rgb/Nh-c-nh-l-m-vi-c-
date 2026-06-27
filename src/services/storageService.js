import { mockBadges } from "../data/mockBadges";
import { mockComments } from "../data/mockComments";
import { mockGroups } from "../data/mockGroups";
import { mockReports } from "../data/mockReports";
import { mockTasks } from "../data/mockTasks";
import { mockUsers } from "../data/mockUsers";

export const STORAGE_KEYS = {
  user: "workstreak:user",
  tasks: "workstreak:tasks",
  groups: "workstreak:groups",
  badges: "workstreak:badges",
  reports: "workstreak:reports",
  comments: "workstreak:comments",
  language: "workstreak:language",
};

const canUseStorage = () => typeof window !== "undefined" && window.localStorage;

const clone = (value) => JSON.parse(JSON.stringify(value));

const read = (key, fallback) => {
  if (!canUseStorage()) {
    return clone(fallback);
  }

  try {
    const stored = window.localStorage.getItem(key);
    return stored ? JSON.parse(stored) : clone(fallback);
  } catch {
    return clone(fallback);
  }
};

const write = (key, value) => {
  if (!canUseStorage()) {
    return;
  }
  window.localStorage.setItem(key, JSON.stringify(value));
};

export const initializeDemoStorage = () => {
  if (!canUseStorage()) {
    return;
  }

  const defaults = [
    [STORAGE_KEYS.user, mockUsers[0]],
    [STORAGE_KEYS.tasks, mockTasks],
    [STORAGE_KEYS.groups, mockGroups],
    [STORAGE_KEYS.badges, mockBadges],
    [STORAGE_KEYS.reports, mockReports],
    [STORAGE_KEYS.comments, mockComments],
    [STORAGE_KEYS.language, "vi"],
  ];

  defaults.forEach(([key, value]) => {
    if (!window.localStorage.getItem(key)) {
      write(key, value);
    }
  });
};

export const resetDemoStorage = () => {
  if (!canUseStorage()) {
    return;
  }

  const language = getStoredLanguage();
  Object.values(STORAGE_KEYS).forEach((key) => window.localStorage.removeItem(key));
  initializeDemoStorage();
  saveStoredLanguage(language);
};

export const getUser = () => read(STORAGE_KEYS.user, mockUsers[0]);
export const saveUser = (user) => write(STORAGE_KEYS.user, user);

export const getTasks = () => read(STORAGE_KEYS.tasks, mockTasks);
export const saveTasks = (tasks) => write(STORAGE_KEYS.tasks, tasks);

export const getGroups = () => read(STORAGE_KEYS.groups, mockGroups);
export const saveGroups = (groups) => write(STORAGE_KEYS.groups, groups);

export const getBadges = () => read(STORAGE_KEYS.badges, mockBadges);
export const saveBadges = (badges) => write(STORAGE_KEYS.badges, badges);

export const getReports = () => read(STORAGE_KEYS.reports, mockReports);
export const saveReports = (reports) => write(STORAGE_KEYS.reports, reports);

export const getComments = () => read(STORAGE_KEYS.comments, mockComments);
export const saveComments = (comments) => write(STORAGE_KEYS.comments, comments);

export const getStoredLanguage = () => read(STORAGE_KEYS.language, "vi");
export const saveStoredLanguage = (language) => write(STORAGE_KEYS.language, language);
