# WorkStreak

WorkStreak là web app MVP nhắc làm việc, quản lý công việc cá nhân và nhóm, có điểm thưởng, streak, báo cáo tiến độ bằng ảnh và đổi ngôn ngữ Tiếng Việt / English.

## Công nghệ

- Vite
- React
- Tailwind CSS
- React Router DOM
- LocalStorage cho dữ liệu demo
- i18n bằng file `src/i18n/vi.json` và `src/i18n/en.json`

## Chạy dự án

```bash
npm install
npm run dev
```

## Build deploy

```bash
npm run build
npm run preview
```

Thư mục `dist/` sau khi build có thể deploy lên Vercel, Netlify, GitHub Pages hoặc Firebase Hosting.
