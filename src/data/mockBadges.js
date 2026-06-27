export const mockBadges = [
  {
    id: "badge-001",
    iconName: "sparkles",
    minStreak: 3,
    minLevel: 1,
    name: {
      vi: "Khởi động tốt",
      en: "Strong Start",
    },
    description: {
      vi: "Duy trì streak 3 ngày liên tiếp.",
      en: "Keep a streak for 3 days in a row.",
    },
    condition: "streak-3",
  },
  {
    id: "badge-002",
    iconName: "shield",
    minStreak: 7,
    minLevel: 1,
    name: {
      vi: "Một tuần kỷ luật",
      en: "Disciplined Week",
    },
    description: {
      vi: "Hoàn thành việc quan trọng trong 7 ngày.",
      en: "Complete important work across 7 days.",
    },
    condition: "streak-7",
  },
  {
    id: "badge-003",
    iconName: "crown",
    minStreak: 30,
    minLevel: 10,
    name: {
      vi: "Bậc thầy thói quen",
      en: "Habit Master",
    },
    description: {
      vi: "Giữ nhịp làm việc bền bỉ trong 30 ngày.",
      en: "Sustain your rhythm for 30 days.",
    },
    condition: "streak-30",
  },
  {
    id: "badge-004",
    iconName: "award",
    minStreak: 0,
    minLevel: 5,
    name: {
      vi: "Người chăm chỉ",
      en: "Consistent Worker",
    },
    description: {
      vi: "Đạt Level 5 nhờ tích điểm đều đặn.",
      en: "Reach Level 5 through steady points.",
    },
    condition: "level-5",
  },
];
