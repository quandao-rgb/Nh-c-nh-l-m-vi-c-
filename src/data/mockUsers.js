export const mockUsers = [
  {
    id: "u-001",
    name: "Minh Anh",
    email: "minh.anh@workstreak.demo",
    avatar: "MA",
    level: 5,
    points: 1280,
    currentStreak: 7,
    longestStreak: 18,
    streakSavers: 2,
    language: "vi",
    lastCompletedDate: new Date(Date.now() - 24 * 60 * 60 * 1000)
      .toISOString()
      .slice(0, 10),
    createdAt: new Date(Date.now() - 45 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
