const dateKey = (date) => new Date(date).toISOString().slice(0, 10);

const addDays = (date, days) => {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
};

export const applyCompletionStreak = (user, completedAt = new Date().toISOString()) => {
  const today = dateKey(completedAt);
  const yesterday = dateKey(addDays(completedAt, -1));

  if (user.lastCompletedDate === today) {
    return user;
  }

  const nextStreak =
    user.lastCompletedDate === yesterday ? user.currentStreak + 1 : 1;

  return {
    ...user,
    currentStreak: nextStreak,
    longestStreak: Math.max(user.longestStreak, nextStreak),
    lastCompletedDate: today,
  };
};
