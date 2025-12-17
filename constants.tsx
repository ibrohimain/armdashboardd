import { BookOpen, FileText, Database, GraduationCap } from 'lucide-react';
import { Project } from './types';

export const PROJECTS: Project[] = [
  {
    id: 'lib-system',
    name: 'Elektron Kutubxona',
    description: 'Kitoblar, jurnallar va elektron resurslarni boshqarish tizimi.',
    icon: BookOpen,
    url: 'https://library.jizpi.uz',
    status: 'active',
    color: 'bg-blue-500',
    stats: [
      { label: 'Kitoblar Fondi', value: 12450, key: 'books' },
      { label: 'Bugungi Kitobxonlar', value: 142, key: 'readers' },
    ]
  },
  {
    id: 'doc-flow',
    name: 'Hujjatlar Aylanishi',
    description: 'ARM ichki buyruqlari va hujjatlarini elektron nazorat qilish.',
    icon: FileText,
    url: 'https://docs.jizpi.uz',
    status: 'active',
    color: 'bg-emerald-500',
    stats: [
      { label: 'Kutilayotgan', value: 12, key: 'pending' },
      { label: 'Imzolangan', value: 1205, key: 'signed' },
    ]
  },
  {
    id: 'archive-db',
    name: 'Raqamli Arxiv',
    description: 'Eski qo\'lyozmalar va noyob nashrlar raqamli arxivi.',
    icon: Database,
    url: 'https://archive.jizpi.uz',
    status: 'maintenance',
    color: 'bg-amber-500',
    stats: [
      { label: 'Arxiv hajmi (GB)', value: 850, key: 'size' },
      { label: 'Raqamlashtirilgan', value: 4100, key: 'scanned' },
    ]
  },
  {
    id: 'student-portal',
    name: 'Talabalar Portali',
    description: 'Talabalar uchun mustaqil ta\'lim resurslari bazasi.',
    icon: GraduationCap,
    url: 'https://student.jizpi.uz',
    status: 'active',
    color: 'bg-indigo-500',
    stats: [
      { label: 'Online Talabalar', value: 342, key: 'online' },
      { label: 'Bugungi yuklashlar', value: 125, key: 'downloads' },
    ]
  }
];

export const MOCK_ACTIVITIES = [
  "Fizika fakulteti talabasi 'Optika' darsligini yuklab oldi",
  "Yangi buyruq (№142) tizimga kiritildi va tasdiqlandi",
  "Arxivdan 'Alisher Navoiy asarlari' so'rovi tushdi",
  "Pedagogika yo'nalishi uchun 15 ta yangi maqola qo'shildi",
  "Tizim xavfsizlik zaxira nusxasi (Backup) yaratildi",
  "Admin panelga yangi moderator qo'shildi",
  "Server xotirasi 85% ga yetdi, optimizatsiya qilindi",
  "Kutubxonaga yangi kitobxon a'zo bo'ldi (ID: 2024105)",
  "Talabalar portalida test sinovlari yakunlandi",
  "Hemis tizimi bilan integratsiya tekshirildi"
];