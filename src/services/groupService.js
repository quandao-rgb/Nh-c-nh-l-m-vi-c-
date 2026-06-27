const demoMembers = [
  {
    name: "Mai Phương",
    email: "mai.phuong@workstreak.demo",
    avatar: "MP",
  },
  {
    name: "Hoàng Long",
    email: "hoang.long@workstreak.demo",
    avatar: "HL",
  },
  {
    name: "Thảo Vy",
    email: "thao.vy@workstreak.demo",
    avatar: "TV",
  },
];

const id = (prefix) =>
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;

export const createGroup = (payload, owner) => ({
  id: id("group"),
  name: payload.name.trim(),
  avatar: payload.name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase(),
  description: payload.description.trim(),
  ownerId: owner.id,
  members: [
    {
      id: id("gm"),
      userId: owner.id,
      name: owner.name,
      email: owner.email,
      role: "owner",
      avatar: owner.avatar,
      points: owner.points,
      completedTasks: 0,
      streak: owner.currentStreak,
    },
  ],
  createdAt: new Date().toISOString(),
});

export const addDemoMemberToGroup = (group) => {
  const member = demoMembers[group.members.length % demoMembers.length];

  return {
    ...group,
    members: [
      ...group.members,
      {
        id: id("gm"),
        userId: id("u"),
        role: "member",
        points: 120 + group.members.length * 80,
        completedTasks: 2 + group.members.length,
        streak: Math.max(1, group.members.length),
        ...member,
      },
    ],
  };
};

export const getGroupLeaderboard = (group) =>
  [...group.members].sort((a, b) => {
    const scoreA = (a.completedTasks || 0) * 20 + (a.streak || 0) * 5 + (a.points || 0);
    const scoreB = (b.completedTasks || 0) * 20 + (b.streak || 0) * 5 + (b.points || 0);
    return scoreB - scoreA;
  });
