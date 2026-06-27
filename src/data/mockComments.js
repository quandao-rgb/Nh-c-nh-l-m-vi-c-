export const mockComments = [
  {
    id: "comment-001",
    taskId: "task-001",
    userId: "u-001",
    userName: "Minh Anh",
    content: {
      vi: "Nhớ thêm phần ảnh minh chứng trước 16:00.",
      en: "Remember to add proof photos before 4 PM.",
    },
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "comment-002",
    taskId: "task-003",
    userId: "u-004",
    userName: "Bảo Nam",
    content: {
      vi: "Đã dọn xong khu A, chờ duyệt ảnh hoàn thành.",
      en: "Zone A is done, waiting for completion photo review.",
    },
    createdAt: new Date(Date.now() - 90 * 60 * 1000).toISOString(),
  },
];
