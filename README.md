# Blog Assignment — Frontend

Next.js frontend สำหรับระบบบล็อกพร้อม Admin Dashboard

## Tech Stack

| หมวด | เทคโนโลยี |
|------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| UI Components | shadcn/ui + Radix UI |
| Auth | NextAuth v5 |
| Form | React Hook Form + Zod |
| Icons | Lucide React |
| Toast | Sonner |
| Theme | next-themes (dark/light mode) |

## Getting Started

ต้องมี Node.js >= 20 และ [pnpm](https://pnpm.io/installation)

```bash
pnpm install

# ตั้งค่า environment variables
cp .env.example .env

# รัน dev server
pnpm dev
```

เปิด `http://localhost:3000`

## Environment Variables

```env
# URL ของ backend
BACKEND_URL="http://localhost:8000"

# สร้างด้วย: openssl rand -hex 32
AUTH_SECRET="<random secret>"
```

## Scripts

| คำสั่ง | คำอธิบาย |
|--------|----------|
| `pnpm dev` | dev server |
| `pnpm build` | build production |
| `pnpm start` | รัน production build |
| `pnpm lint` | ตรวจสอบ code style |
