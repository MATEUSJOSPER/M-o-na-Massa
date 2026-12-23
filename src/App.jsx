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
  Heart,
  Lock,
  History,
  FileText,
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
        <rect x="55" y="54" width="10" height="20" rx="4" fill="#be123c" />
      </svg>
    ),
  },
  {
    id: 'suporte-tv',
    category: 'reparos',
    label: 'Instalar suporte de TV / cortina',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#ffedd5" />
        <rect x="28" y="20" width="64" height="38" rx="5" fill="#1e293b" stroke="#ea580c" strokeWidth="3" />
        <rect x="52" y="58" width="16" height="8" fill="#64748b" />
        <rect x="42" y="66" width="36" height="5" rx="2.5" fill="#475569" />
      </svg>
    ),
  },
  {
    id: 'faxina-pos-obra',
    category: 'limpeza',
    label: 'Limpeza pesada ou pós-obra',
    svg: (
      <svg viewBox="0 0 120 90" className="w-full h-20">
        <rect width="120" height="90" rx="10" fill="#d1fae5" />
        <path d="M60 18 L64 30 L76 34 L64 38 L60 50 L56 38 L44 34 L56 30 Z" fill="#059669" />
        <path d="M36 48 L38 54 L44 56 L38 58 L36 64 L34 58 L28 56 L34 54 Z" fill="#10b981" />
        <path d="M84 46 L86 52 L92 54 L86 56 L84 62 L82 56 L76 54 L82 52 Z" fill="#10b981" />
      </svg>
    ),
  },
];

// ============================================================================
// FUNÇÕES UTILITÁRIAS DE FORMATAÇÃO E CÁLCULO DA TAXA DE 5% + REPASSE PIX/CARTÃO
// ============================================================================
const PLATFORM_FEE_PERCENT = 5;
const PIX_GATEWAY_FEE_PERCENT = 0.99;
const CARD_GATEWAY_FEE_PERCENT = 4.99;
const MP_CLIENT_ID = '2912002751672351';
// Assistente de IA (via fallback inteligente e pronto para Edge Function 'ai-helper')
async function generateAIHelperText(promptText, fallbackText) {
  try {
    if (supabase) {
      const { data, error } = await supabase.functions.invoke('ai-helper', {
        body: { prompt: promptText },
      });
      if (!error && data?.text) {
        return String(data.text).trim();
      }
    }
    return fallbackText;
  } catch {
    return fallbackText;
  }
}

function formatBRL(cents) {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

function calculateFeeBreakdown(serviceCents, method = 'pix') {
  const platformFeeCents = Math.round((serviceCents * PLATFORM_FEE_PERCENT) / 100);
  const proPayoutCents = serviceCents - platformFeeCents;
  const gatewayFeePercent =
    method === 'card' ? CARD_GATEWAY_FEE_PERCENT : PIX_GATEWAY_FEE_PERCENT;
  const gatewayFeeCents = Math.round((serviceCents * gatewayFeePercent) / 100);
  const totalClientCents = serviceCents + gatewayFeeCents;

  return {
    serviceCents,
    platformFeeCents,
    proPayoutCents,
    gatewayFeePercent,
    gatewayFeeCents,
    totalClientCents,
  };
}

function getCategoryMeta(catId) {
  return CATEGORIES.find((c) => c.id === catId) || CATEGORIES[4];
}

function getStatusBadge(status) {
  switch (status) {
    case 'open':
      return { label: 'Aberto para orçamentos', className: 'bg-emerald-100 text-emerald-800 border-emerald-200' };
    case 'hired':
      return { label: 'Contratado • Pagamento retido', className: 'bg-blue-100 text-blue-800 border-blue-200' };
    case 'awaiting_confirmation':
      return { label: 'Aguardando confirmação do cliente', className: 'bg-amber-100 text-amber-800 border-amber-200' };
    case 'completed':
      return { label: 'Concluído • Pagamento liberado', className: 'bg-slate-200 text-slate-800 border-slate-300' };
    case 'disputed':
      return { label: 'Em análise / Mediação', className: 'bg-red-100 text-red-800 border-red-200' };
    case 'cancelled':
      return { label: 'Removido pelo cliente', className: 'bg-slate-200 text-slate-600 border-slate-300' };
    default:
      return { label: status, className: 'bg-slate-100 text-slate-700 border-slate-200' };
  }
}

// ============================================================================
// COMPONENTE PRINCIPAL DO APLICATIVO MÃO NA MASSA
// ============================================================================
export default function App() {
  const [profilesList, setProfilesList] = useState([]);
  const [currentUserId, setCurrentUserId] = useState(null);
  const [isGuestPreview, setIsGuestPreview] = useState(true);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPrivacyModal, setShowPrivacyModal] = useState(false);
  const [dbConnected, setDbConnected] = useState(false);
  const [isLoadingData, setIsLoadingData] = useState(true);

  const [screen, setScreen] = useState('home');
  const [requests, setRequests] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [payments, setPayments] = useState([]);
  const [messages, setMessages] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [tips, setTips] = useState([]);

  const [selectedRequestId, setSelectedRequestId] = useState(null);
  const [selectedProId, setSelectedProId] = useState(null);
  const [checkoutQuote, setCheckoutQuote] = useState(null);
  const [toast, setToast] = useState(null);

  const [notifications, setNotifications] = useState([
    {
      id: 'notif-welcome',
      title: 'Bem-vindo ao Mão na Massa',
      body: 'Ative as notificações para receber avisos de novos orçamentos e mensagens.',
      read: false,
      createdAt: 'Agora',
    },
  ]);
  const [showNotifModal, setShowNotifModal] = useState(false);
  const [notifPermission, setNotifPermission] = useState(() => {
    if (typeof window !== 'undefined' && 'Notification' in window) {
      return Notification.permission;
    }
    return 'default';
  });

  const [cityFilter, setCityFilter] = useState('Brasília');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const unreadNotifCount = notifications.filter((n) => !n.read).length;

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(null), 4000);
  }

  function addNotification(title, body, requestId = null) {
    const newNotif = {
      id: 'notif-' + Date.now() + Math.random().toString(36).slice(2, 6),
      title,
      body,
      requestId,
      read: false,
      createdAt: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setNotifications((prev) => [newNotif, ...prev].slice(0, 30));

    if (
      typeof window !== 'undefined' &&
      'Notification' in window &&
      Notification.permission === 'granted'
    ) {
      try {
        new Notification(title, {
          body,
          icon: '/icon-192.png',
        });
      } catch {
        // Ignora caso o navegador móvel restrinja Notification() fora do Service Worker
      }
    }
  }

  async function requestNotificationPermission() {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      showToast('Seu navegador já recebe alertas dentro do aplicativo.');
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      setNotifPermission(permission);
      if (permission === 'granted') {
        showToast('Notificações ativadas com sucesso!');
        addNotification(
          'Alertas ativados!',
          'Você será avisado sobre novos orçamentos, mensagens e pagamentos.'
        );
      } else {
        showToast('Permissão de notificação negada no navegador.');
      }
    } catch {
      showToast('Não foi possível solicitar permissão de notificação.');
    }
  }

  // Carrega dados reais do Supabase e escuta atualizações em tempo real
  useEffect(() => {
    if (!supabase) {
      setIsLoadingData(false);
      return;
    }

    try {
      const params = new URLSearchParams(window.location.search);
      const mpStatus = params.get('mp_status');
      const reqFromMp = params.get('req');
      const mpOauth = params.get('mp_oauth');
      if (mpOauth === 'connected') {
        showToast('Conta do Mercado Pago conectada com sucesso! Split automático ativado.');
        setScreen('profile');
        window.history.replaceState({}, document.title, window.location.pathname);
      } else if (mpOauth === 'error') {
        showToast('Não foi possível conectar o Mercado Pago. Tente novamente.');
        window.history.replaceState({}, document.title, window.location.pathname);
      }
      if (mpStatus === 'approved') {
        showToast('Pagamento aprovado no Mercado Pago! O valor já está protegido.');
        if (reqFromMp) {
          setSelectedRequestId(reqFromMp);
          setScreen('request-detail');
        }
        window.history.replaceState({}, document.title, window.location.pathname);
      } else if (mpStatus === 'pending') {
        showToast('Pagamento pendente no Mercado Pago. Assim que compensar será atualizado.');
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    } catch {
      // Ignora leitura de query param em ambientes restritos
    }

    async function loadFromSupabase() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const authUser = sessionData?.session?.user;

        const [profRes, reqRes, quoteRes, payRes, msgRes, revRes] = await Promise.all([
          supabase.from('profiles').select('*'),
          supabase.from('service_requests').select('*').order('created_at', { ascending: false }),
          supabase.from('quotes').select('*').order('created_at', { ascending: false }),
          supabase.from('payments').select('*').order('created_at', { ascending: false }),
          supabase.from('messages').select('*').order('created_at', { ascending: true }),
          supabase.from('reviews').select('*').order('created_at', { ascending: false }),
        ]);

        if (!profRes.error) {
          setDbConnected(true);
          const mappedProfiles = (profRes.data || [])
            .filter((p) => p.is_active !== false && p.full_name && p.full_name.trim())
            .map((p) => ({
              id: p.id,
              fullName: p.full_name,
              cpf: p.cpf,
              phone: p.phone,
              email: p.email,
              cep: p.cep || '',
              city: p.city || 'Brasília',
              neighborhood: p.neighborhood || '',
              streetAddress: p.street_address || '',
              isProEnabled: Boolean(p.is_pro_enabled),
              isVerified: Boolean(p.is_verified),
              verificationStatus: p.verification_status || (p.is_verified ? 'verified' : 'unverified'),
              mpConnected: Boolean(p.mp_connected),
              isActive: p.is_active !== false,
              ratingAvg: Number(p.rating_avg || 5.0),
              completedJobsCount: Number(p.completed_jobs_count || 0),
              categories: p.categories || [],
              bio: p.bio || '',
              catalog: p.catalog || [],
            }));
          setProfilesList(mappedProfiles);

          if (authUser) {
            const alreadyInList = profRes.data?.some((p) => p.id === authUser.id);
            if (!alreadyInList) {
              const googleName =
                authUser.user_metadata?.full_name ||
                authUser.user_metadata?.name ||
                authUser.email?.split('@')[0] ||
                'Usuário';
              const googleEmail = authUser.email || '';

              const autoProfile = {
                id: authUser.id,
                fullName: googleName,
                cpf: 'Pendente',
                phone: '',
                email: googleEmail,
                cep: '',
                city: 'Brasília',
                neighborhood: '',
                streetAddress: '',
                isProEnabled: false,
                isVerified: false,
                verificationStatus: 'unverified',
                idDocPhoto: null,
                ratingAvg: 5.0,
                completedJobsCount: 0,
                categories: [],
                bio: 'Conta conectada via Google.',
                catalog: [],
              };

              await supabase.from('profiles').upsert({
                id: authUser.id,
                full_name: googleName,
                cpf: 'Pendente',
                phone: '',
                email: googleEmail,
                city: 'Brasília',
                neighborhood: '',
                is_pro_enabled: false,
                is_verified: false,
                bio: 'Conta conectada via Google.',
              });

              setProfilesList((prev) => [
                autoProfile,
                ...prev.filter((p) => p.id !== authUser.id),
              ]);
            }

            setCurrentUserId(authUser.id);
            setIsGuestPreview(false);
          }
        }

        if (!reqRes.error && reqRes.data) {
          const mappedReqs = reqRes.data.map((r) => ({
            id: r.id,
            clientId: r.client_id,
            category: r.category,
            title: r.title,
            description: r.description,
            city: r.city,
            neighborhood: r.neighborhood,
            photos: r.photos || [],
            illustrationIds: r.illustration_ids || [],
            status: r.status,
            selectedQuoteId: r.selected_quote_id,
            disputeReason: r.dispute_reason,
            archivedAt: r.updated_at ? new Date(r.updated_at).getTime() : Date.now(),
            createdAt: new Date(r.created_at).toLocaleString('pt-BR', {
              day: '2-digit',
              month: '2-digit',
              hour: '2-digit',
              minute: '2-digit',
            }),
          }));
          setRequests(mappedReqs);
        }

        if (!quoteRes.error && quoteRes.data) {
          setQuotes(
            quoteRes.data.map((q) => ({
              id: q.id,
              requestId: q.request_id,
              proId: q.pro_id,
              priceCents: q.price_cents,
              proposedSchedule: q.proposed_schedule,
              message: q.message || '',
              status: q.status,
            }))
          );
        }

        if (!payRes.error && payRes.data) {
          setPayments(
            payRes.data.map((p) => ({
              id: p.id,
              requestId: p.request_id,
              quoteId: p.quote_id,
              serviceAmountCents: p.service_amount_cents,
              gatewayFeePercent: Number(p.gateway_fee_percent || 0.99),
              gatewayFeeCents: Number(p.gateway_fee_cents || 0),
              amountCents: p.amount_cents,
              platformFeePercent: Number(p.platform_fee_percent || 5),
              platformFeeCents: p.platform_fee_cents,
              proPayoutCents: p.pro_payout_cents,
              method: p.method,
              status: p.status,
              createdAt: new Date(p.created_at).toLocaleString('pt-BR', {
                day: '2-digit',
                month: '2-digit',
                hour: '2-digit',
                minute: '2-digit',
              }),
            }))
          );
        }

        if (!msgRes.error && msgRes.data) {
          setMessages(
            msgRes.data.map((m) => ({
              id: m.id,
              requestId: m.request_id,
              senderId: m.sender_id,
              msgType: m.msg_type,
              content: m.content,
              mediaUrl: m.media_url,
              locationData: m.location_data,
              createdAt: new Date(m.created_at).toLocaleTimeString('pt-BR', {
                hour: '2-digit',
                minute: '2-digit',
              }),
            }))
          );
        }

        if (!revRes.error && revRes.data) {
          setReviews(
            revRes.data.map((rv) => ({
              id: rv.id,
              requestId: rv.request_id,
              reviewerId: rv.reviewer_id,
              proId: rv.pro_id,
              rating: Number(rv.rating || 5),
              comment: rv.comment || '',
              createdAt: rv.created_at
                ? new Date(rv.created_at).toLocaleDateString('pt-BR')
                : 'Recente',
            }))
          );
        }
      } catch (err) {
        console.error('Erro ao conectar ao Supabase:', err);
      } finally {
        setIsLoadingData(false);
      }
    }

    loadFromSupabase();

    const channel = supabase
      .channel('mao-na-massa-realtime')
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const m = payload.new;
          setMessages((prev) => {
            if (prev.some((item) => item.id === m.id)) return prev;
            return [
              ...prev,
              {
                id: m.id,
                requestId: m.request_id,
                senderId: m.sender_id,
                msgType: m.msg_type,
                content: m.content,
                mediaUrl: m.media_url,
                locationData: m.location_data,
                createdAt: new Date(m.created_at).toLocaleTimeString('pt-BR', {
                  hour: '2-digit',
                  minute: '2-digit',
                }),
              },
            ];
          });
          if (m.sender_id !== currentUserId) {
            addNotification(
              'Nova mensagem no chat',
              m.msg_type === 'image'
                ? 'Você recebeu uma foto no chat do serviço.'
                : m.msg_type === 'location'
                ? 'Localização compartilhada no chat.'
                : m.content,
              m.request_id
            );
          }
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'quotes' },
        (payload) => {
          const q = payload.new;
          addNotification(
            'Novo orçamento recebido!',
            `Proposta de ${formatBRL(q.price_cents)} • ${q.proposed_schedule}`,
            q.request_id
          );
        }
      )
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'service_requests' },
        (payload) => {
          const r = payload.new;
          if (r.client_id !== currentUserId) {
            addNotification(
              'Nova oferta na sua região!',
              `${r.title} (${r.neighborhood})`,
              r.id
            );
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [currentUserId]);

  const profilesMap = useMemo(() => {
    const map = {};
    profilesList.forEach((p) => {
      map[p.id] = p;
    });
    return map;
  }, [profilesList]);

  const currentUser = profilesMap[currentUserId] || {
    id: 'guest',
    fullName: 'Visitante',
    cpf: '',
    phone: '',
    email: '',
    city: 'Brasília',
    neighborhood: '',
    streetAddress: '',
    isProEnabled: false,
    isVerified: false,
    categories: [],
    catalog: [],
  };

  const professionals = useMemo(() => {
    return profilesList.filter((p) => {
      if (!p.isProEnabled) return false;
      if (p.isActive === false) return false;
      if (!p.isVerified) return false;
      if (cityFilter && !p.city.toLowerCase().includes(cityFilter.toLowerCase())) return false;
      if (categoryFilter !== 'all' && !p.categories.includes(categoryFilter)) return false;
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = p.fullName.toLowerCase().includes(q);
        const matchBio = (p.bio || '').toLowerCase().includes(q);
        const matchCat = p.categories.some((c) => c.toLowerCase().includes(q));
        return matchName || matchBio || matchCat;
      }
      return true;
    });
  }, [profilesList, cityFilter, categoryFilter, searchQuery]);

  const openRequestsForPros = useMemo(() => {
    return requests.filter((r) => {
      if (r.status !== 'open') return false;
      if (cityFilter && !r.city.toLowerCase().includes(cityFilter.toLowerCase())) return false;
      if (categoryFilter !== 'all' && r.category !== categoryFilter) return false;
      return true;
    });
  }, [requests, cityFilter, categoryFilter]);

  function requireAuth(actionCallback) {
    if (isGuestPreview) {
      setShowAuthModal(true);
      return;
    }
    actionCallback();
  }

  // ============================================================================
  // AÇÕES DO FLUXO DE CADASTRO, OFERTAS, ORÇAMENTOS, PAGAMENTO E CHAT
  // ============================================================================
  async function handleRegisterAccount(formData) {
    let userId = 'user-' + Date.now();
    let dbWarning = '';

    if (supabase) {
      try {
        const cleanEmail = formData.email.trim().toLowerCase();
        const { data: authData, error: authErr } = await supabase.auth.signUp({
          email: cleanEmail,
          password: formData.password,
        });

        if (authData?.user?.id) {
          userId = authData.user.id;
        } else if (authErr) {
          const { data: signInData } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password: formData.password,
          });
          if (signInData?.user?.id) {
            userId = signInData.user.id;
          } else {
            userId = crypto.randomUUID ? crypto.randomUUID() : 'user-' + Date.now();
            dbWarning = authErr.message || '';
          }
        }

        const { error: profErr } = await supabase.from('profiles').upsert({
          id: userId,
          full_name: formData.fullName.trim(),
          cpf: formData.cpf.trim(),
          birth_date: formData.birthDate || null,
          phone: formData.phone.trim(),
          email: cleanEmail,
          cep: formData.cep.trim(),
          city: formData.city.trim(),
          neighborhood: formData.neighborhood.trim(),
          street_address: formData.streetAddress.trim(),
          is_pro_enabled: formData.isProEnabled,
          categories: formData.isProEnabled ? formData.categories : [],
          is_verified: true,
          bio: formData.bio || '',
        });

        if (profErr) {
          dbWarning = profErr.message;
        }
      } catch (err) {
        dbWarning = err.message || 'Falha de conexão';
      }
    }

    const newProfile = {
      id: userId,
      fullName: formData.fullName.trim(),
      cpf: formData.cpf.trim(),
      phone: formData.phone.trim(),
      email: formData.email.trim(),
      cep: formData.cep.trim(),
      city: formData.city.trim(),
      neighborhood: formData.neighborhood.trim(),
      streetAddress: formData.streetAddress.trim(),
      isProEnabled: formData.isProEnabled,
      isVerified: true,
      verificationStatus: 'verified',
      ratingAvg: 5.0,
      completedJobsCount: 0,
      categories: formData.isProEnabled ? formData.categories : [],
      bio: formData.bio || 'Novo membro verificado no Mão na Massa.',
      catalog: [],
    };

    setProfilesList((prev) => [newProfile, ...prev.filter((p) => p.id !== userId)]);
    setCurrentUserId(userId);
    setIsGuestPreview(false);
    setShowAuthModal(false);

    if (dbWarning) {
      showToast(`Cadastro ativado (aviso: ${dbWarning})`);
    } else {
      showToast('Cadastro verificado salvo com sucesso!');
    }
  }

  async function handleLoginAccount(email, password) {
    const cleanEmail = email.trim().toLowerCase();

    if (supabase) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password,
      });

      if (error) {
        throw new Error('E-mail ou senha incorretos. Verifique ou crie um cadastro novo.');
      }

      const authUser = data?.user;
      if (authUser) {
        const { data: profData } = await supabase
          .from('profiles')
          .select('*')
          .eq('id', authUser.id)
          .single();

        if (profData) {
          const loadedProfile = {
            id: profData.id,
            fullName: profData.full_name,
            cpf: profData.cpf,
            phone: profData.phone,
            email: profData.email,
            cep: profData.cep || '',
            city: profData.city || 'Brasília',
            neighborhood: profData.neighborhood || '',
            streetAddress: profData.street_address || '',
            isProEnabled: Boolean(profData.is_pro_enabled),
            isVerified: Boolean(profData.is_verified),
            verificationStatus: profData.verification_status || (profData.is_verified ? 'verified' : 'unverified'),
            mpConnected: Boolean(profData.mp_connected),
            ratingAvg: Number(profData.rating_avg || 5.0),
            completedJobsCount: Number(profData.completed_jobs_count || 0),
            categories: profData.categories || [],
            bio: profData.bio || '',
            catalog: profData.catalog || [],
          };
          setProfilesList((prev) => [
            loadedProfile,
            ...prev.filter((p) => p.id !== loadedProfile.id),
          ]);
        }
        setCurrentUserId(authUser.id);
        setIsGuestPreview(false);
        setShowAuthModal(false);
        showToast('Login realizado com sucesso!');
        return;
      }
    }

    throw new Error('Não foi possível conectar ao servidor de autenticação.');
  }

  async function handleGoogleSignIn() {
    if (!supabase) {
      showToast('Conecte o Supabase para usar o login com Google.');
      return;
    }
    try {
      const { error } = await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: window.location.origin,
        },
      });
      if (error) {
        showToast('Ative o provedor Google no painel do Supabase.');
      }
    } catch {
      showToast('Não foi possível conectar com o Google agora.');
    }
  }

  async function handleForgotPassword(emailToReset) {
    const cleanEmail = (emailToReset || '').trim().toLowerCase();
    if (!cleanEmail) {
      throw new Error('Digite o seu e-mail para receber o link de recuperação.');
    }
    if (supabase) {
      const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
        redirectTo: window.location.origin,
      });
      if (error) {
        throw new Error(error.message || 'Não foi possível enviar o e-mail de recuperação.');
      }
      showToast('Link de redefinição de senha enviado para o seu e-mail!');
    }
  }

  async function handleChangePassword(newPassword) {
    if (!newPassword || newPassword.length < 6) {
      throw new Error('A nova senha deve ter pelo menos 6 caracteres.');
    }
    if (supabase) {
      const { error } = await supabase.auth.updateUser({ password: newPassword });
      if (error) {
        throw new Error(error.message || 'Erro ao atualizar a senha.');
      }
    }
    showToast('Senha alterada com sucesso!');
  }

  async function handleDeleteAccount() {
    if (!currentUserId) return;
    if (supabase) {
      try {
        await supabase
          .from('profiles')
          .update({ is_active: false, is_pro_enabled: false, is_verified: false })
          .eq('id', currentUserId);
        await supabase.auth.signOut();
      } catch (err) {
        console.error('Erro ao desativar conta:', err);
      }
    }
    setProfilesList((prev) => prev.filter((p) => p.id !== currentUserId));
    setCurrentUserId(null);
    setIsGuestPreview(true);
    setScreen('home');
    showToast('Sua conta e seus dados foram desativados conforme a LGPD.');
  }

  async function handleSendTip(requestId, proId, amountCents, messageText) {
    const newTip = {
      id: 'tip-' + Date.now(),
      requestId,
      proId,
      fromUserId: currentUser.id,
      amountCents,
      message: messageText || 'Ótimo trabalho!',
      createdAt: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setTips((prev) => [newTip, ...prev]);

    const pro = profilesMap[proId];
    addNotification(
      'Gorjeta enviada!',
      `Você enviou ${formatBRL(amountCents)} de gorjeta para ${pro?.fullName || 'o profissional'}.`,
      requestId
    );
    showToast(`Gorjeta de ${formatBRL(amountCents)} enviada! Obrigado por incentivar o profissional.`);
  }

  async function handleLogoutAccount(openLoginAfter = false) {
    if (supabase) {
      try {
        await supabase.auth.signOut();
      } catch (err) {
        console.error('Erro ao encerrar sessão:', err);
      }
    }
    setCurrentUserId(null);
    setIsGuestPreview(true);
    setScreen('home');
    if (openLoginAfter) {
      setShowAuthModal(true);
    }
    showToast('Você saiu da conta.');
  }

  async function handleCreateRequest(newReq) {
    let insertedId = 'req-' + Date.now();

    if (supabase) {
      const { data, error } = await supabase
        .from('service_requests')
        .insert({
          client_id: currentUser.id,
          category: newReq.category,
          title: newReq.title,
          description: newReq.description,
          city: newReq.city,
          neighborhood: newReq.neighborhood,
          photos: newReq.photos,
          illustration_ids: newReq.illustrationIds,
          status: 'open',
        })
        .select()
        .single();

      if (!error && data) {
        insertedId = data.id;
      } else if (error) {
        showToast('Erro ao publicar oferta: ' + error.message);
        return;
      }
    }

    const created = {
      id: insertedId,
      clientId: currentUser.id,
      status: 'open',
      selectedQuoteId: null,
      createdAt: 'Agora mesmo',
      ...newReq,
    };
    setRequests((prev) => [created, ...prev]);
    setSelectedRequestId(created.id);
    setScreen('request-detail');
    showToast('Oferta publicada! Profissionais da sua região já podem enviar orçamentos.');
  }

  async function handleCancelRequest(requestId, cancelReason) {
    const archivedAt = Date.now();
    if (supabase) {
      try {
        const { error } = await supabase
          .from('service_requests')
          .update({
            status: 'cancelled',
            dispute_reason: `Cancelado pelo cliente: ${cancelReason}`,
          })
          .eq('id', requestId);

        if (error) {
          await supabase
            .from('service_requests')
            .update({ status: 'cancelled' })
            .eq('id', requestId);
        }
      } catch (err) {
        console.error('Erro ao cancelar oferta no Supabase:', err);
      }
    }

    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId
          ? {
              ...r,
              status: 'cancelled',
              archivedAt,
              disputeReason: `Cancelado pelo cliente: ${cancelReason}`,
            }
          : r
      )
    );
    setScreen('my-orders');
    showToast('Oferta removida e movida para o Histórico (expira em 24h).');
  }

  async function handleSendQuote(requestId, priceCents, proposedSchedule, message) {
    let insertedId = 'quote-' + Date.now();

    if (supabase) {
      const { data, error } = await supabase
        .from('quotes')
        .insert({
          request_id: requestId,
          pro_id: currentUser.id,
          price_cents: priceCents,
          proposed_schedule: proposedSchedule,
          message,
          status: 'pending',
        })
        .select()
        .single();

      if (!error && data) {
        insertedId = data.id;
      } else if (error) {
        showToast('Erro ao enviar orçamento: ' + error.message);
        return;
      }
    }

    const newQuote = {
      id: insertedId,
      requestId,
      proId: currentUser.id,
      priceCents,
      proposedSchedule,
      message,
      status: 'pending',
    };
    setQuotes((prev) => [newQuote, ...prev]);
    showToast('Orçamento enviado com sucesso! Taxa da plataforma: 5% fixa.');
  }

  async function handleConfirmPayment(quote, method) {
    const breakdown = calculateFeeBreakdown(quote.priceCents, method);
    const reqObj = requests.find((r) => r.id === quote.requestId);

    if (supabase) {
      try {
        const { data: mpData, error: mpError } = await supabase.functions.invoke(
          'create-mp-checkout',
          {
            body: {
              requestId: quote.requestId,
              quoteId: quote.id,
              title: reqObj?.title || 'Serviço Mão na Massa',
              servicePriceCents: quote.priceCents,
              method,
              backUrl: window.location.origin,
            },
          }
        );

        if (!mpError && mpData?.init_point) {
          showToast('Redirecionando para o pagamento seguro do Mercado Pago...');
          window.location.href = mpData.init_point;
          return;
        }

        const realErrorMsg =
          mpData?.error || mpError?.message || 'Verifique a Edge Function create-mp-checkout.';
        showToast(`Aviso Mercado Pago: ${realErrorMsg}`);
        return; // <-- Impede de pular para contratado/gorjeta sem pagar no Mercado Pago!
      } catch {
        showToast('Falha de rede ao chamar create-mp-checkout.');
        return; // <-- Impede de pular sem pagar
      }
    }

    let insertedPayId = 'pay-' + Date.now();

    if (supabase) {
      const { data: payData } = await supabase
        .from('payments')
        .insert({
          request_id: quote.requestId,
          quote_id: quote.id,
          client_id: currentUser.id,
          pro_id: quote.proId,
          service_amount_cents: breakdown.serviceCents,
          gateway_fee_percent: breakdown.gatewayFeePercent,
          gateway_fee_cents: breakdown.gatewayFeeCents,
          amount_cents: breakdown.totalClientCents,
          platform_fee_percent: PLATFORM_FEE_PERCENT,
          platform_fee_cents: breakdown.platformFeeCents,
          pro_payout_cents: breakdown.proPayoutCents,
          method,
          status: 'held_in_escrow',
        })
        .select()
        .single();

      if (payData) insertedPayId = payData.id;

      await supabase.from('quotes').update({ status: 'accepted' }).eq('id', quote.id);
      await supabase
        .from('service_requests')
        .update({ status: 'hired', selected_quote_id: quote.id })
        .eq('id', quote.requestId);
    }

    const newPayment = {
      id: insertedPayId,
      requestId: quote.requestId,
      quoteId: quote.id,
      serviceAmountCents: breakdown.serviceCents,
      gatewayFeePercent: breakdown.gatewayFeePercent,
      gatewayFeeCents: breakdown.gatewayFeeCents,
      amountCents: breakdown.totalClientCents,
      platformFeePercent: PLATFORM_FEE_PERCENT,
      platformFeeCents: breakdown.platformFeeCents,
      proPayoutCents: breakdown.proPayoutCents,
      method,
      status: 'held_in_escrow',
      createdAt: 'Agora mesmo',
    };

    setPayments((prev) => [newPayment, ...prev]);
    setQuotes((prev) =>
      prev.map((q) => {
        if (q.requestId !== quote.requestId) return q;
        return { ...q, status: q.id === quote.id ? 'accepted' : 'rejected' };
      })
    );
    setRequests((prev) =>
      prev.map((r) =>
        r.id === quote.requestId ? { ...r, status: 'hired', selectedQuoteId: quote.id } : r
      )
    );
    setCheckoutQuote(null);
    showToast('Pagamento protegido confirmado! Valor retido com segurança até a conclusão.');
  }

  async function handleProMarkFinished(requestId) {
    if (supabase) {
      await supabase
        .from('service_requests')
        .update({ status: 'awaiting_confirmation' })
        .eq('id', requestId);
    }
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'awaiting_confirmation' } : r))
    );
    showToast('Conclusão informada! Aguardando o cliente confirmar para liberar o repasse.');
  }

  async function handleClientConfirmCompletion(requestId, rating, comment) {
    const req = requests.find((r) => r.id === requestId);
    const acceptedQuote = quotes.find((q) => q.id === req?.selectedQuoteId);
    const archivedAt = Date.now();

    if (supabase) {
      await supabase
        .from('service_requests')
        .update({ status: 'completed' })
        .eq('id', requestId);

      await supabase
        .from('payments')
        .update({ status: 'released' })
        .eq('request_id', requestId);

      if (acceptedQuote) {
        await supabase.from('reviews').insert({
          request_id: requestId,
          reviewer_id: currentUser.id,
          pro_id: acceptedQuote.proId,
          rating,
          comment,
        });
      }
    }

    // Bug corrigido: agora salva archivedAt corretamente no estado local
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'completed', archivedAt } : r))
    );
    setPayments((prev) =>
      prev.map((p) => (p.requestId === requestId ? { ...p, status: 'released' } : p))
    );
    if (acceptedQuote) {
      setReviews((prev) => [
        {
          id: 'rev-' + Date.now(),
          requestId,
          reviewerId: currentUser.id,
          proId: acceptedQuote.proId,
          rating,
          comment,
          createdAt: 'Agora',
        },
        ...prev,
      ]);
      setProfilesList((prev) =>
        prev.map((p) =>
          p.id === acceptedQuote.proId
            ? { ...p, completedJobsCount: p.completedJobsCount + 1 }
            : p
        )
      );
    }
    showToast('Serviço concluído! Pagamento liberado ao profissional (descontada taxa de 5%).');
  }

  async function handleOpenDispute(requestId, reason) {
    if (supabase) {
      await supabase
        .from('service_requests')
        .update({ status: 'disputed', dispute_reason: reason })
        .eq('id', requestId);

      await supabase
        .from('payments')
        .update({ status: 'disputed' })
        .eq('request_id', requestId);
    }

    // Bug corrigido: mantém status como 'disputed' e pagamento bloqueado em mediação
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'disputed', disputeReason: reason } : r
      )
    );
    setPayments((prev) =>
      prev.map((p) => (p.requestId === requestId ? { ...p, status: 'disputed' } : p))
    );
    showToast('Mediação aberta: o pagamento permanece bloqueado até a análise.');
  }

  async function handleSendMessage(requestId, msgType, content, extra = {}) {
    let insertedId = 'msg-' + Date.now();

    if (supabase) {
      const { data } = await supabase
        .from('messages')
        .insert({
          request_id: requestId,
          sender_id: currentUser.id,
          msg_type: msgType,
          content,
          media_url: extra.mediaUrl || null,
          location_data: extra.locationData || null,
        })
        .select()
        .single();

      if (data) insertedId = data.id;
    }

    const msg = {
      id: insertedId,
      requestId,
      senderId: currentUser.id,
      msgType,
      content,
      createdAt: 'Agora',
      ...extra,
    };
    setMessages((prev) => {
      if (prev.some((m) => m.id === insertedId)) return prev;
      return [...prev, msg];
    });
  }

  async function handleUpdateProfile(updatedFields) {
    if (supabase) {
      const dbUpdate = {};
      if (updatedFields.fullName !== undefined) dbUpdate.full_name = updatedFields.fullName;
      if (updatedFields.cpf !== undefined) dbUpdate.cpf = updatedFields.cpf;
      if (updatedFields.phone !== undefined) dbUpdate.phone = updatedFields.phone;
      if (updatedFields.cep !== undefined) dbUpdate.cep = updatedFields.cep;
      if (updatedFields.city !== undefined) dbUpdate.city = updatedFields.city;
      if (updatedFields.neighborhood !== undefined)
        dbUpdate.neighborhood = updatedFields.neighborhood;
      if (updatedFields.streetAddress !== undefined)
        dbUpdate.street_address = updatedFields.streetAddress;
      if (updatedFields.bio !== undefined) dbUpdate.bio = updatedFields.bio;
      if (updatedFields.isProEnabled !== undefined)
        dbUpdate.is_pro_enabled = updatedFields.isProEnabled;
      if (updatedFields.isVerified !== undefined)
        dbUpdate.is_verified = updatedFields.isVerified;
      if (updatedFields.categories !== undefined) dbUpdate.categories = updatedFields.categories;
      if (updatedFields.catalog !== undefined) dbUpdate.catalog = updatedFields.catalog;

      const { error } = await supabase.from('profiles').update(dbUpdate).eq('id', currentUser.id);
      if (error) {
        await supabase
          .from('profiles')
          .update({
            full_name: updatedFields.fullName ?? currentUser.fullName,
            city: updatedFields.city ?? currentUser.city,
            neighborhood: updatedFields.neighborhood ?? currentUser.neighborhood,
            bio: updatedFields.bio ?? currentUser.bio,
            is_pro_enabled: updatedFields.isProEnabled ?? currentUser.isProEnabled,
            categories: updatedFields.categories ?? currentUser.categories,
            catalog: updatedFields.catalog ?? currentUser.catalog,
          })
          .eq('id', currentUser.id);
      }
    }

    setProfilesList((prev) =>
      prev.map((p) => (p.id === currentUser.id ? { ...p, ...updatedFields } : p))
    );
    showToast('Perfil atualizado com sucesso!');
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col items-center">
      <div className="w-full max-w-md min-h-screen bg-slate-50 shadow-xl border-x border-slate-200 flex flex-col relative pb-24">
        {/* Barra Superior Discreta */}
        <div className="bg-slate-900 text-white px-4 py-2 text-xs flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 truncate">
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                dbConnected ? 'bg-emerald-400' : 'bg-amber-400'
              }`}
            />
            <span className="truncate text-slate-300">
              {dbConnected ? 'Nuvem conectada' : 'Conectando...'}
            </span>
          </div>

          {isGuestPreview ? (
            <button
              type="button"
              onClick={() => setShowAuthModal(true)}
              className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold flex items-center gap-1 cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              <span>Cadastrar / Entrar</span>
            </button>
          ) : (
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-emerald-300 font-bold truncate max-w-[100px]">
                ✓ {currentUser.fullName.split(' ')[0]}
              </span>
              <button
                type="button"
                onClick={() => handleLogoutAccount(true)}
                className="px-2 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[10px] font-bold flex items-center gap-1 cursor-pointer"
              >
                <LogOut className="w-3 h-3" />
                <span>Sair</span>
              </button>
            </div>
          )}
        </div>

        {/* Cabeçalho Principal */}
        <header className="bg-gradient-to-br from-blue-700 to-blue-600 text-white px-4 pt-3.5 pb-4 rounded-b-3xl shadow-md">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-white/15 border border-white/25 flex items-center justify-center overflow-hidden shrink-0">
                <img
                  src="/icon-192.png"
                  alt="Mão na Massa"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h1 className="text-base font-black leading-tight tracking-tight">
                  Mão na Massa
                </h1>
                <p className="text-[11px] text-blue-100 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
                  Pagamento protegido • Taxa 5%
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setScreen('profile')}
                className="flex items-center gap-1.5 bg-white/15 hover:bg-white/25 transition px-2.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer"
              >
                <BadgeCheck className="w-4 h-4 text-emerald-300" />
                <span className="max-w-[90px] truncate">
                  {isGuestPreview ? 'Visitante' : currentUser.fullName.split(' ')[0]}
                </span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowNotifModal(true);
                  setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                }}
                title="Notificações"
                className="relative w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition cursor-pointer"
              >
                <Bell className="w-4 h-4 text-white" />
                {unreadNotifCount > 0 && (
                  <span className="absolute -top-1 -right-1 min-w-[16px] h-4 px-1 rounded-full bg-red-500 text-white text-[10px] font-extrabold flex items-center justify-center border border-white">
                    {unreadNotifCount}
                  </span>
                )}
              </button>
            </div>
          </div>

          {/* Seletor de Cidade / Região */}
          <div className="mt-3.5 flex items-center gap-2 bg-white/15 rounded-xl px-3 py-2 border border-white/20">
            <MapPin className="w-4 h-4 text-emerald-300 shrink-0" />
            <input
              type="text"
              value={cityFilter}
              onChange={(e) => setCityFilter(e.target.value)}
              placeholder="Filtrar por cidade (ex: Brasília)"
              className="bg-transparent text-white placeholder-blue-100 text-xs font-medium w-full focus:outline-none"
            />
            {cityFilter && (
              <button
                type="button"
                onClick={() => setCityFilter('')}
                className="text-blue-100 hover:text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </header>

        {/* Notificação Toast */}
        {toast && (
          <div className="mx-4 mt-3 bg-slate-900 text-white text-xs px-3.5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 border border-slate-700">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span className="leading-snug">{toast}</span>
          </div>
        )}

        {/* Conteúdo Dinâmico */}
        <main className="flex-1 px-4 pt-4">
          {screen === 'home' && (
            <HomeScreen
              isLoadingData={isLoadingData}
              isGuestPreview={isGuestPreview}
              professionals={professionals}
              openRequests={openRequestsForPros}
              categoryFilter={categoryFilter}
              setCategoryFilter={setCategoryFilter}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              profilesMap={profilesMap}
              onOpenNewRequest={() => requireAuth(() => setScreen('new-request'))}
              onOpenProMode={() => requireAuth(() => setScreen('pro-board'))}
              onOpenRegister={() => setShowAuthModal(true)}
              onSelectPro={(proId) => {
                setSelectedProId(proId);
                setScreen('pro-detail');
              }}
              onSelectRequest={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('request-detail');
              }}
            />
          )}

          {screen === 'new-request' && (
            <NewRequestScreen
              currentUser={currentUser}
              onBack={() => setScreen('home')}
              onSubmit={handleCreateRequest}
            />
          )}

          {screen === 'pro-board' && (
            <ProBoardScreen
              currentUser={currentUser}
              openRequests={openRequestsForPros}
              quotes={quotes}
              profilesMap={profilesMap}
              onBack={() => setScreen('home')}
              onEnablePro={() => setScreen('profile')}
              onSelectRequest={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('request-detail');
              }}
            />
          )}

          {screen === 'my-orders' && (
            <MyOrdersScreen
              currentUser={currentUser}
              requests={requests}
              quotes={quotes}
              payments={payments}
              profilesMap={profilesMap}
              onSelectRequest={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('request-detail');
              }}
            />
          )}

          {screen === 'request-detail' && selectedRequestId && (
            <RequestDetailScreen
              request={requests.find((r) => r.id === selectedRequestId)}
              currentUser={currentUser}
              quotes={quotes.filter((q) => q.requestId === selectedRequestId)}
              payment={payments.find((p) => p.requestId === selectedRequestId)}
              messages={messages.filter((m) => m.requestId === selectedRequestId)}
              tips={tips.filter((t) => t.requestId === selectedRequestId)}
              profilesMap={profilesMap}
              onBack={() => setScreen('my-orders')}
              onSendQuote={(priceCents, schedule, msg) =>
                requireAuth(() => handleSendQuote(selectedRequestId, priceCents, schedule, msg))
              }
              onChooseQuoteToPay={(quote) =>
                requireAuth(() => setCheckoutQuote(quote))
              }
              onProMarkFinished={() => handleProMarkFinished(selectedRequestId)}
              onClientConfirmCompletion={(rating, comment) =>
                handleClientConfirmCompletion(selectedRequestId, rating, comment)
              }
              onSendTip={(proId, amountCents, msg) =>
                requireAuth(() => handleSendTip(selectedRequestId, proId, amountCents, msg))
              }
              onOpenDispute={(reason) => handleOpenDispute(selectedRequestId, reason)}
              onCancelRequest={(reason) => handleCancelRequest(selectedRequestId, reason)}
              onSendMessage={(type, content, extra) =>
                requireAuth(() => handleSendMessage(selectedRequestId, type, content, extra))
              }
            />
          )}

          {screen === 'pro-detail' && selectedProId && (
            <ProDetailScreen
              pro={profilesMap[selectedProId]}
              proReviews={reviews.filter((rv) => rv.proId === selectedProId)}
              profilesMap={profilesMap}
              onBack={() => setScreen('home')}
              onRequestDirectQuote={(directData) =>
                requireAuth(() =>
                  handleCreateRequest({
                    category: directData.category,
                    title: directData.title,
                    description: directData.description,
                    city: currentUser.city || 'Brasília',
                    neighborhood: currentUser.neighborhood || 'Brasília',
                    photos: [],
                    illustrationIds: [],
                    targetProId: selectedProId,
                  })
                )
              }
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              user={currentUser}
              isGuestPreview={isGuestPreview}
              platformFeePercent={PLATFORM_FEE_PERCENT}
              onUpdateProfile={handleUpdateProfile}
              onChangePassword={handleChangePassword}
              onDeleteAccount={handleDeleteAccount}
              onOpenPrivacy={() => setShowPrivacyModal(true)}
              onOpenRegister={() => handleLogoutAccount(true)}
              onLogout={() => handleLogoutAccount(false)}
            />
          )}
        </main>

        {/* Modal de Checkout Protegido (Mercado Pago Pix / Cartão) */}
        {checkoutQuote && (
          <ProtectedCheckoutModal
            quote={checkoutQuote}
            pro={profilesMap[checkoutQuote.proId]}
            onClose={() => setCheckoutQuote(null)}
            onConfirm={(method) => handleConfirmPayment(checkoutQuote, method)}
          />
        )}

        {/* Modal de Cadastro Único / Login */}
        {showAuthModal && (
          <AuthRegistrationModal
            onClose={() => setShowAuthModal(false)}
            onRegister={handleRegisterAccount}
            onLogin={handleLoginAccount}
            onForgotPassword={handleForgotPassword}
            onGoogleSignIn={handleGoogleSignIn}
            onOpenPrivacy={() => setShowPrivacyModal(true)}
          />
        )}

        {/* Modal de Política de Privacidade e Termos de Uso (LGPD) */}
        {showPrivacyModal && (
          <PrivacyPolicyModal onClose={() => setShowPrivacyModal(false)} />
        )}

        {/* Modal de Notificações */}
        {showNotifModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
            <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 max-h-[82vh] flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-blue-600" />
                  <h3 className="text-base font-extrabold text-slate-900">Notificações</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setShowNotifModal(false)}
                  className="p-1.5 rounded-full bg-slate-100 text-slate-600 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {notifPermission !== 'granted' && (
                <div className="bg-blue-50 border border-blue-200 rounded-2xl p-3 flex items-center justify-between gap-2">
                  <p className="text-xs text-blue-900 font-semibold leading-snug">
                    Ative os alertas no celular para não perder orçamentos ou mensagens.
                  </p>
                  <button
                    type="button"
                    onClick={requestNotificationPermission}
                    className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shrink-0 cursor-pointer"
                  >
                    Ativar
                  </button>
                </div>
              )}

              <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                {notifications.length === 0 ? (
                  <p className="text-xs text-slate-500 text-center py-6">
                    Nenhuma notificação por enquanto.
                  </p>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      onClick={() => {
                        if (n.requestId) {
                          setSelectedRequestId(n.requestId);
                          setScreen('request-detail');
                          setShowNotifModal(false);
                        }
                      }}
                      className={`p-3 rounded-2xl border transition ${
                        n.requestId ? 'cursor-pointer hover:border-blue-400' : ''
                      } bg-slate-50 border-slate-200`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-xs font-extrabold text-slate-900">{n.title}</p>
                        <span className="text-[10px] text-slate-400 shrink-0">{n.createdAt}</span>
                      </div>
                      <p className="text-xs text-slate-600 mt-0.5">{n.body}</p>
                    </div>
                  ))
                )}
              </div>

              {notifications.length > 0 && (
                <button
                  type="button"
                  onClick={() => setNotifications([])}
                  className="w-full py-2.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
                >
                  Limpar notificações
                </button>
              )}
            </div>
          </div>
        )}

        {/* Navegação Inferior Fixa */}
        <nav className="fixed bottom-0 w-full max-w-md bg-white border-t border-slate-200 px-2 py-2 flex items-center justify-around z-30">
          <NavButton
            active={screen === 'home' || screen === 'pro-detail'}
            icon={Home}
            label="Início"
            onClick={() => setScreen('home')}
          />
          <NavButton
            active={screen === 'new-request'}
            icon={Plus}
            label="Ofertar Serviço"
            onClick={() => requireAuth(() => setScreen('new-request'))}
          />
          <NavButton
            active={screen === 'pro-board'}
            icon={Wrench}
            label="Sou Profissional"
            onClick={() => requireAuth(() => setScreen('pro-board'))}
          />
          <NavButton
            active={screen === 'my-orders' || screen === 'request-detail'}
            icon={ClipboardList}
            label="Meus Serviços"
            onClick={() => setScreen('my-orders')}
          />
          <NavButton
            active={screen === 'profile'}
            icon={User}
            label="Perfil"
            onClick={() => setScreen('profile')}
          />
        </nav>
      </div>
    </div>
  );
}

function NavButton({ active, icon: Icon, label, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex flex-col items-center justify-center py-1 px-2 rounded-xl transition cursor-pointer ${
        active ? 'text-blue-600 font-bold' : 'text-slate-500 hover:text-slate-800'
      }`}
    >
      <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
      <span className="text-[10px] mt-0.5">{label}</span>
    </button>
  );
}

// ============================================================================
// TELA INICIAL (DUAL: CONTRATAR OU PRESTAR SERVIÇO)
// ============================================================================
function HomeScreen({
  isLoadingData,
  isGuestPreview,
  professionals,
  openRequests,
  categoryFilter,
  setCategoryFilter,
  searchQuery,
  setSearchQuery,
  profilesMap,
  onOpenNewRequest,
  onOpenProMode,
  onOpenRegister,
  onSelectPro,
  onSelectRequest,
}) {
  return (
    <div className="space-y-5">
      {isGuestPreview && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-center justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold text-amber-900">
              Cadastro único com verificação
            </p>
            <p className="text-[11px] text-amber-800 mt-0.5 leading-snug">
              Crie sua conta uma única vez para contratar serviços ou trabalhar como profissional.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenRegister}
            className="px-3 py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold shrink-0 cursor-pointer"
          >
            Cadastrar
          </button>
        </div>
      )}

      {/* Dois Caminhos Principais */}
      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={onOpenNewRequest}
          className="bg-blue-600 hover:bg-blue-700 text-white p-4 rounded-2xl shadow-sm text-left transition flex flex-col justify-between min-h-[124px] cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Plus className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <p className="font-extrabold text-sm leading-tight">Preciso de um serviço</p>
            <p className="text-[11px] text-blue-100 mt-1">
              Publique grátis e receba orçamentos
            </p>
          </div>
        </button>

        <button
          type="button"
          onClick={onOpenProMode}
          className="bg-emerald-600 hover:bg-emerald-700 text-white p-4 rounded-2xl shadow-sm text-left transition flex flex-col justify-between min-h-[124px] cursor-pointer"
        >
          <div className="w-9 h-9 rounded-xl bg-white/20 flex items-center justify-center">
            <Wrench className="w-5 h-5" />
          </div>
          <div className="mt-3">
            <p className="font-extrabold text-sm leading-tight">Quero prestar serviço</p>
            <p className="text-[11px] text-emerald-100 mt-1">
              Envie orçamentos • Taxa 5% fixa
            </p>
          </div>
        </button>
      </div>

      {/* Busca e Filtro de Categorias */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Buscar eletricista, torneira, guarda-roupa..."
            className="w-full pl-9 pr-3 py-2.5 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 border transition cursor-pointer ${
              categoryFilter === 'all'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-600 border-slate-200'
            }`}
          >
            Todos
          </button>
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const active = categoryFilter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setCategoryFilter(active ? 'all' : cat.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold shrink-0 border flex items-center gap-1.5 transition cursor-pointer ${
                  active
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Vitrine de Profissionais Verificados */}
      <section>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-extrabold text-slate-800">
            Profissionais na sua região
          </h2>
          <span className="text-[11px] text-slate-500 font-medium">
            {professionals.length} disponíveis
          </span>
        </div>

        <div className="space-y-3">
          {isLoadingData ? (
            <div className="bg-white rounded-2xl p-6 text-center border border-slate-200">
              <p className="text-xs font-bold text-slate-500">Carregando profissionais...</p>
            </div>
          ) : professionals.length === 0 ? (
            <div className="bg-white rounded-2xl p-5 text-center border border-slate-200">
              <p className="text-xs font-bold text-slate-700">
                Nenhum profissional ativo encontrado neste filtro.
              </p>
            </div>
          ) : (
            professionals.map((pro) => (
              <div
                key={pro.id}
                onClick={() => onSelectPro(pro.id)}
                className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs hover:border-blue-300 transition cursor-pointer"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-700 font-extrabold flex items-center justify-center text-sm shrink-0">
                      {pro.fullName
                        .split(' ')
                        .slice(0, 2)
                        .map((n) => n[0])
                        .join('')}
                    </div>
                    <div>
                      <div className="flex items-center gap-1">
                        <h3 className="font-bold text-sm text-slate-900">{pro.fullName}</h3>
                        {pro.isVerified && <BadgeCheck className="w-4 h-4 text-blue-600 shrink-0" />}
                      </div>
                      <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        {pro.neighborhood || 'Região atendida'}, {pro.city}
                      </p>
                    </div>
                  </div>

                  <div className="text-right shrink-0">
                    <div className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full text-xs font-bold">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      {pro.ratingAvg.toFixed(1)}
                    </div>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {pro.completedJobsCount} serviços
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 mt-2.5 line-clamp-2">{pro.bio}</p>

                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {pro.categories.map((catId) => {
                    const meta = getCategoryMeta(catId);
                    return (
                      <span
                        key={catId}
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.color}`}
                      >
                        {meta.name}
                      </span>
                    );
                  })}
                </div>

                {pro.catalog && pro.catalog.length > 0 && (
                  <div className="mt-2.5 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                    <span className="text-slate-500 truncate max-w-[65%]">
                      Ex: {pro.catalog[0].title}
                    </span>
                    <span className="font-extrabold text-emerald-700">
                      {formatBRL(pro.catalog[0].priceCents)}
                    </span>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </section>

      {/* Ofertas de Serviços Abertas na Região */}
      <section>
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-sm font-extrabold text-slate-800">
            Ofertas abertas para orçamento
          </h2>
          <button
            type="button"
            onClick={onOpenProMode}
            className="text-xs font-bold text-blue-600 hover:underline cursor-pointer"
          >
            Ver mural completo
          </button>
        </div>

        <div className="space-y-2.5">
          {openRequests.length === 0 ? (
            <div className="bg-white rounded-2xl p-4 text-center border border-slate-200">
              <p className="text-xs text-slate-500">Nenhuma oferta aberta no momento.</p>
            </div>
          ) : (
            openRequests.map((req) => {
              const meta = getCategoryMeta(req.category);
              const client = profilesMap[req.clientId];
              return (
                <div
                  key={req.id}
                  onClick={() => onSelectRequest(req.id)}
                  className="bg-white p-3.5 rounded-2xl border border-slate-200 hover:border-emerald-400 transition cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.color}`}>
                      {meta.name}
                    </span>
                    <span className="text-[11px] text-slate-400">{req.createdAt}</span>
                  </div>
                  <h3 className="font-bold text-sm text-slate-900 mt-1.5">{req.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 line-clamp-2">{req.description}</p>
                  <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-blue-500" />
                      {req.neighborhood}
                    </span>
                    <span className="font-semibold text-blue-600 flex items-center gap-0.5">
                      Orçar para {client?.fullName?.split(' ')[0] || 'Cliente'}
                      <ChevronRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

// ============================================================================
// TELA DE CRIAÇÃO DE OFERTA DE SERVIÇO
// ============================================================================
function NewRequestScreen({ currentUser, onBack, onSubmit }) {
  const [category, setCategory] = useState('hidraulica');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [city, setCity] = useState(currentUser.city || 'Brasília');
  const [neighborhood, setNeighborhood] = useState(currentUser.neighborhood || '');
  const [selectedIllustrations, setSelectedIllustrations] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const fileInputRef = useRef(null);

  // Bug corrigido: função toggleIllustration declarada dentro do componente
  function toggleIllustration(id) {
    setSelectedIllustrations((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  async function handleImproveWithAI() {
    if (!title.trim() && !description.trim()) return;
    setIsAiLoading(true);
    const catName = getCategoryMeta(category).name;
    const prompt = `Você é um assistente do aplicativo Mão na Massa (serviços residenciais no Brasil).
Melhore a descrição abaixo para que profissionais entendam exatamente o problema e enviem orçamentos precisos.
Categoria: ${catName}
Título informado: ${title || 'Não informado'}
Detalhes informados: ${description || 'Não informado'}
Responda apenas com a descrição melhorada, clara, objetiva e em português do Brasil (máximo 3 frases).`;

    const fallback = `${title ? title + '. ' : ''}${description ? description + ' ' : ''}Serviço na categoria ${catName}. Por favor, informar no orçamento o valor da mão de obra, se inclui material e disponibilidade de horário.`;
    const improved = await generateAIHelperText(prompt, fallback);
    setDescription(improved);
    setIsAiLoading(false);
  }

  function handlePhotoUpload(e) {
    const files = Array.from(e.target.files || []);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev, reader.result]);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  function handleFormSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !description.trim() || !neighborhood.trim()) return;
    onSubmit({
      category,
      title: title.trim(),
      description: description.trim(),
      city: city.trim(),
      neighborhood: neighborhood.trim(),
      photos,
      illustrationIds: selectedIllustrations,
    });
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        Voltar
      </button>

      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs">
        <h2 className="text-base font-extrabold text-slate-900">Publicar oferta de serviço</h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Descreva o que precisa e anexe fotos ou ilustrações para receber orçamentos precisos.
        </p>

        <form onSubmit={handleFormSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Categoria do serviço
            </label>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const active = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition cursor-pointer ${
                      active
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="truncate">{cat.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Título resumido do problema
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ex: Troca de chuveiro ou vazamento na pia"
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-slate-700">
                Detalhes do serviço
              </label>
              <button
                type="button"
                disabled={isAiLoading || (!title.trim() && !description.trim())}
                onClick={handleImproveWithAI}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-purple-100 hover:bg-purple-200 disabled:opacity-50 text-purple-800 text-[10px] font-extrabold transition cursor-pointer"
              >
                <Sparkles className="w-3 h-3" />
                <span>{isAiLoading ? 'Melhorando...' : 'Melhorar com IA'}</span>
              </button>
            </div>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Explique o que precisa ser feito, se já possui peças/materiais e melhor horário..."
              className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
            />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Cidade</label>
              <input
                type="text"
                required
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Bairro / Quadra
              </label>
              <input
                type="text"
                required
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Ex: Asa Norte - SQN 208"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs focus:outline-none focus:border-blue-600"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1.5">
              Fotos reais do local ou problema
            </label>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-3 rounded-xl border-2 border-dashed border-blue-300 bg-blue-50/60 hover:bg-blue-50 text-blue-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Camera className="w-4 h-4" />
              Tirar foto ou anexar da galeria
            </button>

            {photos.length > 0 && (
              <div className="grid grid-cols-3 gap-2 mt-2.5">
                {photos.map((src, idx) => (
                  <div key={idx} className="relative rounded-xl overflow-hidden border border-slate-200 h-20">
                    <img src={src} alt="Anexo" className="w-full h-full object-cover" />
                    <button
                      type="button"
                      onClick={() => setPhotos((prev) => prev.filter((_, i) => i !== idx))}
                      className="absolute top-1 right-1 bg-slate-900/75 text-white rounded-full p-0.5 cursor-pointer"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Ou marque uma ilustração parecida com o serviço:
            </label>
            <div className="grid grid-cols-2 gap-2 mt-1.5">
              {PROBLEM_ILLUSTRATIONS.map((ill) => {
                const selected = selectedIllustrations.includes(ill.id);
                return (
                  <button
                    key={ill.id}
                    type="button"
                    onClick={() => toggleIllustration(ill.id)}
                    className={`p-2 rounded-xl border text-left transition cursor-pointer ${
                      selected
                        ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                        : 'border-slate-200 bg-white hover:border-slate-300'
                    }`}
                  >
                    {ill.svg}
                    <p className="text-[11px] font-semibold text-slate-800 mt-1.5 leading-tight">
                      {ill.label}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md transition cursor-pointer"
          >
            Publicar oferta gratuitamente
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MURAL DO PROFISSIONAL
// ============================================================================
function ProBoardScreen({
  currentUser,
  openRequests,
  quotes,
  profilesMap,
  onBack,
  onEnablePro,
  onSelectRequest,
}) {
  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        Voltar
      </button>

      <div className="bg-emerald-900 text-white rounded-3xl p-4 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] uppercase tracking-wider font-extrabold bg-emerald-500/30 text-emerald-200 px-2 py-0.5 rounded-full">
              Modo Profissional
            </span>
            <h2 className="text-base font-extrabold mt-1.5">Ofertas perto de você</h2>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-emerald-200">Taxa da plataforma</p>
            <p className="text-lg font-black text-emerald-300">{PLATFORM_FEE_PERCENT}% fixa</p>
          </div>
        </div>
        <p className="text-xs text-emerald-100 mt-1.5">
          Você não paga nada para enviar orçamentos. Os {PLATFORM_FEE_PERCENT}% só são descontados quando você conclui o serviço.
        </p>

        {!currentUser.isProEnabled && (
          <button
            type="button"
            onClick={onEnablePro}
            className="mt-3 w-full py-2.5 rounded-xl bg-white text-emerald-900 font-extrabold text-xs cursor-pointer"
          >
            Ativar minhas áreas de atuação no Perfil
          </button>
        )}
      </div>

      <div className="space-y-3">
        {openRequests.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 text-center border border-slate-200">
            <p className="text-sm font-bold text-slate-700">Nenhuma oferta aberta neste filtro</p>
            <p className="text-xs text-slate-500 mt-1">
              Tente limpar o filtro de cidade ou categoria na tela inicial.
            </p>
          </div>
        ) : (
          openRequests.map((req) => {
            const meta = getCategoryMeta(req.category);
            const alreadyQuoted = quotes.some(
              (q) => q.requestId === req.id && q.proId === currentUser.id
            );
            const client = profilesMap[req.clientId];

            return (
              <div
                key={req.id}
                onClick={() => onSelectRequest(req.id)}
                className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-emerald-500 transition cursor-pointer space-y-2.5"
              >
                <div className="flex items-center justify-between">
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md border ${meta.color}`}>
                    {meta.name}
                  </span>
                  {alreadyQuoted ? (
                    <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
                      ✓ Orçamento enviado
                    </span>
                  ) : (
                    <span className="text-[11px] text-slate-400">{req.createdAt}</span>
                  )}
                </div>

                <h3 className="font-extrabold text-sm text-slate-900">{req.title}</h3>
                <p className="text-xs text-slate-600">{req.description}</p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-blue-600" />
                    {req.neighborhood} ({client?.fullName?.split(' ')[0] || 'Cliente'})
                  </span>
                  <span className="font-extrabold text-emerald-700 flex items-center gap-1">
                    Enviar proposta
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

// ============================================================================
// DETALHE DO PROFISSIONAL (PERFIL COMPLETO, AVALIAÇÕES E ORÇAMENTO DIRETO)
// ============================================================================
function ProDetailScreen({ pro, proReviews = [], profilesMap = {}, onBack, onRequestDirectQuote }) {
  const [showDirectForm, setShowDirectForm] = useState(false);
  const [directCategory, setDirectCategory] = useState(pro?.categories?.[0] || 'reparos');
  const [directTitle, setDirectTitle] = useState('');
  const [directDescription, setDirectDescription] = useState('');

  if (!pro) return null;

  const avgFromReviews =
    proReviews.length > 0
      ? proReviews.reduce((acc, r) => acc + Number(r.rating || 5), 0) / proReviews.length
      : pro.ratingAvg || 5.0;

  function handleDirectSubmit(e) {
    e.preventDefault();
    if (!directTitle.trim() || !directDescription.trim()) return;
    onRequestDirectQuote({
      category: directCategory,
      title: `[Direto p/ ${pro.fullName.split(' ')[0]}] ${directTitle.trim()}`,
      description: directDescription.trim(),
    });
    setShowDirectForm(false);
    setDirectTitle('');
    setDirectDescription('');
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        Voltar
      </button>

      <div className="bg-white rounded-3xl p-5 border border-slate-200 shadow-xs space-y-4">
        <div className="flex items-center gap-3.5">
          <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white font-black text-lg flex items-center justify-center shrink-0">
            {pro.fullName
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h2 className="text-base font-extrabold text-slate-900">{pro.fullName}</h2>
              {pro.isVerified && <BadgeCheck className="w-4 h-4 text-blue-600" />}
            </div>
            <p className="text-xs text-slate-500 flex items-center gap-1 mt-0.5">
              <MapPin className="w-3.5 h-3.5" />
              {pro.neighborhood || 'Região atendida'}, {pro.city}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              <span className="inline-flex items-center gap-1 bg-amber-50 text-amber-700 px-2 py-0.5 rounded-full text-xs font-bold border border-amber-200">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                {avgFromReviews.toFixed(1)}
              </span>
              <span className="text-[11px] text-slate-500 font-semibold">
                {pro.completedJobsCount} serviços executados
              </span>
            </div>
          </div>
        </div>

        {pro.categories?.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {pro.categories.map((catId) => {
              const meta = getCategoryMeta(catId);
              return (
                <span
                  key={catId}
                  className={`text-[10px] font-bold px-2.5 py-1 rounded-lg border ${meta.color}`}
                >
                  {meta.name}
                </span>
              );
            })}
          </div>
        )}

        <p className="text-xs text-slate-600 leading-relaxed">{pro.bio}</p>

        {pro.catalog?.length > 0 && (
          <div className="space-y-2">
            <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
              Serviços com preço sugerido
            </h3>
            {pro.catalog.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  setDirectTitle(item.title);
                  setDirectDescription(`Gostaria de solicitar um orçamento direto para: ${item.title}.`);
                  setShowDirectForm(true);
                }}
                className="p-3 rounded-2xl bg-slate-50 border border-slate-200 hover:border-blue-400 transition cursor-pointer flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-xs font-bold text-slate-900">{item.title}</p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    Duração média: {item.duration} • Toque para orçar
                  </p>
                </div>
                <span className="text-sm font-black text-emerald-700 shrink-0">
                  {formatBRL(item.priceCents)}
                </span>
              </div>
            ))}
          </div>
        )}

        {!showDirectForm ? (
          <button
            type="button"
            onClick={() => setShowDirectForm(true)}
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer shadow-sm"
          >
            Fazer orçamento direto com {pro.fullName.split(' ')[0]}
          </button>
        ) : (
          <form
            onSubmit={handleDirectSubmit}
            className="bg-blue-50 border border-blue-200 rounded-2xl p-3.5 space-y-2.5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold text-blue-950">
                Orçamento direto para {pro.fullName.split(' ')[0]}
              </h3>
              <button
                type="button"
                onClick={() => setShowDirectForm(false)}
                className="text-blue-700 hover:text-blue-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <select
              value={directCategory}
              onChange={(e) => setDirectCategory(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-blue-200 bg-white text-xs font-semibold"
            >
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>

            <input
              type="text"
              required
              value={directTitle}
              onChange={(e) => setDirectTitle(e.target.value)}
              placeholder="Ex: Trocar disjuntor ou instalar tomada"
              className="w-full px-3 py-2 rounded-xl border border-blue-200 bg-white text-xs"
            />

            <textarea
              rows={2}
              required
              value={directDescription}
              onChange={(e) => setDirectDescription(e.target.value)}
              placeholder="Explique o que precisa, melhor horário e bairro..."
              className="w-full px-3 py-2 rounded-xl border border-blue-200 bg-white text-xs"
            />

            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
            >
              Enviar pedido direto
            </button>
          </form>
        )}
      </div>

      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold text-slate-900">
            Notas e avaliações ({proReviews.length})
          </h3>
          <span className="text-xs font-bold text-amber-600 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            {avgFromReviews.toFixed(1)} / 5.0
          </span>
        </div>

        {proReviews.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-4">
            Este profissional ainda não recebeu avaliações de clientes.
          </p>
        ) : (
          <div className="space-y-2.5">
            {proReviews.map((rv) => {
              const reviewer = profilesMap[rv.reviewerId];
              return (
                <div
                  key={rv.id}
                  className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-extrabold text-slate-900">
                      {reviewer?.fullName?.split(' ')[0] || 'Cliente verificado'}
                    </span>
                    <div className="flex items-center gap-0.5">
                      {[1, 2, 3, 4, 5].map((s) => (
                        <Star
                          key={s}
                          className={`w-3 h-3 ${
                            s <= rv.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-slate-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  {rv.comment && (
                    <p className="text-xs text-slate-600 leading-snug">{rv.comment}</p>
                  )}
                  <p className="text-[10px] text-slate-400">{rv.createdAt}</p>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================================
// TELA DE MEUS SERVIÇOS (SEPARADA EM SERVIÇOS, PROPOSTAS E HISTÓRICO 24H)
// ============================================================================
function MyOrdersScreen({
  currentUser,
  requests,
  quotes,
  payments,
  profilesMap,
  onSelectRequest,
}) {
  const [activeTab, setActiveTab] = useState('services');
  const [nowTs, setNowTs] = useState(Date.now());

  useEffect(() => {
    const timer = setInterval(() => setNowTs(Date.now()), 60000);
    return () => clearInterval(timer);
  }, []);

  const TWENTY_FOUR_HOURS_MS = 24 * 60 * 60 * 1000;

  const myActiveServices = useMemo(() => {
    return requests.filter(
      (req) =>
        req.clientId === currentUser.id &&
        req.status !== 'completed' &&
        req.status !== 'cancelled'
    );
  }, [requests, currentUser.id]);

  const myActiveProposals = useMemo(() => {
    return requests.filter((req) => {
      const hasMyQuote = quotes.some(
        (q) => q.requestId === req.id && q.proId === currentUser.id
      );
      return (
        hasMyQuote &&
        req.clientId !== currentUser.id &&
        req.status !== 'completed' &&
        req.status !== 'cancelled'
      );
    });
  }, [requests, quotes, currentUser.id]);

  const myHistory24h = useMemo(() => {
    return requests.filter((req) => {
      const isRelated =
        req.clientId === currentUser.id ||
        quotes.some((q) => q.requestId === req.id && q.proId === currentUser.id);
      if (!isRelated) return false;
      if (req.status !== 'completed' && req.status !== 'cancelled') return false;
      const archivedTime = req.archivedAt || nowTs;
      return nowTs - archivedTime < TWENTY_FOUR_HOURS_MS;
    });
  }, [requests, quotes, currentUser.id, nowTs]);

  function getRemainingHoursText(archivedAt) {
    const elapsed = nowTs - (archivedAt || nowTs);
    const remainingMs = Math.max(0, TWENTY_FOUR_HOURS_MS - elapsed);
    const hours = Math.floor(remainingMs / (1000 * 60 * 60));
    const minutes = Math.floor((remainingMs % (1000 * 60 * 60)) / (1000 * 60));
    return `Desaparece em ${hours}h ${minutes}m`;
  }

  const listToShow =
    activeTab === 'services'
      ? myActiveServices
      : activeTab === 'proposals'
      ? myActiveProposals
      : myHistory24h;

  return (
    <div className="space-y-3">
      <div>
        <h2 className="text-base font-extrabold text-slate-900">Meus Serviços e Propostas</h2>
        <p className="text-xs text-slate-500">
          Serviços e propostas separados. Concluídos e removidos ficam no histórico por 24h.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-1.5 bg-slate-200/80 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveTab('services')}
          className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition cursor-pointer ${
            activeTab === 'services'
              ? 'bg-white text-blue-700 shadow-xs'
              : 'text-slate-600'
          }`}
        >
          Serviços ({myActiveServices.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('proposals')}
          className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition cursor-pointer ${
            activeTab === 'proposals'
              ? 'bg-white text-emerald-700 shadow-xs'
              : 'text-slate-600'
          }`}
        >
          Propostas ({myActiveProposals.length})
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`py-2 px-1 rounded-xl text-[11px] font-extrabold transition flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'history'
              ? 'bg-white text-slate-900 shadow-xs'
              : 'text-slate-600'
          }`}
        >
          <History className="w-3 h-3" />
          <span>24h ({myHistory24h.length})</span>
        </button>
      </div>

      {listToShow.length === 0 ? (
        <div className="bg-white rounded-2xl p-6 text-center border border-slate-200">
          <p className="text-sm font-bold text-slate-700">
            {activeTab === 'services'
              ? 'Nenhum serviço ativo como cliente'
              : activeTab === 'proposals'
              ? 'Nenhuma proposta ativa como profissional'
              : 'Histórico das últimas 24h vazio'}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            {activeTab === 'history'
              ? 'Serviços concluídos ou removidos aparecem aqui por 24 horas.'
              : 'Publique uma oferta ou envie um orçamento no mural profissional.'}
          </p>
        </div>
      ) : (
        listToShow.map((req) => {
          const badge = getStatusBadge(req.status);
          const reqQuotes = quotes.filter((q) => q.requestId === req.id);
          const pay = payments.find((p) => p.requestId === req.id);
          const isClient = req.clientId === currentUser.id;
          const client = profilesMap[req.clientId];

          return (
            <div
              key={req.id}
              onClick={() => onSelectRequest(req.id)}
              className="bg-white p-4 rounded-2xl border border-slate-200 hover:border-blue-400 transition cursor-pointer space-y-2.5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.className}`}>
                  {badge.label}
                </span>
                {activeTab === 'history' ? (
                  <span className="text-[10px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                    {getRemainingHoursText(req.archivedAt)}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    {isClient ? 'Meu pedido' : 'Meu orçamento'}
                  </span>
                )}
              </div>

              <h3 className="font-extrabold text-sm text-slate-900">{req.title}</h3>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>
                  {isClient
                    ? `${reqQuotes.length} orçamento(s) recebido(s)`
                    : `Cliente: ${client?.fullName || 'Cliente'}`}
                </span>
                {pay && (
                  <span className="font-extrabold text-blue-700">
                    {formatBRL(pay.amountCents)}
                  </span>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}

// ============================================================================
// DETALHE DO SERVIÇO: ORÇAMENTOS, PAGAMENTO RETIDO, CONCLUSÃO, MEDIAÇÃO E CHAT
// ============================================================================
function RequestDetailScreen({
  request,
  currentUser,
  quotes,
  payment,
  messages,
  tips = [],
  profilesMap,
  onBack,
  onSendQuote,
  onChooseQuoteToPay,
  onProMarkFinished,
  onClientConfirmCompletion,
  onSendTip,
  onOpenDispute,
  onCancelRequest,
  onSendMessage,
}) {
  const [priceInput, setPriceInput] = useState('');
  const [scheduleInput, setScheduleInput] = useState('Hoje à tarde');
  const [quoteMsg, setQuoteMsg] = useState('');

  const [chatText, setChatText] = useState('');
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showDisputeBox, setShowDisputeBox] = useState(false);
  const [disputeText, setDisputeText] = useState('');
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [cancelReasonOption, setCancelReasonOption] = useState('Já resolvi o problema');
  const [cancelReasonCustom, setCancelReasonCustom] = useState('');
  const [tipCustomValue, setTipCustomValue] = useState('');
  const [tipMessage, setTipMessage] = useState('');
  const chatPhotoRef = useRef(null);

  if (!request) return null;

  const isClientOwner = request.clientId === currentUser.id;
  const acceptedQuote = quotes.find((q) => q.id === request.selectedQuoteId);
  const isAssignedPro = acceptedQuote?.proId === currentUser.id;
  const myExistingQuote = quotes.find((q) => q.proId === currentUser.id);
  const badge = getStatusBadge(request.status);

  const parsedPriceCents = Math.round(
    (parseFloat(priceInput.replace(',', '.')) || 0) * 100
  );
  const previewBreakdown = calculateFeeBreakdown(parsedPriceCents, 'pix');

  function handleQuoteSubmit(e) {
    e.preventDefault();
    if (parsedPriceCents < 1000) return;
    onSendQuote(parsedPriceCents, scheduleInput, quoteMsg);
    setPriceInput('');
    setQuoteMsg('');
  }

  function handleChatSubmit(e) {
    e.preventDefault();
    if (!chatText.trim()) return;
    onSendMessage('text', chatText.trim());
    setChatText('');
  }

  function handleShareGPSLocation() {
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          onSendMessage(
            'location',
            `${currentUser.streetAddress || request.neighborhood} (GPS: ${latitude.toFixed(
              4
            )}, ${longitude.toFixed(4)})`,
            { locationData: { lat: latitude, lng: longitude } }
          );
        },
        () => {
          onSendMessage(
            'location',
            `${currentUser.streetAddress || request.neighborhood}, ${request.city}`,
            { locationData: { address: request.neighborhood } }
          );
        }
      );
    } else {
      onSendMessage(
        'location',
        `${currentUser.streetAddress || request.neighborhood}, ${request.city}`
      );
    }
  }

  function handleChatPhoto(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSendMessage('image', 'Foto enviada no chat', { mediaUrl: reader.result });
      }
    };
    reader.readAsDataURL(file);
  }

  return (
    <div className="space-y-4">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 cursor-pointer"
      >
        <ChevronLeft className="w-4 h-4" />
        Voltar
      </button>

      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${badge.className}`}>
            {badge.label}
          </span>
          <span className="text-[11px] text-slate-400">{request.createdAt}</span>
        </div>

        <h2 className="text-base font-extrabold text-slate-900">{request.title}</h2>
        <p className="text-xs text-slate-600 leading-relaxed">{request.description}</p>

        <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
          <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
          <span>
            {request.neighborhood}, {request.city}
          </span>
        </div>

        {(request.photos?.length > 0 || request.illustrationIds?.length > 0) && (
          <div className="grid grid-cols-2 gap-2 pt-1">
            {request.photos?.map((src, i) => (
              <img
                key={i}
                src={src}
                alt="Foto do serviço"
                className="w-full h-24 object-cover rounded-xl border border-slate-200"
              />
            ))}
            {request.illustrationIds?.map((illId) => {
              const ill = PROBLEM_ILLUSTRATIONS.find((i) => i.id === illId);
              if (!ill) return null;
              return (
                <div key={ill.id} className="border border-slate-200 rounded-xl p-1.5 bg-slate-50">
                  {ill.svg}
                  <p className="text-[10px] font-semibold text-slate-700 mt-1">{ill.label}</p>
                </div>
              );
            })}
          </div>
        )}

        {isClientOwner && request.status === 'open' && (
          <div className="pt-2 border-t border-slate-100">
            <button
              type="button"
              onClick={() => setShowCancelModal(true)}
              className="w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Remover esta oferta de serviço</span>
            </button>
          </div>
        )}
      </div>

      {/* Painel do Profissional: Marcar como concluído */}
      {request.status === 'hired' && isAssignedPro && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-3xl p-4 space-y-2.5">
          <p className="text-xs font-extrabold text-emerald-950">
            Já finalizou o serviço no local?
          </p>
          <p className="text-[11px] text-emerald-800">
            Avise o cliente para que ele confirme e libere o pagamento retido.
          </p>
          <button
            type="button"
            onClick={onProMarkFinished}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
          >
            Marcar serviço como concluído
          </button>
        </div>
      )}

      {/* Painel do Cliente: Confirmar conclusão, avaliar ou abrir mediação */}
      {(request.status === 'hired' || request.status === 'awaiting_confirmation') &&
        isClientOwner && (
          <div className="bg-blue-50 border border-blue-200 rounded-3xl p-4 space-y-3">
            <h3 className="text-sm font-extrabold text-blue-950">
              Confirmar conclusão e avaliar
            </h3>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star)}
                  className="p-1 cursor-pointer"
                >
                  <Star
                    className={`w-6 h-6 ${
                      star <= rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                    }`}
                  />
                </button>
              ))}
            </div>
            <input
              type="text"
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder="Deixe um comentário sobre o serviço..."
              className="w-full px-3 py-2 rounded-xl border border-blue-200 bg-white text-xs"
            />
            <button
              type="button"
              onClick={() => onClientConfirmCompletion(rating, reviewComment)}
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
            >
              Confirmar conclusão e liberar pagamento
            </button>

            <button
              type="button"
              onClick={() => setShowDisputeBox((prev) => !prev)}
              className="w-full py-2 rounded-xl bg-white border border-red-200 text-red-700 text-xs font-bold cursor-pointer"
            >
              Relatar problema / abrir mediação
            </button>

            {showDisputeBox && (
              <div className="space-y-2 pt-1">
                <textarea
                  rows={2}
                  value={disputeText}
                  onChange={(e) => setDisputeText(e.target.value)}
                  placeholder="Explique o que aconteceu. O pagamento ficará bloqueado durante a análise."
                  className="w-full px-3 py-2 rounded-xl border border-red-200 bg-white text-xs"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!disputeText.trim()) return;
                    onOpenDispute(disputeText.trim());
                    setShowDisputeBox(false);
                  }}
                  className="w-full py-2.5 rounded-xl bg-red-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  Abrir mediação e bloquear pagamento
                </button>
              </div>
            )}
          </div>
        )}

      {/* Opção de Gorjeta para o Profissional após conclusão */}
      {request.status === 'completed' && acceptedQuote && (
        <div className="bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-3xl p-4 space-y-3 shadow-xs">
          <div className="flex items-center gap-2 text-amber-900">
            <Heart className="w-5 h-5 text-rose-500 fill-rose-500 shrink-0" />
            <div>
              <h3 className="text-sm font-extrabold">Incentive o profissional com uma gorjeta</h3>
              <p className="text-[11px] text-amber-800">
                Gostou do serviço de <strong>{profilesMap[acceptedQuote.proId]?.fullName}</strong>? 100% da gorjeta vai para ele!
              </p>
            </div>
          </div>

          {tips.length > 0 && (
            <div className="space-y-1.5">
              {tips.map((t) => (
                <div
                  key={t.id}
                  className="bg-white/80 border border-amber-200 rounded-xl px-3 py-2 text-xs flex items-center justify-between"
                >
                  <span className="font-semibold text-slate-800 truncate">{t.message}</span>
                  <span className="font-black text-emerald-700 shrink-0">
                    +{formatBRL(t.amountCents)}
                  </span>
                </div>
              ))}
            </div>
          )}

          {isClientOwner && (
            <>
              <div className="grid grid-cols-3 gap-2">
                {[500, 1000, 2000].map((cents) => (
                  <button
                    key={cents}
                    type="button"
                    onClick={() => onSendTip(acceptedQuote.proId, cents, tipMessage)}
                    className="py-2 rounded-xl bg-white hover:bg-amber-100 border border-amber-300 text-amber-900 text-xs font-extrabold cursor-pointer transition"
                  >
                    +{formatBRL(cents)}
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <input
                  type="number"
                  step="1"
                  min="2"
                  value={tipCustomValue}
                  onChange={(e) => setTipCustomValue(e.target.value)}
                  placeholder="Outro valor (R$)"
                  className="w-32 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs"
                />
                <input
                  type="text"
                  value={tipMessage}
                  onChange={(e) => setTipMessage(e.target.value)}
                  placeholder="Mensagem de agradecimento..."
                  className="flex-1 px-3 py-2 rounded-xl border border-amber-300 bg-white text-xs"
                />
              </div>
              <button
                type="button"
                onClick={() => {
                  const cents = Math.round((parseFloat(tipCustomValue.replace(',', '.')) || 0) * 100);
                  if (cents >= 200) {
                    onSendTip(acceptedQuote.proId, cents, tipMessage);
                    setTipCustomValue('');
                    setTipMessage('');
                  }
                }}
                className="w-full py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Enviar gorjeta personalizada
              </button>
            </>
          )}
        </div>
      )}

      {request.status === 'open' && !isClientOwner && !myExistingQuote && (
        <div className="bg-white rounded-3xl p-4 border border-emerald-200 shadow-xs space-y-3">
          <h3 className="text-sm font-extrabold text-slate-900">Enviar meu orçamento</h3>
          <form onSubmit={handleQuoteSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Valor do serviço (R$)
              </label>
              <input
                type="number"
                step="0.01"
                min="10"
                required
                value={priceInput}
                onChange={(e) => setPriceInput(e.target.value)}
                placeholder="Ex: 120.00"
                className="w-full px-3 py-2.5 rounded-xl border border-slate-300 text-sm font-bold"
              />
              {parsedPriceCents >= 1000 && (
                <div className="mt-2 bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 text-[11px] space-y-1">
                  <div className="flex justify-between text-slate-600">
                    <span>Valor do orçamento:</span>
                    <span className="font-bold">{formatBRL(previewBreakdown.serviceCents)}</span>
                  </div>
                  <div className="flex justify-between text-amber-700">
                    <span>Taxa fixa Mão na Massa ({PLATFORM_FEE_PERCENT}%):</span>
                    <span>-{formatBRL(previewBreakdown.platformFeeCents)}</span>
                  </div>
                  <div className="flex justify-between text-emerald-800 font-extrabold border-t border-emerald-200 pt-1">
                    <span>Você recebe líquido na conclusão:</span>
                    <span>{formatBRL(previewBreakdown.proPayoutCents)}</span>
                  </div>
                </div>
              )}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Disponibilidade de horário
              </label>
              <input
                type="text"
                required
                value={scheduleInput}
                onChange={(e) => setScheduleInput(e.target.value)}
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                Mensagem ao cliente
              </label>
              <textarea
                rows={2}
                value={quoteMsg}
                onChange={(e) => setQuoteMsg(e.target.value)}
                placeholder="Explique o que está incluso no seu serviço..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
            >
              Enviar orçamento gratuito
            </button>
          </form>
        </div>
      )}

      <div className="space-y-2.5">
        <h3 className="text-sm font-extrabold text-slate-800">
          Orçamentos ({quotes.length})
        </h3>
        {quotes.length === 0 ? (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 text-xs text-slate-500 text-center">
            Nenhum orçamento enviado ainda. Assim que profissionais da região responderem, eles aparecerão aqui.
          </div>
        ) : (
          quotes.map((q) => {
            const pro = profilesMap[q.proId];
            return (
              <div
                key={q.id}
                className={`bg-white p-4 rounded-2xl border space-y-2.5 ${
                  q.status === 'accepted'
                    ? 'border-blue-500 ring-2 ring-blue-100'
                    : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1">
                      <span className="font-extrabold text-sm text-slate-900">
                        {pro?.fullName || 'Profissional'}
                      </span>
                      <BadgeCheck className="w-4 h-4 text-blue-600" />
                    </div>
                    <p className="text-[11px] text-slate-500 flex items-center gap-1 mt-0.5">
                      <Clock className="w-3 h-3" />
                      {q.proposedSchedule}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-base font-black text-slate-900">
                      {formatBRL(q.priceCents)}
                    </p>
                    {q.status === 'accepted' && (
                      <span className="text-[10px] font-extrabold text-blue-700">
                        ✓ Escolhido
                      </span>
                    )}
                  </div>
                </div>

                {q.message && <p className="text-xs text-slate-600">{q.message}</p>}

                {isClientOwner && request.status === 'open' && (
                  <button
                    type="button"
                    onClick={() => onChooseQuoteToPay(q)}
                    className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>Contratar com pagamento protegido</span>
                  </button>
                )}
              </div>
            );
          })
        )}
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-xs">
        <div className="bg-slate-900 text-white px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <PhoneCall className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-extrabold">Chat do Serviço • Fotos e Localização</span>
          </div>
          <span className="text-[10px] text-slate-400">Seguro</span>
        </div>

        <div className="p-3.5 space-y-2.5 max-h-72 overflow-y-auto bg-slate-50">
          {messages.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-4">
              Combine horário, envie fotos adicionais ou compartilhe a localização exata aqui.
            </p>
          ) : (
            messages.map((m) => {
              const isMine = m.senderId === currentUser.id;
              const sender = profilesMap[m.senderId];
              return (
                <div
                  key={m.id}
                  className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
                >
                  <span className="text-[10px] text-slate-400 mb-0.5 px-1">
                    {sender?.fullName?.split(' ')[0] || 'Usuário'} • {m.createdAt}
                  </span>
                  <div
                    className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-xs ${
                      isMine
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-white text-slate-800 border border-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {m.msgType === 'location' && (
                      <div className="flex items-start gap-1.5 font-semibold">
                        <Navigation className="w-4 h-4 shrink-0 mt-0.5 text-emerald-300" />
                        <span>{m.content}</span>
                      </div>
                    )}
                    {m.msgType === 'image' && m.mediaUrl && (
                      <img
                        src={m.mediaUrl}
                        alt="Anexo no chat"
                        className="rounded-xl max-h-40 object-cover mb-1"
                      />
                    )}
                    {m.msgType === 'text' && <p>{m.content}</p>}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <form
          onSubmit={handleChatSubmit}
          className="p-2.5 bg-white border-t border-slate-200 flex items-center gap-1.5"
        >
          <input
            ref={chatPhotoRef}
            type="file"
            accept="image/*"
            onChange={handleChatPhoto}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => chatPhotoRef.current?.click()}
            title="Enviar foto"
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleShareGPSLocation}
            title="Compartilhar localização GPS"
            className="p-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-700 cursor-pointer"
          >
            <MapPin className="w-4 h-4" />
          </button>
          <input
            type="text"
            value={chatText}
            onChange={(e) => setChatText(e.target.value)}
            placeholder="Escreva uma mensagem..."
            className="flex-1 px-3 py-2 rounded-xl bg-slate-100 text-xs focus:outline-none"
          />
          <button
            type="submit"
            className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white cursor-pointer"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

      {/* Modal de Confirmação para Remover Oferta */}
      {showCancelModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-red-700">
                <Trash2 className="w-5 h-5" />
                <h3 className="text-base font-extrabold">Remover oferta de serviço</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="p-1.5 rounded-full bg-slate-100 text-slate-600 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-slate-600">
              Por que você está removendo esta oferta? Ela irá para o{' '}
              <strong>Histórico (24h)</strong>.
            </p>

            <div className="space-y-2">
              {[
                'Já resolvi o problema',
                'Contratei por fora do aplicativo',
                'Os orçamentos ficaram acima do esperado',
                'Outro motivo',
              ].map((opt) => (
                <label
                  key={opt}
                  className={`flex items-center gap-2.5 p-2.5 rounded-xl border text-xs font-semibold cursor-pointer ${
                    cancelReasonOption === opt
                      ? 'border-red-500 bg-red-50 text-red-900'
                      : 'border-slate-200 bg-white text-slate-700'
                  }`}
                >
                  <input
                    type="radio"
                    name="cancelReason"
                    checked={cancelReasonOption === opt}
                    onChange={() => setCancelReasonOption(opt)}
                    className="accent-red-600"
                  />
                  <span>{opt}</span>
                </label>
              ))}
            </div>

            {cancelReasonOption === 'Outro motivo' && (
              <input
                type="text"
                value={cancelReasonCustom}
                onChange={(e) => setCancelReasonCustom(e.target.value)}
                placeholder="Descreva rapidamente o motivo..."
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            )}

            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowCancelModal(false)}
                className="py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Voltar
              </button>
              <button
                type="button"
                onClick={() => {
                  const finalReason =
                    cancelReasonOption === 'Outro motivo' && cancelReasonCustom.trim()
                      ? cancelReasonCustom.trim()
                      : cancelReasonOption;
                  onCancelRequest(finalReason);
                  setShowCancelModal(false);
                }}
                className="py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Confirmar remoção
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// MODAL DE PAGAMENTO PROTEGIDO
// ============================================================================
function ProtectedCheckoutModal({ quote, pro, onClose, onConfirm }) {
  const [method, setMethod] = useState('pix');
  const breakdown = calculateFeeBreakdown(quote.priceCents, method);

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
      <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-emerald-600" />
            <h3 className="text-base font-extrabold text-slate-900">Pagamento Protegido</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 text-xs text-emerald-900">
          Seu dinheiro fica <strong>retido com segurança</strong> pelo Mão na Massa e só é transferido para{' '}
          <strong>{pro?.fullName}</strong> depois que você confirmar a conclusão do serviço.
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3 text-[11px] text-amber-950 leading-relaxed space-y-1">
          <p className="font-extrabold flex items-center gap-1.5 text-amber-900">
            <ShieldCheck className="w-4 h-4 text-amber-600 shrink-0" />
            <span>Aviso importante sobre pagamento e serviço</span>
          </p>
          <p>
            Todo o procedimento de pagamento é processado pelo <strong>Mercado Pago</strong>, um ambiente super seguro.
          </p>
          <p>
            O <strong>Mão na Massa</strong> não se responsabiliza pela execução do serviço prestado: o aplicativo apenas indica o profissional, que recebe avaliações de outros usuários.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setMethod('pix')}
            className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
              method === 'pix'
                ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                : 'border-slate-200 bg-white'
            }`}
          >
            <div className="flex items-center justify-between">
              <QrCode className="w-5 h-5 text-blue-600" />
              <span className="text-[10px] font-extrabold bg-emerald-100 text-emerald-800 px-1.5 py-0.5 rounded">
                Recomendado
              </span>
            </div>
            <p className="text-xs font-extrabold text-slate-900 mt-2">Pix Instantâneo</p>
            <p className="text-[10px] text-slate-500">Tarifa +0,99% repassada</p>
          </button>

          <button
            type="button"
            onClick={() => setMethod('card')}
            className={`p-3 rounded-2xl border text-left transition cursor-pointer ${
              method === 'card'
                ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-200'
                : 'border-slate-200 bg-white'
            }`}
          >
            <CreditCard className="w-5 h-5 text-indigo-600" />
            <p className="text-xs font-extrabold text-slate-900 mt-2">Cartão de Crédito</p>
            <p className="text-[10px] text-slate-500">Tarifa +4,99% repassada</p>
          </button>
        </div>

        <div className="bg-slate-50 rounded-2xl p-3.5 border border-slate-200 text-xs space-y-1.5">
          <div className="flex justify-between text-slate-600">
            <span>Valor do serviço:</span>
            <span className="font-bold">{formatBRL(breakdown.serviceCents)}</span>
          </div>
          <div className="flex justify-between text-slate-500">
            <span>
              Tarifa processamento ({method === 'pix' ? 'Pix 0,99%' : 'Cartão 4,99%'}):
            </span>
            <span>+{formatBRL(breakdown.gatewayFeeCents)}</span>
          </div>
          <div className="flex justify-between text-slate-900 font-black text-sm border-t border-slate-200 pt-2">
            <span>Total a pagar:</span>
            <span>{formatBRL(breakdown.totalClientCents)}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onConfirm(method)}
          className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm shadow-md cursor-pointer"
        >
          Pagar {formatBRL(breakdown.totalClientCents)} com proteção
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL DE POLÍTICA DE PRIVACIDADE E TERMOS DE USO (LGPD / LOJAS)
// ============================================================================
function PrivacyPolicyModal({ onClose }) {
  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
      <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-3 max-h-[85vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-extrabold text-slate-900">
              Privacidade e Termos (LGPD)
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="text-xs text-slate-600 space-y-2.5 leading-relaxed">
          <p>
            <strong>1. Coleta de Dados:</strong> O aplicativo <strong>Mão na Massa</strong> coleta
            apenas as informações necessárias para conectar clientes e profissionais com segurança:
            nome, CPF, telefone/WhatsApp, e-mail, endereço/CEP, fotos dos serviços e localização
            GPS (quando autorizada no chat).
          </p>
          <p>
            <strong>2. Segurança e Pagamentos:</strong> Os pagamentos são processados em ambiente
            protegido pelo Mercado Pago. A taxa fixa da plataforma é de <strong>5%</strong>,
            descontada apenas quando o serviço é concluído.
          </p>
          <p>
            <strong>3. Exclusão de Conta (LGPD):</strong> Você pode solicitar a exclusão e
            desativação dos seus dados a qualquer momento diretamente na aba{' '}
            <strong>Perfil → Excluir minha conta</strong>.
          </p>
          <p>
            <strong>4. Verificação de Identidade:</strong> Os documentos (RG/CNH) enviados são
            usados exclusivamente para validação de segurança da conta.
          </p>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
        >
          Entendi
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL DE CADASTRO ÚNICO E LOGIN
// ============================================================================
function AuthRegistrationModal({
  onClose,
  onRegister,
  onLogin,
  onForgotPassword,
  onGoogleSignIn,
  onOpenPrivacy,
}) {
  const [mode, setMode] = useState('register');
  const [fullName, setFullName] = useState('');
  const [cpf, setCpf] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [cep, setCep] = useState('');
  const [city, setCity] = useState('Brasília');
  const [neighborhood, setNeighborhood] = useState('');
  const [streetAddress, setStreetAddress] = useState('');
  const [isProEnabled, setIsProEnabled] = useState(false);
  const [categories, setCategories] = useState(['reparos']);
  const [bio, setBio] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formFeedback, setFormFeedback] = useState('');

  function toggleCat(catId) {
    setCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setFormFeedback('');
    setIsSubmitting(true);

    try {
      if (mode === 'forgot') {
        await onForgotPassword(email);
        setMode('login');
      } else if (mode === 'login') {
        await onLogin(email, password);
      } else {
        await onRegister({
          fullName,
          cpf,
          birthDate,
          phone,
          email,
          password,
          cep,
          city,
          neighborhood,
          streetAddress,
          isProEnabled,
          categories,
          bio,
        });
      }
    } catch (err) {
      setFormFeedback(err.message || 'Erro ao processar solicitação.');
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-2 overflow-y-auto">
      <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl my-auto max-h-[92vh] overflow-y-auto">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-blue-600" />
            <h3 className="text-base font-extrabold text-slate-900">
              {mode === 'register' ? 'Cadastro Único Verificado' : 'Entrar na sua conta'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-xl mt-3">
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setFormFeedback('');
            }}
            className={`py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              mode === 'register' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Criar cadastro
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setFormFeedback('');
            }}
            className={`py-2 rounded-lg text-xs font-extrabold transition cursor-pointer ${
              mode === 'login' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Já tenho conta
          </button>
        </div>

        <button
          type="button"
          onClick={onGoogleSignIn}
          className="mt-3 w-full py-2.5 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 text-xs font-bold flex items-center justify-center gap-2.5 shadow-xs transition cursor-pointer"
        >
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
            <path
              fill="#4285F4"
              d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
            />
            <path
              fill="#34A853"
              d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
            />
            <path
              fill="#FBBC05"
              d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
            />
            <path
              fill="#EA4335"
              d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
            />
          </svg>
          <span>Continuar com o Google</span>
        </button>

        <div className="flex items-center gap-2 my-3">
          <div className="h-px bg-slate-200 flex-1" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">ou com e-mail</span>
          <div className="h-px bg-slate-200 flex-1" />
        </div>

        {formFeedback && (
          <div className="mt-3 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>{formFeedback}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Nome completo (conforme documento)
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Ex: João da Silva Santos"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">CPF</label>
                  <input
                    type="text"
                    required
                    value={cpf}
                    onChange={(e) => setCpf(e.target.value)}
                    placeholder="000.000.000-00"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">
                    Data de nascimento
                  </label>
                  <input
                    type="date"
                    required
                    value={birthDate}
                    onChange={(e) => setBirthDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Celular / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(61) 99999-0000"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>
            </>
          )}

          <div>
            <label className="block text-[11px] font-bold text-slate-700 mb-1">E-mail</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="seuemail@exemplo.com"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>

          {mode !== 'forgot' && (
            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-[11px] font-bold text-slate-700">
                  Senha (mínimo 6 caracteres)
                </label>
                {mode === 'login' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('forgot');
                      setFormFeedback('');
                    }}
                    className="text-[11px] font-bold text-blue-600 hover:underline cursor-pointer"
                  >
                    Esqueci minha senha
                  </button>
                )}
              </div>
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••"
                className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
              />
            </div>
          )}

          {mode === 'register' && (
            <>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">CEP</label>
                  <input
                    type="text"
                    required
                    value={cep}
                    onChange={(e) => setCep(e.target.value)}
                    placeholder="70000-000"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Cidade</label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Bairro / Região
                </label>
                <input
                  type="text"
                  required
                  value={neighborhood}
                  onChange={(e) => setNeighborhood(e.target.value)}
                  placeholder="Ex: Asa Norte"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-700 mb-1">
                  Endereço completo (protegido até o fechamento)
                </label>
                <input
                  type="text"
                  required
                  value={streetAddress}
                  onChange={(e) => setStreetAddress(e.target.value)}
                  placeholder="Quadra, bloco, rua e número"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
                />
              </div>

              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3 space-y-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isProEnabled}
                    onChange={(e) => setIsProEnabled(e.target.checked)}
                    className="rounded text-emerald-600"
                  />
                  <span className="text-xs font-extrabold text-emerald-950">
                    Também quero prestar serviços (taxa 5% fixa)
                  </span>
                </label>

                {isProEnabled && (
                  <div className="space-y-2 pt-1">
                    <div className="flex flex-wrap gap-1.5">
                      {CATEGORIES.map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCat(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[10px] font-bold border cursor-pointer ${
                            categories.includes(cat.id)
                              ? 'bg-emerald-600 text-white border-emerald-600'
                              : 'bg-white text-slate-700 border-slate-200'
                          }`}
                        >
                          {cat.name}
                        </button>
                      ))}
                    </div>
                    <input
                      type="text"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="Resumo da sua experiência profissional..."
                      className="w-full px-2.5 py-1.5 rounded-lg border border-emerald-300 bg-white text-xs"
                    />
                  </div>
                )}
              </div>
            </>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-extrabold text-sm shadow-md cursor-pointer"
          >
            {isSubmitting
              ? 'Processando...'
              : mode === 'forgot'
              ? 'Enviar link de recuperação'
              : mode === 'register'
              ? 'Concluir cadastro verificado'
              : 'Entrar no Mão na Massa'}
          </button>

          <p className="text-[10px] text-center text-slate-500">
            Ao continuar, você concorda com a nossa{' '}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-blue-600 font-bold hover:underline cursor-pointer"
            >
              Política de Privacidade e Termos (LGPD)
            </button>
            .
          </p>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// TELA DE PERFIL (COM LGPD, POLÍTICA DE PRIVACIDADE E EXCLUSÃO DE CONTA)
// ============================================================================
function ProfileScreen({
  user,
  isGuestPreview,
  platformFeePercent,
  onUpdateProfile,
  onChangePassword,
  onDeleteAccount,
  onOpenPrivacy,
  onOpenRegister,
  onLogout,
}) {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [cpf, setCpf] = useState(user.cpf === 'Pendente' ? '' : user.cpf || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [cep, setCep] = useState(user.cep || '');
  const [city, setCity] = useState(user.city || '');
  const [neighborhood, setNeighborhood] = useState(user.neighborhood || '');
  const [streetAddress, setStreetAddress] = useState(user.streetAddress || '');
  const [bio, setBio] = useState(user.bio || '');
  const [isProEnabled, setIsProEnabled] = useState(Boolean(user.isProEnabled));
  const [categories, setCategories] = useState(user.categories || []);
  const [catalog, setCatalog] = useState(user.catalog || []);
  const [idDocPhoto, setIdDocPhoto] = useState(user.idDocPhoto || null);
  const [isAiBioLoading, setIsAiBioLoading] = useState(false);

  const [newItemTitle, setNewItemTitle] = useState('');
  const [newItemPrice, setNewItemPrice] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwdFeedback, setPwdFeedback] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const docInputRef = useRef(null);

  const needsGoogleCompletion =
    !isGuestPreview && (!user.cpf || user.cpf === 'Pendente' || !user.phone || !user.neighborhood);

  useEffect(() => {
    setFullName(user.fullName || '');
    setCpf(user.cpf === 'Pendente' ? '' : user.cpf || '');
    setPhone(user.phone || '');
    setCep(user.cep || '');
    setCity(user.city || '');
    setNeighborhood(user.neighborhood || '');
    setStreetAddress(user.streetAddress || '');
    setBio(user.bio || '');
    setIsProEnabled(Boolean(user.isProEnabled));
    setCategories(user.categories || []);
    setCatalog(user.catalog || []);
    setIdDocPhoto(user.idDocPhoto || null);
  }, [user]);

  if (isGuestPreview) {
    return (
      <div className="space-y-4">
        <div className="bg-gradient-to-br from-blue-700 to-indigo-700 text-white rounded-3xl p-5 shadow-md space-y-3">
          <h2 className="text-lg font-black leading-tight">
            Sua conta única no Mão na Massa
          </h2>
          <p className="text-xs text-blue-100 leading-relaxed">
            Cadastre-se uma única vez para contratar profissionais verificados ou oferecer seus
            serviços com pagamento protegido e taxa fixa de {platformFeePercent}%.
          </p>
          <button
            type="button"
            onClick={onOpenRegister}
            className="w-full py-3 rounded-2xl bg-white text-blue-700 text-xs font-extrabold cursor-pointer"
          >
            Criar conta ou Entrar
          </button>
        </div>

        <button
          type="button"
          onClick={onOpenPrivacy}
          className="w-full py-3 rounded-2xl bg-white border border-slate-200 text-xs font-bold text-slate-700 flex items-center justify-center gap-2 cursor-pointer"
        >
          <FileText className="w-4 h-4 text-blue-600" />
          <span>Política de Privacidade e Termos (LGPD)</span>
        </button>
      </div>
    );
  }

  async function handleGenerateProBioWithAI() {
    setIsAiBioLoading(true);
    const catNames = categories.map((c) => getCategoryMeta(c).name).join(', ') || 'Reparos Gerais';
    const prompt = `Escreva uma apresentação profissional curta, confiável e vendedora (máximo 2 frases) em português do Brasil para o perfil de um prestador de serviços no app Mão na Massa.
Nome: ${fullName || 'Profissional'}
Cidade/Bairro: ${neighborhood || city || 'Brasília'}
Áreas de atuação: ${catNames}
Responda apenas com a apresentação.`;

    const fallback = `Profissional dedicado em ${catNames}, atendendo ${neighborhood || city || 'sua região'} com pontualidade, capricho e preço justo. Solicite seu orçamento sem compromisso!`;
    const generated = await generateAIHelperText(prompt, fallback);
    setBio(generated);
    setIsAiBioLoading(false);
  }

  function handleDocUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setIdDocPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  function toggleCategory(catId) {
    setCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  }

  function handleAddCatalogItem() {
    const cents = Math.round((parseFloat(newItemPrice.replace(',', '.')) || 0) * 100);
    if (!newItemTitle.trim() || cents < 1000) return;
    const updated = [
      ...catalog,
      { id: 'cat-' + Date.now(), title: newItemTitle.trim(), priceCents: cents, duration: '1h' },
    ];
    setCatalog(updated);
    setNewItemTitle('');
    setNewItemPrice('');
  }

  function handleSaveAll(e) {
    e.preventDefault();
    const newVerificationStatus = user.isVerified
      ? 'verified'
      : idDocPhoto
      ? 'pending'
      : 'unverified';

    onUpdateProfile({
      fullName,
      cpf: cpf.trim() || 'Pendente',
      phone: phone.trim(),
      cep: cep.trim(),
      city,
      neighborhood,
      streetAddress: streetAddress.trim(),
      bio,
      isProEnabled,
      verificationStatus: newVerificationStatus,
      idDocPhoto,
      categories,
      catalog,
    });
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs flex items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center">
            {user.fullName
              .split(' ')
              .slice(0, 2)
              .map((n) => n[0])
              .join('')}
          </div>
          <div>
            <div className="flex items-center gap-1">
              <h2 className="text-sm font-extrabold text-slate-900">{user.fullName}</h2>
              {user.isVerified && <BadgeCheck className="w-4 h-4 text-blue-600" />}
            </div>
            <p className="text-[11px] text-slate-500">
              CPF: {user.cpf || 'Pendente'} {user.phone ? `• ${user.phone}` : ''}
            </p>
            <span
              className={`inline-block mt-1 text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                user.isVerified
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : user.verificationStatus === 'pending'
                  ? 'bg-blue-50 text-blue-700 border-blue-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              {user.isVerified
                ? '✓ Identidade verificada'
                : user.verificationStatus === 'pending'
                ? '⏳ Documento em análise'
                : '⚠ Complete seus dados e envie RG/CNH'}
            </span>
          </div>
        </div>
      </div>

      {needsGoogleCompletion && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 text-xs text-amber-900">
          <p className="font-extrabold">Complete seu cadastro (Login com Google)</p>
          <p className="text-[11px] text-amber-800 mt-0.5">
            Preencha seu CPF, WhatsApp, endereço e anexe uma foto do seu <strong>RG ou CNH</strong> para solicitar a verificação do perfil.
          </p>
        </div>
      )}

      <form
        onSubmit={handleSaveAll}
        className="bg-white rounded-3xl p-4 border border-slate-200 shadow-xs space-y-3.5"
      >
        <h3 className="text-sm font-extrabold text-slate-900">Meus dados e verificação</h3>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Nome completo</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">CPF</label>
            <input
              type="text"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              placeholder="000.000.000-00"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Celular / WhatsApp</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="(61) 99999-0000"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">CEP</label>
            <input
              type="text"
              value={cep}
              onChange={(e) => setCep(e.target.value)}
              placeholder="70000-000"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div className="col-span-2">
            <label className="block text-xs font-bold text-slate-700 mb-1">Cidade</label>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Bairro</label>
            <input
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">Endereço completo</label>
            <input
              type="text"
              value={streetAddress}
              onChange={(e) => setStreetAddress(e.target.value)}
              placeholder="Quadra, bloco, nº"
              className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
            />
          </div>
        </div>

        <div className="bg-blue-50/70 border border-blue-200 rounded-2xl p-3 space-y-2">
          <p className="text-xs font-extrabold text-blue-950 flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-blue-600" />
            <span>Documento de Identidade (RG ou CNH)</span>
          </p>
          <p className="text-[11px] text-blue-800">
            Envie uma foto nítida do seu RG ou CNH para validação de segurança da conta.
          </p>
          <input
            ref={docInputRef}
            type="file"
            accept="image/*"
            onChange={handleDocUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => docInputRef.current?.click()}
            className="w-full py-2.5 rounded-xl bg-white hover:bg-blue-50 border border-blue-300 text-blue-700 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Camera className="w-4 h-4" />
            <span>{idDocPhoto ? 'Trocar foto do RG / CNH' : 'Anexar foto do RG ou CNH'}</span>
          </button>
          {idDocPhoto && (
            <div className="relative rounded-xl overflow-hidden border border-blue-200 h-28 bg-white">
              <img src={idDocPhoto} alt="Documento" className="w-full h-full object-contain" />
              <span className="absolute bottom-1.5 right-1.5 bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                Em análise
              </span>
            </div>
          )}
        </div>

        <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-3.5 space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-extrabold text-emerald-950">Modo Profissional</p>
              <p className="text-[11px] text-emerald-800">
                Receber ofertas e enviar orçamentos (taxa {platformFeePercent}% fixa)
              </p>
            </div>
            <input
              type="checkbox"
              checked={isProEnabled}
              onChange={(e) => setIsProEnabled(e.target.checked)}
              className="w-5 h-5 accent-emerald-600 cursor-pointer"
            />
          </div>

          {isProEnabled && (
            <>
              <div>
                <label className="block text-[11px] font-bold text-emerald-950 mb-1.5">
                  Áreas em que você trabalha:
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => toggleCategory(cat.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border cursor-pointer ${
                        categories.includes(cat.id)
                          ? 'bg-emerald-600 text-white border-emerald-600'
                          : 'bg-white text-slate-700 border-slate-200'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-bold text-emerald-950">
                    Apresentação profissional
                  </label>
                  <button
                    type="button"
                    disabled={isAiBioLoading}
                    onClick={handleGenerateProBioWithAI}
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-purple-100 hover:bg-purple-200 disabled:opacity-50 text-purple-800 text-[10px] font-extrabold cursor-pointer"
                  >
                    <Sparkles className="w-3 h-3" />
                    <span>{isAiBioLoading ? 'Gerando...' : 'Gerar com IA'}</span>
                  </button>
                </div>
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white text-xs"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-[11px] font-bold text-emerald-950">
                  Minha tabela rápida de serviços (opcional):
                </label>
                {catalog.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between bg-white px-3 py-2 rounded-xl border border-emerald-200 text-xs"
                  >
                    <span className="truncate max-w-[65%] font-medium">{item.title}</span>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-emerald-700">
                        {formatBRL(item.priceCents)}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setCatalog((prev) => prev.filter((c) => c.id !== item.id))
                        }
                        className="text-slate-400 hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}

                <div className="flex gap-1.5">
                  <input
                    type="text"
                    value={newItemTitle}
                    onChange={(e) => setNewItemTitle(e.target.value)}
                    placeholder="Ex: Troca de chuveiro"
                    className="flex-1 px-2.5 py-2 rounded-xl border border-emerald-300 bg-white text-xs"
                  />
                  <input
                    type="number"
                    value={newItemPrice}
                    onChange={(e) => setNewItemPrice(e.target.value)}
                    placeholder="R$"
                    className="w-20 px-2.5 py-2 rounded-xl border border-emerald-300 bg-white text-xs"
                  />
                  <button
                    type="button"
                    onClick={handleAddCatalogItem}
                    className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Conexão Mercado Pago (Split Automático 95% / 5%) */}
              <div className="pt-2 border-t border-emerald-200 space-y-2">
                <p className="text-[11px] font-bold text-emerald-950">
                  Recebimento automático (Mercado Pago):
                </p>
                {user.mpConnected ? (
                  <div className="flex items-center justify-between bg-white px-3 py-2.5 rounded-xl border border-emerald-300 text-xs">
                    <span className="font-extrabold text-emerald-700 flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      Mercado Pago conectado
                    </span>
                    <span className="text-[10px] font-bold text-slate-500">95% automático</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      const redirectUri = encodeURIComponent(
                        `${SUPABASE_URL}/functions/v1/clever-function`
                      );
                      const authUrl = `https://auth.mercadopago.com.br/authorization?client_id=${MP_CLIENT_ID}&response_type=code&platform_id=mp&state=${user.id}&redirect_uri=${redirectUri}`;
                      window.location.href = authUrl;
                    }}
                    className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-extrabold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Conectar minha conta Mercado Pago</span>
                  </button>
                )}
              </div>
            </>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
        >
          Salvar alterações do perfil
        </button>
      </form>

      {/* Segurança: Alterar Senha */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-blue-600" />
          <h3 className="text-sm font-extrabold text-slate-900">Segurança da conta</h3>
        </div>
        <p className="text-[11px] text-slate-500">
          Deseja trocar sua senha de acesso? Digite a nova senha abaixo:
        </p>
        {pwdFeedback && (
          <p className="text-xs font-bold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2">
            {pwdFeedback}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Nova senha"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirmar senha"
            className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs"
          />
        </div>
        <button
          type="button"
          onClick={async () => {
            setPwdFeedback('');
            if (newPassword.length < 6) {
              setPwdFeedback('A senha deve ter pelo menos 6 caracteres.');
              return;
            }
            if (newPassword !== confirmPassword) {
              setPwdFeedback('As senhas não coincidem.');
              return;
            }
            try {
              await onChangePassword(newPassword);
              setNewPassword('');
              setConfirmPassword('');
            } catch (err) {
              setPwdFeedback(err.message || 'Erro ao alterar senha.');
            }
          }}
          className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer"
        >
          Alterar minha senha
        </button>
      </div>

      {/* Privacidade, Trocar de Conta, Sair e Excluir Conta (LGPD / Lojas) */}
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <button
          type="button"
          onClick={onOpenPrivacy}
          className="w-full py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <FileText className="w-3.5 h-3.5 text-blue-600" />
          <span>Política de Privacidade e Termos (LGPD)</span>
        </button>

        <button
          type="button"
          onClick={onOpenRegister}
          className="w-full py-2.5 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Trocar de conta ou criar novo cadastro</span>
        </button>

        <button
          type="button"
          onClick={onLogout}
          className="w-full py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-extrabold text-slate-800 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sair da conta</span>
        </button>

        <button
          type="button"
          onClick={() => setShowDeleteConfirm(true)}
          className="w-full py-2.5 rounded-xl bg-red-50 hover:bg-red-100 border border-red-200 text-xs font-extrabold text-red-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Trash2 className="w-3.5 h-3.5" />
          <span>Excluir minha conta (LGPD)</span>
        </button>
      </div>

      {/* Modal de Confirmação de Exclusão de Conta */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 z-50 bg-slate-900/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-3">
          <div className="bg-white w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-3">
            <h3 className="text-base font-extrabold text-red-700">
              Excluir minha conta?
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              Esta ação desativará seu perfil imediatamente e você deixará de aparecer nas buscas,
              conforme as regras da <strong>LGPD</strong>, <strong>Google Play</strong> e{' '}
              <strong>App Store</strong>.
            </p>
            <div className="grid grid-cols-2 gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowDeleteConfirm(false)}
                className="py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowDeleteConfirm(false);
                  onDeleteAccount();
                }}
                className="py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-extrabold cursor-pointer"
              >
                Confirmar exclusão
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
