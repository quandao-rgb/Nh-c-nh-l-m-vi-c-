const svgPhoto = (label, fill) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="620" viewBox="0 0 900 620"><rect width="900" height="620" fill="${fill}"/><rect x="70" y="70" width="760" height="480" rx="34" fill="white" opacity="0.82"/><circle cx="225" cy="220" r="70" fill="#6C63FF" opacity="0.18"/><path d="M150 445h600l-150-180-105 125-82-86-98 141z" fill="#22C55E" opacity="0.35"/><text x="450" y="520" text-anchor="middle" font-size="42" font-family="Arial" fill="#111827">${label}</text></svg>`,
  )}`;

export const mockReports = [
  {
    id: "report-001",
    taskId: "task-003",
    userId: "u-004",
    imageUrl: svgPhoto("Zone A - 70%", "#EEF2FF"),
    note: {
      vi: "Đã phân loại được phần lớn thùng hàng.",
      en: "Most boxes have been sorted.",
    },
    reportType: "progress",
    createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "report-002",
    taskId: "task-003",
    userId: "u-004",
    imageUrl: svgPhoto("Completed", "#ECFDF5"),
    note: {
      vi: "Kho đã sạch và sắp xếp xong.",
      en: "The storage area is clean and organized.",
    },
    reportType: "completed",
    createdAt: new Date(Date.now() - 70 * 60 * 1000).toISOString(),
  },
];
