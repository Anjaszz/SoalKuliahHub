# SoalKuliahHub Frontend

Frontend aplikasi SoalKuliahHub - Platform berbagi soal dan materi kuliah dengan desain Neumorphism dark soft.

## Tech Stack

- React + TypeScript
- Vite
- React Router
- Axios
- CSS (Neumorphism Design)

## Setup

1. Install dependencies:
```bash
npm install
```

2. Buat file `.env` berdasarkan `.env.example`:
```bash
cp .env.example .env
```

3. Update file `.env` dengan URL backend:
```
VITE_API_URL=http://localhost:5000/api
```

## Run Development Server

```bash
npm run dev
```

Aplikasi akan berjalan di `http://localhost:5173`

## Build for Production

```bash
npm run build
```

## Features

### Halaman Home
- Display semua soal dan materi dalam bentuk card
- Filter berdasarkan tipe, kesulitan, mata kuliah, kategori
- Search functionality
- Design Neumorphism dark soft

### Halaman Detail
- View detail soal pilihan ganda dengan interactive quiz
- View jawaban essay
- View dokumen/makalah/laporan
- Tag system

### Halaman Admin
- Form untuk menambah soal baru
- Support 3 tipe konten:
  - Pilihan Ganda (Multiple Choice)
  - Essay
  - Dokumen (Makalah, Laporan, Tugas)
- Tag management

## Design System

### Neumorphism Dark Soft Theme

Warna:
- Background Primary: `#2a2d3a`
- Background Secondary: `#1f2229`
- Accent Primary: `#6366f1` (Indigo)
- Accent Secondary: `#8b5cf6` (Purple)

Components:
- `.neu-card` - Card dengan efek Neumorphism
- `.neu-button` - Button dengan efek Neumorphism
- `.neu-button-primary` - Primary button dengan gradient
- `.neu-input` - Input field dengan efek pressed
- `.neu-flat` - Flat variant
- `.neu-raised` - Raised variant
- `.neu-pressed` - Pressed/inset variant

## Folder Structure

```
src/
├── components/     # Reusable components
│   ├── Navbar.tsx
│   └── QuestionCard.tsx
├── pages/         # Page components
│   ├── Home.tsx
│   ├── QuestionDetail.tsx
│   └── Admin.tsx
├── services/      # API services
│   └── api.ts
├── types/         # TypeScript types
│   └── index.ts
└── utils/         # Utility functions
```

## Environment Variables

- `VITE_API_URL` - Backend API URL (default: http://localhost:5000/api)
