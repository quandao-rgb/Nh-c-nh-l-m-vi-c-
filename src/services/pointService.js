const thresholds = [
  { level: 1, points: 0 },
  { level: 5, points: 1000 },
  { level: 10, points: 3000 },
  { level: 20, points: 8000 },
];

export const calculateTaskReward = (task) => {
  const base = task.priority === "high" ? 20 : 10;
  const dueBonus =
    task.dueDate && new Date(task.dueDate).getTime() >= Date.now() ? 5 : 0;
  return base + dueBonus;
};

export const getLevelFromPoints = (points) =>
  thresholds.reduce((level, item) => (points >= item.points ? item.level : level), 1);

export const getLevelProgress = (points) => {
  const currentIndex = thresholds.findIndex(
    (item, index) =>
      points >= item.points &&
      (!thresholds[index + 1] || points < thresholds[index + 1].points),
  );
  const current = thresholds[Math.max(currentIndex, 0)];
  const next = thresholds[Math.min(Math.max(currentIndex, 0) + 1, thresholds.length - 1)];
  const span = Math.max(next.points - current.points, 1);
  const value =
    current.level === next.level ? 100 : Math.round(((points - current.points) / span) * 100);

  return {
    current,
    next,
    value: Math.min(Math.max(value, 0), 100),
  };
};

export const addPointsToUser = (user, points) => {
  const nextPoints = Math.max(0, user.points + points);
  return {
    ...user,
    points: nextPoints,
    level: getLevelFromPoints(nextPoints),
  };
};
