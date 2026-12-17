import React, { useState, useMemo, useEffect, useRef } from 'react';
import {
  Home,
  Wrench,
  ClipboardList,
  User,
  ShieldCheck,
  MapPin,
  Camera,
  Send,
  Star,
  CheckCircle2,
  AlertTriangle,
  Clock,
  CreditCard,
  QrCode,
  Sparkles,
  Hammer,
  Droplets,
  Zap,
  Paintbrush,
  Truck,
  Sofa,
  Plus,
  X,
  ChevronRight,
  ChevronLeft,
  BadgeCheck,
  Navigation,
  PhoneCall,
  UserPlus,
  Search,
  LogOut,
  Trash2,
  Bell,
} from 'lucide-react';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

// ============================================================================
// CONEXÃO COM O BANCO DE DADOS REAL (SUPABASE)
// ============================================================================
const SUPABASE_URL = 'https://kixshmnjyqqblqfxsglj.supabase.co';
const SUPABASE_KEY = 'sb_publishable_xgYhZ-DGmdsYffkqrMyY3g_GdY1wPss';

const supabase =
  SUPABASE_URL && SUPABASE_KEY ? createClient(SUPABASE_URL, SUPABASE_KEY) : null;

// ============================================================================
// CATEGORIAS E ILUSTRAÇÕES PRONTAS DE PROBLEMAS COMUNS
// ============================================================================
const CATEGORIES = [
  { id: 'eletrica', name: 'Elétrica', icon: Zap, color: 'text-amber-600 bg-amber-50 border-amber-200' },
  { id: 'hidraulica', name: 'Hidráulica', icon: Droplets, color: 'text-sky-600 bg-sky-50 border-sky-200' },
  { id: 'montagem', name: 'Montagem', icon: Sofa, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
  { id: 'pintura', name: 'Pintura', icon: Paintbrush, color: 'text-rose-600 bg-rose-50 border-rose-200' },
  { id: 'reparos', name: 'Pequenos Reparos', icon: Hammer, color: 'text-orange-600 bg-orange-50 border-orange-200' },
  { id: 'limpeza', name: 'Limpeza', icon: Sparkles, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
  { id: 'frete', name: 'Frete / Mudança', icon: Truck, color: 'text-purple-600 bg-purple-50 border-purple-200' },
];

const PROBLEM_ILLUSTRATIONS = [
  {
    id: 'torneira-vazando',
    category: 'hidraulica',
    label: 'Torneira ou sifão vazando',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#e0f2fe" />
        <path d="M25 32 H65 Q75 32 75 42 V50 H63 V44 H25 Z" fill="#0284c7" />
        <rect x="38" y="20" width="18" height="6" rx="3" fill="#0369a1" />
        <rect x="44" y="26" width="6" height="6" fill="#0369a1" />
        <path d="M69 55 C69 55 62 66 62 71 A7 7 0 0 0 76 71 C76 66 69 55 69 55 Z" fill="#38bdf8" />
        <circle cx="84" cy="64" r="3" fill="#7dd3fc" />
      </svg>
    ),
  },
  {
    id: 'tomada-curto',
    category: 'eletrica',
    label: 'Tomada, disjuntor ou chuveiro',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#fef3c7" />
        <rect x="38" y="18" width="44" height="54" rx="8" fill="#ffffff" stroke="#d97706" strokeWidth="3" />
        <circle cx="53" cy="37" r="3.5" fill="#1e293b" />
        <circle cx="67" cy="37" r="3.5" fill="#1e293b" />
        <circle cx="60" cy="45" r="3" fill="#1e293b" />
        <path d="M88 22 L78 40 H87 L80 58 L96 36 H86 Z" fill="#f59e0b" />
      </svg>
    ),
  },
  {
    id: 'guarda-roupa',
    category: 'montagem',
    label: 'Montagem de guarda-roupa / rack',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#e0e7ff" />
        <rect x="30" y="16" width="60" height="58" rx="4" fill="#6366f1" />
        <line x1="60" y1="16" x2="60" y2="74" stroke="#e0e7ff" strokeWidth="2.5" />
        <line x1="30" y1="54" x2="90" y2="54" stroke="#e0e7ff" strokeWidth="2.5" />
        <circle cx="54" cy="36" r="2.5" fill="#ffffff" />
        <circle cx="66" cy="36" r="2.5" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'parede-pintura',
    category: 'pintura',
    label: 'Pintura de quarto ou infiltração',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#ffe4e6" />
        <rect x="34" y="20" width="46" height="16" rx="5" fill="#e11d48" />
        <path d="M80 28 H90 V45 H60 V56" fill="none" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="55" y="54" width="10" height="20" rx="4"
