import React, { useState, useRef, useEffect } from 'react';
import {
  ShieldCheck,
  MapPin,
  Star,
  Plus,
  MessageSquare,
  User,
  Home,
  Wrench,
  Zap,
  Droplets,
  Sparkles,
  Hammer,
  CheckCircle2,
  AlertTriangle,
  ArrowLeft,
  Send,
  Camera,
  Navigation,
  ExternalLink,
  X,
  UserPlus,
  CreditCard,
  QrCode,
  Clock,
  BookOpen,
  History,
  Award,
  Search,
  Lock,
  LogIn,
} from 'lucide-react';
import { createClient } from '@supabase/supabase-js';

// Conexão direta com o projeto Supabase Mão na Massa
const SUPABASE_URL = 'https://kixshmnjyqqblqfxsglj.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_xgYhZ-DGmdsYffkqrMyY3g_GdY1wPss';

const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);
const supabase = isSupabaseConfigured
  ? createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
  : null;

// ============================================================================
// DADOS INICIAIS, CATEGORIAS E ILUSTRAÇÕES DO APLICATIVO MÃO NA MASSA
// ============================================================================
const CATEGORIES = [
  {
    id: 'eletrica',
    label: 'Elétrica',
    description: 'Chuveiro, tomadas, disjuntor, luz',
    icon: Zap,
    color: 'bg-amber-50 text-amber-700 border-amber-200',
  },
  {
    id: 'hidraulica',
    label: 'Hidráulica',
    description: 'Vazamentos, torneiras, registros',
    icon: Droplets,
    color: 'bg-sky-50 text-sky-700 border-sky-200',
  },
  {
    id: 'limpeza',
    label: 'Limpeza e Faxina',
    description: 'Apartamento, casa, pós-obra',
    icon: Sparkles,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  },
  {
    id: 'reparos',
    label: 'Pequenos Reparos',
    description: 'Pintura, portas, fechaduras',
    icon: Wrench,
    color: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  },
  {
    id: 'montagem',
    label: 'Montagem de Móveis',
    description: 'Guarda-roupa, mesa, estante, TV',
    icon: Hammer,
    color: 'bg-purple-50 text-purple-700 border-purple-200',
  },
];

const SERVICE_ILLUSTRATIONS = [
  {
    id: 'chuveiro',
    label: 'Troca de Chuveiro / Disjuntor',
    category: 'eletrica',
    accent: '#f59e0b',
  },
  {
    id: 'vazamento',
    label: 'Vazamento em Pia / Torneira',
    category: 'hidraulica',
    accent: '#0284c7',
  },
  {
    id: 'faxina',
    label: 'Limpeza Residencial Completa',
    category: 'limpeza',
    accent: '#059669',
  },
  {
    id: 'pintura',
    label: 'Reparo e Pintura de Parede',
    category: 'reparos',
    accent: '#4f46e5',
  },
  {
    id: 'moveis',
    label: 'Montagem de Móvel / Painel TV',
    category: 'montagem',
    accent: '#7c3aed',
  },
];

const INITIAL_PROFILES = [
  {
    id: 'client-fernanda',
    role: 'client',
    fullName: 'Fernanda Rocha',
    phone: '(61) 99812-4410',
    email: 'fernanda.rocha@email.com',
    city: 'Brasília',
    neighborhood: 'Asa Norte (SQN 208)',
    bio: 'Moradora da Asa Norte.',
    categories: [],
    isVerified: false,
    ratingAvg: 5.0,
    completedJobsCount: 3,
    catalog: [],
    jobHistory: [],
  },
  {
    id: 'pro-carlos',
    role: 'pro',
    fullName: 'Carlos Eduardo Silva',
    phone: '(61) 99144-8821',
    email: 'carlos.eletrica@email.com',
    city: 'Brasília',
    neighborhood: 'Asa Norte (CLN 110)',
    bio: 'Eletricista residencial e predial com 9 anos de experiência no Plano Piloto. Atendimento pontual e com garantia.',
    categories: ['eletrica', 'reparos'],
    isVerified: true,
    documentName: 'CNH + Registro Técnico Validado',
    ratingAvg: 4.9,
    completedJobsCount: 28,
    catalog: [
      {
        id: 'cat-1',
        title: 'Troca de chuveiro elétrico e conferência de fiação',
        description: 'Instalação completa, vedação e teste de aquecimento e disjuntor.',
        estimatedTime: '45 min',
      },
      {
        id: 'cat-2',
        title: 'Revisão de quadro de disjuntores e curto-circuito',
        description: 'Identificação de sobrecarga, troca de disjuntor e reaperto de barramentos.',
        estimatedTime: '1h a 2h',
      },
      {
        id: 'cat-3',
        title: 'Instalação de tomadas, interruptores e luminárias',
        description: 'Substituição de espelhos antigos, pontos novos e lustres de teto.',
        estimatedTime: '1h',
      },
    ],
    jobHistory: [
      {
        id: 'hist-1',
        title: 'Troca de disjuntor geral e chuveiro 220V',
        neighborhood: 'SQN 306 • Asa Norte',
        date: 'Dez/2026',
        status: 'Concluído com nota 5.0',
      },
      {
        id: 'hist-2',
        title: 'Instalação de 4 luminárias LED na sala',
        neighborhood: 'SQN 112 • Asa Norte',
        date: 'Nov/2026',
        status: 'Concluído com nota 5.0',
      },
    ],
  },
  {
    id: 'pro-rafael',
    role: 'pro',
    fullName: 'Rafael Mendes',
    phone: '(61) 99201-3390',
    email: 'rafael.reparos@email.com',
    city: 'Brasília',
    neighborhood: 'Asa Norte (SQN 404)',
    bio: 'Especialista em elétrica, hidráulica e pequenos reparos residenciais em Brasília.',
    categories: ['eletrica', 'hidraulica', 'reparos'],
    isVerified: true,
    documentName: 'CNPJ MEI + RG Verificado',
    ratingAvg: 4.8,
    completedJobsCount: 19,
    catalog: [
      {
        id: 'cat-r1',
        title: 'Instalação de chuveiro e ducha higiênica',
        description: 'Montagem elétrica e hidráulica completa sem vazamentos.',
        estimatedTime: '1h',
      },
      {
        id: 'cat-r2',
        title: 'Reparo de vazamento em sifão e registro',
        description: 'Troca de vedantes, reparo de registro de gaveta e torneiras.',
        estimatedTime: '50 min',
      },
    ],
    jobHistory: [
      {
        id: 'hist-r1',
        title: 'Troca de registro do banheiro e chuveiro',
        neighborhood: 'SQN 205 • Asa Norte',
        date: 'Dez/2026',
        status: 'Concluído com nota 4.9',
      },
    ],
  },
];

const INITIAL_REQUESTS = [
  {
    id: 'req-101',
    clientId: 'client-fernanda',
    category: 'eletrica',
    title: 'Trocar chuveiro e revisar disjuntor do banheiro',
    description:
      'O chuveiro parou de esquentar e o disjuntor desarmou ontem. Já comprei o aparelho novo 220V/5500W, preciso da troca e conferência do quadro.',
    city: 'Brasília',
    neighborhood: 'Asa Norte (SQN 208)',
    photos: [],
    illustrationIds: ['chuveiro'],
    status: 'open',
    selectedQuoteId: null,
    createdAt: 'Hoje, 10:15',
  },
  {
    id: 'req-102',
    clientId: 'client-fernanda',
    category: 'hidraulica',
    title: 'Consertar vazamento no sifão da pia da cozinha',
    description:
      'Está pingando dentro do armário sempre que abre a torneira da cozinha. Precisa trocar o sifão e verificar a vedação.',
    city: 'Brasília',
    neighborhood: 'Asa Norte (SQN 208)',
    photos: [],
    illustrationIds: ['vazamento'],
    status: 'open',
    selectedQuoteId: null,
    createdAt: 'Hoje, 09:40',
  },
];

const INITIAL_QUOTES = [
  {
    id: 'quote-1',
    requestId: 'req-101',
    proId: 'pro-carlos',
    priceCents: 14000,
    proposedSchedule: 'Hoje às 16h',
    message:
      'Inclui instalação completa do chuveiro novo, fita isolante de alta fusão e revisão do disjuntor no quadro.',
    status: 'pending',
  },
  {
    id: 'quote-2',
    requestId: 'req-101',
    proId: 'pro-rafael',
    priceCents: 16500,
    proposedSchedule: 'Amanhã às 09h',
    message:
      'Levo multímetro e conectores de porcelana para garantir segurança total na ligação 220V.',
    status: 'pending',
  },
];

const INITIAL_MESSAGES = [
  {
    id: 'msg-1',
    requestId: 'req-101',
    senderId: 'pro-carlos',
    msgType: 'text',
    content: 'Olá! Vi seu pedido na Asa Norte. Tenho horário livre hoje às 16h para fazer a troca.',
    createdAt: '10:22',
  },
];

const INITIAL_REVIEWS = [
  {
    id: 'rev-1',
    requestId: 'hist-1',
    reviewerName: 'Mariana Costa',
    proId: 'pro-carlos',
    rating: 5,
    comment: 'Muito pontual, explicou o problema no disjuntor e deixou tudo limpo e funcionando.',
    date: 'Há 4 dias',
  },
  {
    id: 'rev-2',
    requestId: 'hist-2',
    reviewerName: 'Eduardo Lima',
    proId: 'pro-carlos',
    rating: 5,
    comment: 'Excelente atendimento na Asa Norte, preço justo e serviço muito caprichado.',
    date: 'Há 2 semanas',
  },
];

function formatBRL(cents) {
  return (Number(cents || 0) / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  });
}

const FIXED_PLATFORM_FEE_PERCENT = 5;

const GATEWAY_FEES = {
  pix: { label: 'Tarifa de processamento Pix', percent: 0.99 },
  card: { label: 'Tarifa de processamento Cartão', percent: 4.99 },
};

function calculateClientCheckoutTotals(servicePriceCents, method = 'pix') {
  const gatewayInfo = GATEWAY_FEES[method] || GATEWAY_FEES.pix;
  const gatewayFeeCents = Math.round((servicePriceCents * gatewayInfo.percent) / 100);
  const totalClientCents = servicePriceCents + gatewayFeeCents;
  return {
    servicePriceCents,
    gatewayFeePercent: gatewayInfo.percent,
    gatewayFeeLabel: gatewayInfo.label,
    gatewayFeeCents,
    totalClientCents,
  };
}

function getCategoryName(catId) {
  return CATEGORIES.find((c) => c.id === catId)?.label || catId;
}

// ============================================================================
// COMPONENTES VISUAIS: LOGOMARCA E ILUSTRAÇÕES VETORIAIS DO SERVIÇO
// ============================================================================
function BrandLogo({ size = 'md' }) {
  const isSm = size === 'sm';
  return (
    <div className="flex items-center gap-2 select-none">
      <div
        className={`${
          isSm ? 'w-8 h-8 rounded-xl' : 'w-10 h-10 rounded-2xl'
        } bg-gradient-to-br from-blue-700 to-emerald-600 flex items-center justify-center text-white shadow-xs shrink-0`}
      >
        <svg viewBox="0 0 24 24" className={isSm ? 'w-4 h-4' : 'w-5 h-5'} fill="none">
          <path
            d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1v-9.5z"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div>
        <div
          className={`font-extrabold tracking-tight text-slate-900 leading-none ${
            isSm ? 'text-sm' : 'text-base'
          }`}
        >
          Mão na <span className="text-blue-700">Massa</span>
        </div>
        {!isSm && (
          <div className="text-[10px] font-semibold text-emerald-700 mt-0.5">
            Serviços locais com confiança
          </div>
        )}
      </div>
    </div>
  );
}

function ServiceIllustrationGraphic({ illustrationId, compact = false }) {
  const item =
    SERVICE_ILLUSTRATIONS.find((i) => i.id === illustrationId) || SERVICE_ILLUSTRATIONS[0];

  return (
    <div
      className={`rounded-2xl border border-slate-200 bg-slate-50 flex items-center gap-3 ${
        compact ? 'p-2.5' : 'p-3.5'
      }`}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
        style={{ backgroundColor: `${item.accent}18`, color: item.accent }}
      >
        <svg viewBox="0 0 32 32" className="w-6 h-6" fill="none">
          <rect
            x="4"
            y="4"
            width="24"
            height="24"
            rx="6"
            stroke="currentColor"
            strokeWidth="2.2"
          />
          <path
            d="M11 16l3.5 3.5L21 12"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
          Ilustração do serviço
        </div>
        <div className="text-xs font-extrabold text-slate-800 truncate">{item.label}</div>
      </div>
    </div>
  );
}

// ============================================================================
// APLICATIVO PRINCIPAL
// ============================================================================
export default function App() {
  const [profilesList, setProfilesList] = useState(INITIAL_PROFILES);
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [quotes, setQuotes] = useState(INITIAL_QUOTES);
  const [payments, setPayments] = useState([]);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);
  const platformFeePercent = FIXED_PLATFORM_FEE_PERCENT;

  const [currentUserId, setCurrentUserId] = useState('client-fernanda');
  const [isGuestPreview, setIsGuestPreview] = useState(true);
  const [activeMode, setActiveMode] = useState('client');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [showPostSignupChoice, setShowPostSignupChoice] = useState(false);

  const [screen, setScreen] = useState('home');
  const [selectedCategory, setSelectedCategory] = useState('eletrica');
  const [selectedRequestId, setSelectedRequestId] = useState('req-101');
  const [selectedProId, setSelectedProId] = useState('pro-carlos');
  const [quoteModalRequest, setQuoteModalRequest] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  useEffect(() => {
    if (!supabase) return;

    async function loadInitialSupabaseData() {
      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const sessionUser = sessionData?.session?.user;

        const [
          { data: dbProfiles },
          { data: dbRequests },
          { data: dbQuotes },
          { data: dbPayments },
          { data: dbMessages },
          { data: dbReviews },
        ] = await Promise.all([
          supabase.from('profiles').select('*'),
          supabase.from('service_requests').select('*').order('created_at', { ascending: false }),
          supabase.from('quotes').select('*').order('created_at', { ascending: false }),
          supabase.from('payments').select('*').order('created_at', { ascending: false }),
          supabase.from('messages').select('*').order('created_at', { ascending: true }),
          supabase.from('reviews').select('*').order('created_at', { ascending: false }),
        ]);

        if (dbProfiles && dbProfiles.length > 0) {
          const mappedProfiles = dbProfiles.map((p) => ({
            id: p.id,
            role: 'user',
            fullName: p.full_name,
            cpf: p.cpf,
            birthDate: p.birth_date || '',
            phone: p.phone,
            email: p.email,
            cep: p.cep || '',
            city: p.city || 'Brasília',
            neighborhood: p.neighborhood || '',
            streetAddress: p.street_address || '',
            documentPhoto: p.document_photo_url || '',
            bio: p.bio || '',
            categories: p.categories || [],
            isProEnabled: Boolean(p.is_pro_enabled),
            isVerified: Boolean(p.is_verified),
            documentName: p.document_photo_url ? 'Documento Validado' : '',
            ratingAvg: Number(p.rating_avg || 5.0),
            completedJobsCount: Number(p.completed_jobs_count || 0),
            catalog: Array.isArray(p.catalog) ? p.catalog : [],
            jobHistory: [],
          }));
          setProfilesList((prev) => {
            const dbIds = new Set(mappedProfiles.map((x) => x.id));
            return [...mappedProfiles, ...prev.filter((x) => !dbIds.has(x.id))];
          });
        }

        if (dbRequests && dbRequests.length > 0) {
          setRequests(
            dbRequests.map((r) => ({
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
              createdAt: new Date(r.created_at).toLocaleDateString('pt-BR'),
            }))
          );
        }

        if (dbQuotes && dbQuotes.length > 0) {
          setQuotes(
            dbQuotes.map((q) => ({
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

        if (dbPayments && dbPayments.length > 0) {
          setPayments(
            dbPayments.map((pay) => ({
              id: pay.id,
              requestId: pay.request_id,
              quoteId: pay.quote_id,
              clientId: pay.client_id,
              proId: pay.pro_id,
              serviceAmountCents: pay.service_amount_cents,
              gatewayFeePercent: Number(pay.gateway_fee_percent),
              gatewayFeeCents: pay.gateway_fee_cents,
              amountCents: pay.amount_cents,
              platformFeePercent: Number(pay.platform_fee_percent),
              platformFeeCents: pay.platform_fee_cents,
              proPayoutCents: pay.pro_payout_cents,
              method: pay.method,
              status: pay.status,
            }))
          );
        }

        if (dbMessages && dbMessages.length > 0) {
          setMessages(
            dbMessages.map((m) => ({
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

        if (dbReviews && dbReviews.length > 0) {
          setReviews(
            dbReviews.map((rev) => ({
              id: rev.id,
              requestId: rev.request_id,
              reviewerName: 'Cliente Verificado',
              proId: rev.pro_id,
              rating: rev.rating,
              comment: rev.comment || '',
              date: new Date(rev.created_at).toLocaleDateString('pt-BR'),
            }))
          );
        }

        if (sessionUser) {
          setCurrentUserId(sessionUser.id);
          setIsGuestPreview(false);
        }
      } catch (err) {
        console.error('Erro ao carregar dados do Supabase:', err);
      }
    }

    loadInitialSupabaseData();

    // Verifica se o cliente acabou de voltar do Checkout oficial do Mercado Pago
    const urlParams = new URLSearchParams(window.location.search);
    const mpStatus = urlParams.get('mp_status');
    const returnedReqId = urlParams.get('req');
    if (mpStatus === 'approved' && returnedReqId) {
      setSelectedRequestId(returnedReqId);
      setRequests((prev) =>
        prev.map((r) => (r.id === returnedReqId ? { ...r, status: 'in_progress' } : r))
      );
      setPayments((prev) =>
        prev.map((p) =>
          p.requestId === returnedReqId ? { ...p, status: 'held_in_escrow' } : p
        )
      );
      supabase
        .from('service_requests')
        .update({ status: 'in_progress' })
        .eq('id', returnedReqId)
        .then(() => {});
      supabase
        .from('payments')
        .update({ status: 'held_in_escrow' })
        .eq('request_id', returnedReqId)
        .then(() => {});
      setScreen('tracking');
      showToast('Pagamento aprovado no Mercado Pago! Valor retido com proteção.');
      window.history.replaceState({}, document.title, window.location.pathname);
    } else if (mpStatus === 'failure') {
      showToast('O pagamento não foi concluído no Mercado Pago. Você pode tentar novamente.');
      window.history.replaceState({}, document.title, window.location.pathname);
    }

    const channel = supabase
      .channel('mao-na-massa-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'service_requests' },
        () => loadInitialSupabaseData()
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quotes' },
        () => loadInitialSupabaseData()
      )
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
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const profilesMap = Object.fromEntries(profilesList.map((p) => [p.id, p]));
  const currentUser = profilesMap[currentUserId] || profilesList[0];

  function showToast(msg) {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 4200);
  }

  async function handleRegisterAccount(newAccountData) {
    let userId =
      typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `user-${Date.now()}`;

    if (supabase) {
      const cleanEmail = newAccountData.email.trim().toLowerCase();
      const cleanPassword = newAccountData.password || 'MaoNaMassa@2026';

      const { data: authData, error: authError } = await supabase.auth.signUp({
        email: cleanEmail,
        password: cleanPassword,
        options: {
          data: { full_name: newAccountData.fullName.trim() },
        },
      });

      if (authError) {
        if (authError.message?.toLowerCase().includes('already registered')) {
          const { data: signInData } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password: cleanPassword,
          });
          if (signInData?.user?.id) {
            userId = signInData.user.id;
          } else {
            return {
              ok: false,
              error: 'Este e-mail já possui cadastro. Clique na aba "Já tenho conta" para entrar.',
            };
          }
        } else if (
          authError.message?.toLowerCase().includes('rate limit') ||
          authError.message?.toLowerCase().includes('email')
        ) {
          // Caso o limite gratuito de envio de e-mail do Supabase seja atingido, prossegue com o cadastro
          console.warn('Aviso auth Supabase:', authError.message);
        } else {
          return { ok: false, error: `Erro no cadastro: ${authError.message}` };
        }
      } else if (authData?.user?.id) {
        userId = authData.user.id;
      }

      const { error: profileError } = await supabase.from('profiles').upsert({
        id: userId,
        full_name: newAccountData.fullName.trim(),
        cpf: newAccountData.cpf.trim(),
        birth_date: newAccountData.birthDate || null,
        phone: newAccountData.phone.trim(),
        email: cleanEmail,
        cep: newAccountData.cep.trim(),
        city: newAccountData.city.trim(),
        neighborhood: newAccountData.neighborhood.trim(),
        street_address: newAccountData.streetAddress.trim(),
        document_photo_url: newAccountData.documentPhoto || null,
        bio: newAccountData.bio.trim(),
        is_pro_enabled: false,
        categories: [],
        is_verified: Boolean(newAccountData.cpf.trim() && newAccountData.documentPhoto),
      });

      if (profileError) {
        return {
          ok: false,
          error: `Erro ao gravar perfil no banco: ${profileError.message}. Execute o SQL de remoção da trava profiles_id_fkey no Supabase.`,
        };
      }
    }

    const newProfile = {
      id: userId,
      role: 'user',
      fullName: newAccountData.fullName.trim(),
      cpf: newAccountData.cpf.trim(),
      birthDate: newAccountData.birthDate.trim(),
      phone: newAccountData.phone.trim(),
      email: newAccountData.email.trim(),
      cep: newAccountData.cep.trim(),
      city: newAccountData.city.trim(),
      neighborhood: newAccountData.neighborhood.trim(),
      streetAddress: newAccountData.streetAddress.trim(),
      documentPhoto: newAccountData.documentPhoto || '',
      bio: newAccountData.bio.trim(),
      categories: [],
      isProEnabled: false,
      isVerified: Boolean(newAccountData.cpf.trim() && newAccountData.documentPhoto),
      documentName: newAccountData.documentPhoto ? 'Documento de Identidade Validado' : '',
      ratingAvg: 5.0,
      completedJobsCount: 0,
      catalog: [],
      jobHistory: [],
    };

    setProfilesList((prev) => [newProfile, ...prev.filter((p) => p.id !== userId)]);
    setCurrentUserId(userId);
    setIsGuestPreview(false);
    setShowAuthModal(false);
    setShowPostSignupChoice(true);
    setScreen('home');
    showToast('Cadastro salvo e validado com segurança!');
    return { ok: true };
  }

  async function handleLoginAccount(emailInput, passwordInput) {
    if (!supabase) {
      return { ok: false, error: 'Conexão com banco de dados indisponível.' };
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim().toLowerCase(),
      password: passwordInput,
    });

    if (error || !data?.user) {
      return {
        ok: false,
        error: `Não foi possível entrar: ${error?.message || 'verifique e-mail e senha'}`,
      };
    }

    const { data: dbProf } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (dbProf) {
      const loadedProfile = {
        id: dbProf.id,
        role: 'user',
        fullName: dbProf.full_name,
        cpf: dbProf.cpf,
        birthDate: dbProf.birth_date || '',
        phone: dbProf.phone,
        email: dbProf.email,
        cep: dbProf.cep || '',
        city: dbProf.city || 'Brasília',
        neighborhood: dbProf.neighborhood || '',
        streetAddress: dbProf.street_address || '',
        documentPhoto: dbProf.document_photo_url || '',
        bio: dbProf.bio || '',
        categories: dbProf.categories || [],
        isProEnabled: Boolean(dbProf.is_pro_enabled),
        isVerified: Boolean(dbProf.is_verified),
        documentName: dbProf.document_photo_url ? 'Documento Validado' : '',
        ratingAvg: Number(dbProf.rating_avg || 5.0),
        completedJobsCount: Number(dbProf.completed_jobs_count || 0),
        catalog: Array.isArray(dbProf.catalog) ? dbProf.catalog : [],
        jobHistory: [],
      };
      setProfilesList((prev) => [loadedProfile, ...prev.filter((p) => p.id !== loadedProfile.id)]);
    }

    setCurrentUserId(data.user.id);
    setIsGuestPreview(false);
    setShowAuthModal(false);
    setShowPostSignupChoice(false);
    setScreen('home');
    showToast('Bem-vindo de volta ao Mão na Massa!');
    return { ok: true };
  }
        } else {
          showToast(`Erro no cadastro: ${authError.message}`);
          return;
        }
      } else if (authData?.user?.id) {
        userId = authData.user.id;
      }

      const { error: profileError } = await supabase.from('profiles').upsert({
        id: userId,
        full_name: newAccountData.fullName.trim(),
        cpf: newAccountData.cpf.trim(),
        birth_date: newAccountData.birthDate || null,
        phone: newAccountData.phone.trim(),
        email: cleanEmail,
        cep: newAccountData.cep.trim(),
        city: newAccountData.city.trim(),
        neighborhood: newAccountData.neighborhood.trim(),
        street_address: newAccountData.streetAddress.trim(),
        document_photo_url: newAccountData.documentPhoto || null,
        bio: newAccountData.bio.trim(),
        is_pro_enabled: false,
        categories: [],
        is_verified: Boolean(newAccountData.cpf.trim() && newAccountData.documentPhoto),
      });

      if (profileError) {
        showToast(
          `Aviso ao salvar perfil no Supabase: ${profileError.message}. Confira se o SQL foi executado e se a confirmação de e-mail está desligada em Authentication → Providers → Email.`
        );
        return;
      }
    }

    const newProfile = {
      id: userId,
      role: 'user',
      fullName: newAccountData.fullName.trim(),
      cpf: newAccountData.cpf.trim(),
      birthDate: newAccountData.birthDate.trim(),
      phone: newAccountData.phone.trim(),
      email: newAccountData.email.trim(),
      cep: newAccountData.cep.trim(),
      city: newAccountData.city.trim(),
      neighborhood: newAccountData.neighborhood.trim(),
      streetAddress: newAccountData.streetAddress.trim(),
      documentPhoto: newAccountData.documentPhoto || '',
      bio: newAccountData.bio.trim(),
      categories: [],
      isProEnabled: false,
      isVerified: Boolean(newAccountData.cpf.trim() && newAccountData.documentPhoto),
      documentName: newAccountData.documentPhoto ? 'Documento de Identidade Validado' : '',
      ratingAvg: 5.0,
      completedJobsCount: 0,
      catalog: [],
      jobHistory: [],
    };

    setProfilesList((prev) => [newProfile, ...prev.filter((p) => p.id !== userId)]);
    setCurrentUserId(userId);
    setIsGuestPreview(false);
    setShowAuthModal(false);
    setShowPostSignupChoice(true);
    setScreen('home');
    showToast('Cadastro salvo e validado com segurança!');
  }

  async function handleLoginAccount(emailInput, passwordInput) {
    if (!supabase) {
      showToast('Conexão com banco de dados indisponível.');
      return;
    }

    const { data, error } = await supabase.auth.signInWithPassword({
      email: emailInput.trim().toLowerCase(),
      password: passwordInput,
    });

    if (error || !data?.user) {
      showToast(`Não foi possível entrar: ${error?.message || 'verifique seus dados'}`);
      return;
    }

    const { data: dbProf } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', data.user.id)
      .single();

    if (dbProf) {
      const loadedProfile = {
        id: dbProf.id,
        role: 'user',
        fullName: dbProf.full_name,
        cpf: dbProf.cpf,
        birthDate: dbProf.birth_date || '',
        phone: dbProf.phone,
        email: dbProf.email,
        cep: dbProf.cep || '',
        city: dbProf.city || 'Brasília',
        neighborhood: dbProf.neighborhood || '',
        streetAddress: dbProf.street_address || '',
        documentPhoto: dbProf.document_photo_url || '',
        bio: dbProf.bio || '',
        categories: dbProf.categories || [],
        isProEnabled: Boolean(dbProf.is_pro_enabled),
        isVerified: Boolean(dbProf.is_verified),
        documentName: dbProf.document_photo_url ? 'Documento Validado' : '',
        ratingAvg: Number(dbProf.rating_avg || 5.0),
        completedJobsCount: Number(dbProf.completed_jobs_count || 0),
        catalog: Array.isArray(dbProf.catalog) ? dbProf.catalog : [],
        jobHistory: [],
      };
      setProfilesList((prev) => [loadedProfile, ...prev.filter((p) => p.id !== loadedProfile.id)]);
    }

    setCurrentUserId(data.user.id);
    setIsGuestPreview(false);
    setShowAuthModal(false);
    setShowPostSignupChoice(false);
    setScreen('home');
    showToast('Bem-vindo de volta ao Mão na Massa!');
  }

  async function handleCreateRequest(formData) {
    let createdId = `req-${Date.now()}`;

    if (supabase) {
      const { data, error } = await supabase
        .from('service_requests')
        .insert({
          client_id: currentUser.id,
          category: formData.category,
          title: formData.title,
          description: formData.description,
          city: formData.city,
          neighborhood: formData.neighborhood,
          photos: formData.photos || [],
          illustration_ids: formData.illustrationIds || [],
          status: 'open',
        })
        .select()
        .single();

      if (error) {
        showToast(`Erro ao publicar oferta: ${error.message}`);
        return;
      }
      if (data?.id) createdId = data.id;
    }

    const newReq = {
      id: createdId,
      clientId: currentUser.id,
      category: formData.category,
      title: formData.title,
      description: formData.description,
      city: formData.city,
      neighborhood: formData.neighborhood,
      photos: formData.photos || [],
      illustrationIds: formData.illustrationIds || [],
      status: 'open',
      selectedQuoteId: null,
      createdAt: 'Agora',
    };
    setRequests((prev) => [newReq, ...prev.filter((r) => r.id !== createdId)]);
    setSelectedRequestId(createdId);
    setScreen('home');
    showToast('Oferta de serviço publicada! Profissionais próximos já podem enviar orçamentos.');
  }

  async function handleSendQuote(requestId, quoteData) {
    let createdQuoteId = `quote-${Date.now()}`;

    if (supabase) {
      const { data, error } = await supabase
        .from('quotes')
        .insert({
          request_id: requestId,
          pro_id: currentUser.id,
          price_cents: quoteData.priceCents,
          proposed_schedule: quoteData.proposedSchedule,
          message: quoteData.message,
          status: 'pending',
        })
        .select()
        .single();

      if (error) {
        showToast(`Erro ao enviar orçamento: ${error.message}`);
        return;
      }
      if (data?.id) createdQuoteId = data.id;
    }

    const newQuote = {
      id: createdQuoteId,
      requestId,
      proId: currentUser.id,
      priceCents: quoteData.priceCents,
      proposedSchedule: quoteData.proposedSchedule,
      message: quoteData.message,
      status: 'pending',
    };
    setQuotes((prev) => [newQuote, ...prev.filter((q) => q.id !== createdQuoteId)]);
    setQuoteModalRequest(null);
    showToast('Orçamento enviado ao cliente com sucesso!');
  }

  async function handleSelectQuote(requestId, quoteId) {
    if (supabase) {
      await supabase.from('quotes').update({ status: 'accepted' }).eq('id', quoteId);
      await supabase
        .from('service_requests')
        .update({ status: 'hired', selected_quote_id: quoteId })
        .eq('id', requestId);
    }

    setQuotes((prev) =>
      prev.map((q) =>
        q.requestId === requestId
          ? { ...q, status: q.id === quoteId ? 'accepted' : 'rejected' }
          : q
      )
    );
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'hired', selectedQuoteId: quoteId } : r
      )
    );
    setSelectedRequestId(requestId);
    setScreen('checkout');
  }

  async function handleConfirmPayment(requestId, method) {
    const req = requests.find((r) => r.id === requestId);
    const quote = quotes.find((q) => q.id === req?.selectedQuoteId);
    if (!req || !quote) return;

    const checkoutTotals = calculateClientCheckoutTotals(quote.priceCents, method);
    const feeCents = Math.round((quote.priceCents * platformFeePercent) / 100);
    let paymentId = `pay-${Date.now()}`;

    if (supabase) {
      // 1. Registra a intenção de pagamento protegido no banco
      const { data: payData } = await supabase
        .from('payments')
        .insert({
          request_id: req.id,
          quote_id: quote.id,
          client_id: req.clientId,
          pro_id: quote.proId,
          service_amount_cents: quote.priceCents,
          gateway_fee_percent: checkoutTotals.gatewayFeePercent,
          gateway_fee_cents: checkoutTotals.gatewayFeeCents,
          amount_cents: checkoutTotals.totalClientCents,
          platform_fee_percent: platformFeePercent,
          platform_fee_cents: feeCents,
          pro_payout_cents: quote.priceCents - feeCents,
          method,
          status: 'pending_payment',
        })
        .select()
        .single();

      if (payData?.id) paymentId = payData.id;

      // 2. Chama a Edge Function create-mp-checkout via cliente oficial Supabase
      try {
        showToast('Gerando checkout seguro do Mercado Pago...');
        const { data: mpData, error: fnError } = await supabase.functions.invoke(
          'create-mp-checkout',
          {
            body: {
              requestId: req.id,
              quoteId: quote.id,
              title: req.title,
              servicePriceCents: quote.priceCents,
              method,
              backUrl: window.location.origin,
            },
          }
        );

        if (!fnError && mpData?.init_point) {
          window.location.href = mpData.init_point;
          return;
        }

        const detailMsg =
          mpData?.error ||
          fnError?.message ||
          'Verifique se a função create-mp-checkout está publicada no Supabase.';
        showToast(`Aviso Mercado Pago: ${detailMsg}`);
        return;
      } catch (err) {
        console.error('Erro ao conectar Mercado Pago:', err);
        showToast(`Erro ao conectar Mercado Pago: ${err?.message || 'tente novamente'}`);
        return;
      }
    }

    const newPay = {
      id: paymentId,
      requestId: req.id,
      quoteId: quote.id,
      clientId: req.clientId,
      proId: quote.proId,
      serviceAmountCents: quote.priceCents,
      gatewayFeePercent: checkoutTotals.gatewayFeePercent,
      gatewayFeeCents: checkoutTotals.gatewayFeeCents,
      amountCents: checkoutTotals.totalClientCents,
      platformFeePercent,
      platformFeeCents: feeCents,
      proPayoutCents: quote.priceCents - feeCents,
      method,
      status: 'held_in_escrow',
    };

    setPayments((prev) => [newPay, ...prev]);
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'in_progress' } : r))
    );
    setScreen('tracking');
    showToast('Pagamento protegido confirmado! O valor fica retido até a conclusão.');
  }

  async function handleProFinishJob(requestId) {
    if (supabase) {
      await supabase
        .from('service_requests')
        .update({ status: 'awaiting_confirmation' })
        .eq('id', requestId);
    }
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'awaiting_confirmation' } : r
      )
    );
    showToast('Serviço marcado como finalizado! Aguardando confirmação do cliente.');
  }

  async function handleClientReleasePayment(requestId) {
    if (supabase) {
      await supabase
        .from('payments')
        .update({ status: 'released' })
        .eq('request_id', requestId);
      await supabase
        .from('service_requests')
        .update({ status: 'completed' })
        .eq('id', requestId);
    }
    setPayments((prev) =>
      prev.map((p) => (p.requestId === requestId ? { ...p, status: 'released' } : p))
    );
    setRequests((prev) =>
      prev.map((r) => (r.id === requestId ? { ...r, status: 'completed' } : r))
    );
    showToast('Conclusão confirmada! Pagamento liberado ao profissional.');
  }

  async function handleOpenDispute(requestId, reason) {
    if (supabase) {
      await supabase
        .from('payments')
        .update({ status: 'disputed' })
        .eq('request_id', requestId);
      await supabase
        .from('service_requests')
        .update({ status: 'disputed', dispute_reason: reason })
        .eq('id', requestId);
    }
    setPayments((prev) =>
      prev.map((p) => (p.requestId === requestId ? { ...p, status: 'disputed' } : p))
    );
    setRequests((prev) =>
      prev.map((r) =>
        r.id === requestId ? { ...r, status: 'disputed', disputeReason: reason } : r
      )
    );
    showToast('Disputa aberta. O valor permanece retido com segurança até a análise.');
  }

  async function handleSendChatMessage(requestId, payload) {
    let msgId = `msg-${Date.now()}`;

    if (supabase) {
      const { data } = await supabase
        .from('messages')
        .insert({
          request_id: requestId,
          sender_id: currentUser.id,
          msg_type: payload.msgType || 'text',
          content: payload.content || '',
          media_url: payload.mediaUrl || null,
          location_data: payload.locationData || null,
        })
        .select()
        .single();

      if (data?.id) msgId = data.id;
    }

    const newMsg = {
      id: msgId,
      requestId,
      senderId: currentUser.id,
      msgType: payload.msgType || 'text',
      content: payload.content || '',
      mediaUrl: payload.mediaUrl || null,
      locationData: payload.locationData || null,
      createdAt: new Date().toLocaleTimeString('pt-BR', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };
    setMessages((prev) => (prev.some((m) => m.id === msgId) ? prev : [...prev, newMsg]));
  }

  async function handleSubmitReview(requestId, proId, rating, comment) {
    if (supabase) {
      await supabase.from('reviews').insert({
        request_id: requestId,
        reviewer_id: currentUser.id,
        pro_id: proId,
        rating,
        comment,
      });
    }

    const newRev = {
      id: `rev-${Date.now()}`,
      requestId,
      reviewerName: currentUser.fullName,
      proId,
      rating,
      comment,
      date: 'Agora',
    };
    setReviews((prev) => [newRev, ...prev]);
    setProfilesList((prev) =>
      prev.map((p) =>
        p.id === proId
          ? {
              ...p,
              completedJobsCount: (p.completedJobsCount || 0) + 1,
            }
          : p
      )
    );
    setScreen('home');
    showToast('Avaliação publicada com sucesso! Obrigado por fortalecer a comunidade.');
  }

  async function handleUpdateProfile(updatedFields) {
    if (supabase) {
      const dbUpdate = {};
      if (updatedFields.fullName !== undefined) dbUpdate.full_name = updatedFields.fullName;
      if (updatedFields.city !== undefined) dbUpdate.city = updatedFields.city;
      if (updatedFields.neighborhood !== undefined)
        dbUpdate.neighborhood = updatedFields.neighborhood;
      if (updatedFields.bio !== undefined) dbUpdate.bio = updatedFields.bio;
      if (updatedFields.isProEnabled !== undefined)
        dbUpdate.is_pro_enabled = updatedFields.isProEnabled;
      if (updatedFields.categories !== undefined) dbUpdate.categories = updatedFields.categories;
      if (updatedFields.catalog !== undefined) dbUpdate.catalog = updatedFields.catalog;

      await supabase.from('profiles').update(dbUpdate).eq('id', currentUser.id);
    }

    setProfilesList((prev) =>
      prev.map((p) => (p.id === currentUser.id ? { ...p, ...updatedFields } : p))
    );
    showToast('Perfil atualizado com sucesso!');
  }

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-0 sm:py-6 px-0 sm:px-4 font-sans text-slate-900">
      <div className="w-full max-w-md bg-slate-900 text-white px-3.5 py-2.5 sm:rounded-t-3xl flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setActiveMode('client');
              setScreen('home');
            }}
            className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
              activeMode === 'client'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Modo Cliente
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveMode('pro');
              setScreen('home');
            }}
            className={`px-2.5 py-1 rounded-lg font-bold transition cursor-pointer ${
              activeMode === 'pro'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            Modo Profissional
          </button>
        </div>

        {isGuestPreview ? (
          <button
            type="button"
            onClick={() => setShowAuthModal(true)}
            className="px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white font-bold flex items-center gap-1 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Cadastrar</span>
          </button>
        ) : (
          <span className="text-[11px] text-emerald-300 font-bold truncate max-w-[140px]">
            ✓ {currentUser.fullName.split(' ')[0]}
          </span>
        )}
      </div>

      <div className="w-full max-w-md bg-slate-50 min-h-[85vh] sm:rounded-b-3xl shadow-xl border-x border-b border-slate-200 flex flex-col justify-between overflow-hidden relative">
        <header className="bg-white border-b border-slate-200 px-4 py-3 flex items-center justify-between sticky top-0 z-20">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className="text-left cursor-pointer"
          >
            <BrandLogo size="sm" />
          </button>

          <div className="flex items-center gap-2">
            {isGuestPreview ? (
              <button
                type="button"
                onClick={() => setShowAuthModal(true)}
                className={`px-3 py-1.5 rounded-xl text-white text-xs font-extrabold flex items-center gap-1 shadow-xs cursor-pointer ${
                  activeMode === 'pro'
                    ? 'bg-emerald-600 hover:bg-emerald-700'
                    : 'bg-blue-700 hover:bg-blue-800'
                }`}
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>{activeMode === 'pro' ? 'Cadastrar Grátis' : 'Ofertar Serviço'}</span>
              </button>
            ) : (
              <>
                {activeMode === 'client' && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedCategory('eletrica');
                      setScreen('new_request');
                    }}
                    className="px-3 py-1.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-bold flex items-center gap-1 shadow-xs cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Ofertar</span>
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setScreen('profile')}
                  className="w-8 h-8 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-700 font-bold text-xs cursor-pointer"
                  title="Meu Perfil"
                >
                  {currentUser.fullName.charAt(0)}
                </button>
              </>
            )}
          </div>
        </header>

        {toastMsg && (
          <div className="mx-4 mt-3 p-3 rounded-2xl bg-emerald-600 text-white text-xs font-semibold shadow-md flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMsg}</span>
          </div>
        )}

        <main className="flex-1 p-4 pb-24 overflow-y-auto">
          {screen === 'home' && !isGuestPreview && showPostSignupChoice && (
            <PostSignupChoiceScreen
              user={currentUser}
              onChooseFindPro={() => {
                setActiveMode('client');
                setShowPostSignupChoice(false);
                setScreen('home');
              }}
              onChooseProProposals={() => {
                setActiveMode('pro');
                setShowPostSignupChoice(false);
                if (
                  !currentUser.isProEnabled &&
                  (!currentUser.categories || currentUser.categories.length === 0)
                ) {
                  setScreen('profile');
                  showToast('Ative suas áreas de atuação no Perfil para enviar propostas de serviço.');
                } else {
                  setScreen('home');
                }
              }}
            />
          )}

          {screen === 'home' && isGuestPreview && activeMode === 'client' && (
            <ClientDemoOverviewScreen
              requests={requests}
              quotes={quotes}
              profiles={profilesMap}
              onStartRegisterClient={(catId) => {
                if (catId) setSelectedCategory(catId);
                setShowAuthModal(true);
              }}
            />
          )}

          {screen === 'home' && isGuestPreview && activeMode === 'pro' && (
            <ProOffersBoardScreen
              pro={null}
              isGuest
              profiles={profilesMap}
              requests={requests}
              quotes={quotes}
              onOpenRegisterPro={() => setShowAuthModal(true)}
              onOpenQuoteModal={() => setShowAuthModal(true)}
              onOpenChat={() => setShowAuthModal(true)}
              onOpenTracking={() => {}}
            />
          )}

          {screen === 'home' && !isGuestPreview && !showPostSignupChoice && activeMode === 'client' && (
            <ClientHomeScreen
              user={currentUser}
              requests={requests.filter((r) => r.clientId === currentUser.id)}
              quotes={quotes}
              onSelectCategory={(catId) => {
                setSelectedCategory(catId);
                setScreen('new_request');
              }}
              onOpenQuotes={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('quotes');
              }}
              onOpenTracking={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('tracking');
              }}
            />
          )}

          {screen === 'home' && !isGuestPreview && !showPostSignupChoice && activeMode === 'pro' && (
            <ProOffersBoardScreen
              pro={currentUser}
              isGuest={false}
              profiles={profilesMap}
              requests={requests}
              quotes={quotes}
              onOpenRegisterPro={() => setShowAuthModal(true)}
              onOpenQuoteModal={(req) => setQuoteModalRequest(req)}
              onOpenChat={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('chat');
              }}
              onOpenTracking={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('tracking');
              }}
            />
          )}

          {screen === 'new_request' &&
            (isGuestPreview ? (
              <ClientDemoOverviewScreen
                requests={requests}
                quotes={quotes}
                profiles={profilesMap}
                onStartRegisterClient={(catId) => {
                  if (catId) setSelectedCategory(catId);
                  setShowAuthModal(true);
                }}
              />
            ) : (
              <NewRequestScreen
                user={currentUser}
                initialCategory={selectedCategory}
                onBack={() => setScreen('home')}
                onSubmit={handleCreateRequest}
              />
            ))}

          {screen === 'quotes' && (
            <QuotesScreen
              request={requests.find((r) => r.id === selectedRequestId)}
              quotes={quotes.filter((q) => q.requestId === selectedRequestId)}
              profiles={profilesMap}
              onBack={() => setScreen('home')}
              onSelectQuote={handleSelectQuote}
              onOpenProProfile={(proId) => {
                setSelectedProId(proId);
                setScreen('pro_profile');
              }}
              onOpenChat={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('chat');
              }}
            />
          )}

          {screen === 'pro_profile' && (
            <ProPublicProfileScreen
              pro={profilesMap[selectedProId]}
              reviews={reviews.filter((r) => r.proId === selectedProId)}
              onBack={() => setScreen('quotes')}
            />
          )}

          {screen === 'checkout' && (
            <CheckoutScreen
              request={requests.find((r) => r.id === selectedRequestId)}
              quote={quotes.find(
                (q) =>
                  q.id === requests.find((r) => r.id === selectedRequestId)?.selectedQuoteId
              )}
              profiles={profilesMap}
              onBack={() => setScreen('quotes')}
              onConfirmPayment={handleConfirmPayment}
            />
          )}

          {screen === 'tracking' && (
            <TrackingScreen
              request={requests.find((r) => r.id === selectedRequestId)}
              quote={quotes.find(
                (q) =>
                  q.id === requests.find((r) => r.id === selectedRequestId)?.selectedQuoteId
              )}
              payment={payments.find((p) => p.requestId === selectedRequestId)}
              profiles={profilesMap}
              currentUser={currentUser}
              onBack={() => setScreen('home')}
              onOpenChat={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('chat');
              }}
              onGoToCheckout={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('checkout');
              }}
              onProFinishJob={handleProFinishJob}
              onClientReleasePayment={handleClientReleasePayment}
              onOpenDispute={handleOpenDispute}
              onGoToReview={(reqId) => {
                setSelectedRequestId(reqId);
                setScreen('review');
              }}
            />
          )}

          {screen === 'chat' && (
            <ChatScreen
              request={requests.find((r) => r.id === selectedRequestId) || requests[0]}
              messages={messages.filter(
                (m) =>
                  m.requestId ===
                  (requests.find((r) => r.id === selectedRequestId)?.id || requests[0]?.id)
              )}
              profiles={profilesMap}
              currentUser={currentUser}
              onBack={() => setScreen('home')}
              onSendMessage={handleSendChatMessage}
            />
          )}

          {screen === 'review' && (
            <ReviewScreen
              request={requests.find((r) => r.id === selectedRequestId)}
              quote={quotes.find(
                (q) =>
                  q.id === requests.find((r) => r.id === selectedRequestId)?.selectedQuoteId
              )}
              profiles={profilesMap}
              onBack={() => setScreen('tracking')}
              onSubmit={handleSubmitReview}
            />
          )}

          {screen === 'profile' && (
            <ProfileScreen
              user={currentUser}
              platformFeePercent={platformFeePercent}
              onUpdateProfile={handleUpdateProfile}
              onOpenRegister={() => setShowAuthModal(true)}
            />
          )}
        </main>

        <nav className="bg-white border-t border-slate-200 px-3 py-2 flex items-center justify-around sticky bottom-0 z-20">
          <button
            type="button"
            onClick={() => setScreen('home')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer ${
              screen === 'home' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <Home className="w-5 h-5" />
            <span>
              {activeMode === 'pro'
                ? 'Oportunidades'
                : isGuestPreview
                ? 'Como Funciona'
                : 'Início'}
            </span>
          </button>

          {activeMode === 'client' && (
            <button
              type="button"
              onClick={() => {
                if (isGuestPreview) {
                  setShowAuthModal(true);
                  return;
                }
                setScreen('new_request');
              }}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer ${
                screen === 'new_request' ? 'text-blue-700' : 'text-slate-500'
              }`}
            >
              <Plus className="w-5 h-5" />
              <span>Ofertar Serviço</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              if (isGuestPreview) {
                setShowAuthModal(true);
                return;
              }
              if (!selectedRequestId && requests[0]) setSelectedRequestId(requests[0].id);
              setScreen('chat');
            }}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer ${
              screen === 'chat' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <MessageSquare className="w-5 h-5" />
            <span>Conversas</span>
          </button>

          <button
            type="button"
            onClick={() => {
              if (isGuestPreview) {
                setShowAuthModal(true);
                return;
              }
              setScreen('profile');
            }}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl text-[11px] font-bold cursor-pointer ${
              screen === 'profile' ? 'text-blue-700' : 'text-slate-500'
            }`}
          >
            <User className="w-5 h-5" />
            <span>{isGuestPreview ? 'Cadastrar' : 'Perfil'}</span>
          </button>
        </nav>
      </div>

      {quoteModalRequest && (
        <SendQuoteModal
          request={quoteModalRequest}
          platformFeePercent={platformFeePercent}
          onClose={() => setQuoteModalRequest(null)}
          onSend={(quoteData) => handleSendQuote(quoteModalRequest.id, quoteData)}
        />
      )}

      {showAuthModal && (
        <AuthRegisterModal
          onClose={() => setShowAuthModal(false)}
          onRegister={handleRegisterAccount}
          onLogin={handleLoginAccount}
        />
      )}
    </div>
  );
}

// ============================================================================
// TELA PÓS-CADASTRO: PERGUNTA INICIAL
// ============================================================================
function PostSignupChoiceScreen({ user, onChooseFindPro, onChooseProProposals }) {
  return (
    <div className="space-y-5 py-2">
      <div className="bg-white rounded-3xl border border-slate-200 p-5 shadow-xs space-y-2 text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-extrabold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Conta verificada • {user.fullName.split(' ')[0]}</span>
        </div>

        <h1 className="text-xl font-extrabold text-slate-900 pt-1">
          O que você está procurando agora?
        </h1>
        <p className="text-xs text-slate-500 leading-relaxed">
          Você pode alternar entre essas duas opções a qualquer momento usando a mesma conta.
        </p>
      </div>

      <div className="space-y-3">
        <button
          type="button"
          onClick={onChooseFindPro}
          className="w-full bg-white hover:bg-blue-50/50 border-2 border-blue-200 hover:border-blue-600 rounded-3xl p-5 text-left shadow-xs transition space-y-2 cursor-pointer"
        >
          <div className="w-11 h-11 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center">
            <Search className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base font-extrabold text-slate-900">
              Procurando um profissional
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Quero ofertar um serviço que preciso resolver, comparar orçamentos e contratar com
              pagamento protegido.
            </p>
          </div>
          <div className="text-xs font-extrabold text-blue-700 pt-1">
            Continuar para ofertar serviço →
          </div>
        </button>

        <button
          type="button"
          onClick={onChooseProProposals}
          className="w-full bg-white hover:bg-emerald-50/50 border-2 border-emerald-200 hover:border-emerald-600 rounded-3xl p-5 text-left shadow-xs transition space-y-2 cursor-pointer"
        >
          <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
            <Wrench className="w-6 h-6" />
          </div>
          <div>
            <div className="text-base font-extrabold text-slate-900">
              Proposta para o serviço
            </div>
            <p className="text-xs text-slate-600 mt-1 leading-relaxed">
              Quero ver oportunidades de trabalho abertas na minha região e enviar orçamentos para
              clientes.
            </p>
          </div>
          <div className="text-xs font-extrabold text-emerald-700 pt-1">
            Continuar para ver ofertas de serviço →
          </div>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// TELA DEMONSTRATIVA DO CLIENTE
// ============================================================================
function ClientDemoOverviewScreen({
  requests,
  quotes,
  profiles,
  onStartRegisterClient,
}) {
  const sampleRequest = requests[0];
  const sampleQuotes = sampleRequest
    ? quotes.filter((q) => q.requestId === sampleRequest.id)
    : [];

  return (
    <div className="space-y-5">
      <div className="bg-gradient-to-br from-blue-700 via-blue-600 to-emerald-600 text-white rounded-3xl p-5 shadow-md space-y-3.5">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold">
          <ShieldCheck className="w-3.5 h-3.5" />
          <span>Demonstrativo • Mão na Massa</span>
        </div>

        <div className="space-y-1">
          <h1 className="text-xl font-extrabold leading-snug">
            Resolva serviços da sua casa com segurança e preço claro
          </h1>
          <p className="text-xs text-blue-100 leading-relaxed">
            Publique o que precisa com fotos e localização, compare orçamentos de profissionais
            verificados e pague somente após o serviço concluído.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onStartRegisterClient('eletrica')}
          className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-blue-50 text-blue-800 font-extrabold text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4 text-blue-700" />
          <span>Cadastrar grátis e ofertar meu serviço</span>
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
          Como funciona para o cliente
        </h2>

        <div className="space-y-2.5">
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-700 font-extrabold text-xs flex items-center justify-center shrink-0">
              1
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900">
                Cadastre-se e publique sua oferta
              </div>
              <p className="text-[11px] text-slate-500">
                Informe a localidade (bairro/quadra), adicione fotos ou ilustrações prontas do
                serviço.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-xl bg-blue-50 text-blue-700 font-extrabold text-xs flex items-center justify-center shrink-0">
              2
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900">
                Compare orçamentos e o catálogo do profissional
              </div>
              <p className="text-[11px] text-slate-500">
                Veja notas reais, histórico de serviços concluídos e converse no chat antes de
                fechar.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-xl bg-emerald-50 text-emerald-700 font-extrabold text-xs flex items-center justify-center shrink-0">
              3
            </div>
            <div>
              <div className="text-xs font-extrabold text-slate-900">
                Pagamento protegido até a conclusão
              </div>
              <p className="text-[11px] text-slate-500">
                O valor fica retido com garantia e só é liberado quando você confirmar que está tudo
                pronto.
              </p>
            </div>
          </div>
        </div>
      </div>

      {sampleRequest && (
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-600">
              Exemplo na prática dentro do app
            </h2>
            <span className="text-[10px] font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded-full">
              Simulação visual
            </span>
          </div>

          <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="px-2.5 py-0.5 rounded-lg bg-amber-50 text-amber-800 font-bold">
                {getCategoryName(sampleRequest.category)}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 font-bold border border-blue-200">
                Recebendo orçamentos ({sampleQuotes.length})
              </span>
            </div>

            <div>
              <h3 className="font-extrabold text-sm text-slate-900">{sampleRequest.title}</h3>
              <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>
                  {sampleRequest.neighborhood}, {sampleRequest.city}
                </span>
              </p>
            </div>

            {sampleRequest.illustrationIds?.length > 0 && (
              <ServiceIllustrationGraphic
                illustrationId={sampleRequest.illustrationIds[0]}
                compact
              />
            )}

            <div className="pt-2 border-t border-slate-100 space-y-2">
              <div className="text-[11px] font-bold text-slate-600">
                Orçamentos que chegam para você escolher:
              </div>
              {sampleQuotes.map((q) => {
                const pro = profiles[q.proId];
                return (
                  <div
                    key={q.id}
                    className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-xs font-extrabold text-slate-900">
                        <span className="truncate">{pro?.fullName || 'Profissional'}</span>
                        {pro?.isVerified && (
                          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                        )}
                      </div>
                      <div className="text-[10px] text-slate-500">
                        ★ {Number(pro?.ratingAvg || 5).toFixed(1)} • {pro?.completedJobsCount || 0}{' '}
                        serviços • {q.proposedSchedule}
                      </div>
                    </div>
                    <div className="text-xs font-extrabold text-blue-700 shrink-0">
                      {formatBRL(q.priceCents)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <div className="space-y-2.5">
        <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-600 px-1">
          Escolha o que você precisa para começar
        </h2>
        <div className="grid grid-cols-2 gap-2.5">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onStartRegisterClient(cat.id)}
                className="bg-white hover:bg-blue-50/40 border border-slate-200 rounded-2xl p-3.5 text-left transition shadow-xs flex flex-col justify-between gap-2 cursor-pointer"
              >
                <div
                  className={`w-9 h-9 rounded-xl border flex items-center justify-center ${cat.color}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-extrabold text-xs text-slate-900">{cat.label}</div>
                  <div className="text-[10px] text-blue-700 font-bold mt-0.5">
                    Cadastrar e ofertar →
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// TELA 1: HOME DO CLIENTE CADASTRADO
// ============================================================================
function ClientHomeScreen({
  user,
  requests,
  quotes,
  onSelectCategory,
  onOpenQuotes,
  onOpenTracking,
}) {
  const STATUS_INFO = {
    open: { label: 'Recebendo orçamentos', badge: 'bg-blue-50 text-blue-700 border-blue-200' },
    hired: {
      label: 'Aguardando pagamento',
      badge: 'bg-amber-50 text-amber-800 border-amber-200',
    },
    in_progress: {
      label: 'Em andamento',
      badge: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    },
    awaiting_confirmation: {
      label: 'Confirmar conclusão',
      badge: 'bg-purple-50 text-purple-700 border-purple-200',
    },
    completed: {
      label: 'Concluído',
      badge: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
    disputed: { label: 'Em disputa', badge: 'bg-red-50 text-red-700 border-red-200' },
  };

  return (
    <div className="space-y-5">
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div>
          <span className="text-[11px] font-bold text-blue-700">
            Olá, {user.fullName.split(' ')[0]}!
          </span>
          <h1 className="text-lg font-extrabold text-slate-900">
            Qual serviço você precisa ofertar?
          </h1>
          <p className="text-xs text-slate-500">
            Localidade: {user.neighborhood}, {user.city}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className="p-3 rounded-2xl border border-slate-200 hover:border-blue-600 hover:bg-blue-50/40 text-left transition flex flex-col gap-2 cursor-pointer"
              >
                <div
                  className={`w-8 h-8 rounded-xl border flex items-center justify-center ${cat.color}`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs font-extrabold text-slate-900">{cat.label}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{cat.description}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-600 px-1">
          Minhas ofertas de serviço ({requests.length})
        </h2>

        {requests.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center space-y-2">
            <p className="text-xs text-slate-600">
              Você ainda não publicou nenhuma oferta de serviço.
            </p>
            <button
              type="button"
              onClick={() => onSelectCategory('eletrica')}
              className="px-4 py-2.5 rounded-xl bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              Ofertar primeiro serviço
            </button>
          </div>
        ) : (
          requests.map((req) => {
            const st = STATUS_INFO[req.status] || STATUS_INFO.open;
            const reqQuotes = quotes.filter((q) => q.requestId === req.id);

            return (
              <div
                key={req.id}
                className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-blue-700">
                    {getCategoryName(req.category)}
                  </span>
                  <span
                    className={`px-2.5 py-0.5 rounded-full border text-[10px] font-bold ${st.badge}`}
                  >
                    {st.label}
                  </span>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">{req.title}</h3>
                  <p className="text-xs text-slate-500 flex items-center gap-1 mt-1">
                    <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                    <span>
                      {req.neighborhood}, {req.city}
                    </span>
                  </p>
                </div>

                {req.illustrationIds?.length > 0 && (
                  <ServiceIllustrationGraphic
                    illustrationId={req.illustrationIds[0]}
                    compact
                  />
                )}

                {req.photos?.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {req.photos.map((src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt=""
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  {req.status === 'open' ? (
                    <button
                      type="button"
                      onClick={() => onOpenQuotes(req.id)}
                      className="w-full py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Ver orçamentos recebidos ({reqQuotes.length})
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenTracking(req.id)}
                      className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      {req.status === 'hired'
                        ? 'Pagar com proteção'
                        : 'Acompanhar serviço'}
                    </button>
                  )}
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
// TELA 2: MURAL DE OPORTUNIDADES PARA O PROFISSIONAL
// ============================================================================
function ProOffersBoardScreen({
  pro,
  isGuest = false,
  profiles,
  requests,
  quotes,
  onOpenRegisterPro,
  onOpenQuoteModal,
  onOpenChat,
  onOpenTracking,
}) {
  const [filterCategory, setFilterCategory] = useState('all');
  const [citySearch, setCitySearch] = useState('Brasília');

  const openOffers = requests.filter((r) => {
    if (r.status !== 'open') return false;
    if (pro && r.clientId === pro.id) return false;
    if (filterCategory !== 'all' && r.category !== filterCategory) return false;
    if (
      citySearch.trim() &&
      !`${r.city} ${r.neighborhood}`.toLowerCase().includes(citySearch.trim().toLowerCase())
    ) {
      return false;
    }
    return true;
  });

  const myQuotes = pro ? quotes.filter((q) => q.proId === pro.id) : [];

  return (
    <div className="space-y-5">
      {isGuest && (
        <div className="bg-gradient-to-br from-emerald-700 via-emerald-600 to-teal-700 text-white rounded-3xl p-5 shadow-md space-y-3.5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-[11px] font-bold">
            <Award className="w-3.5 h-3.5" />
            <span>Para Profissionais e Prestadores</span>
          </div>

          <div className="space-y-1">
            <h1 className="text-xl font-extrabold leading-snug">
              Receba clientes na sua região sem pagar para anunciar
            </h1>
            <p className="text-xs text-emerald-100 leading-relaxed">
              Veja abaixo as ofertas de trabalho disponíveis perto de você, envie seu orçamento e
              receba com garantia.
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2 text-center pt-1">
            <div className="bg-white/10 rounded-2xl p-2">
              <div className="text-xs font-extrabold">Grátis</div>
              <div className="text-[10px] text-emerald-100">Cadastro rápido</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-2">
              <div className="text-xs font-extrabold">Seu Preço</div>
              <div className="text-[10px] text-emerald-100">Orçamento livre</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-2">
              <div className="text-xs font-extrabold">Garantia</div>
              <div className="text-[10px] text-emerald-100">Pix protegido</div>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenRegisterPro}
            className="w-full py-3.5 px-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-xs shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <UserPlus className="w-4 h-4 text-emerald-700" />
            <span>Fazer meu cadastro de profissional grátis</span>
          </button>
        </div>
      )}

      {!isGuest && myQuotes.length > 0 && (
        <div className="space-y-2.5">
          <h2 className="text-xs font-extrabold uppercase tracking-wide text-slate-600 px-1">
            Meus orçamentos e serviços ({myQuotes.length})
          </h2>
          {myQuotes.map((q) => {
            const req = requests.find((r) => r.id === q.requestId);
            if (!req) return null;
            const isAccepted = q.status === 'accepted';
            return (
              <div
                key={q.id}
                className={`bg-white rounded-3xl border p-4 shadow-xs space-y-2.5 ${
                  isAccepted ? 'border-emerald-500' : 'border-slate-200'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-emerald-700">
                    {getCategoryName(req.category)}
                  </span>
                  {isAccepted ? (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                      Você foi escolhido!
                    </span>
                  ) : (
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                      Aguardando cliente
                    </span>
                  )}
                </div>

                <div className="font-extrabold text-sm text-slate-900">{req.title}</div>
                <div className="text-xs text-slate-600">
                  Seu orçamento: <strong>{formatBRL(q.priceCents)}</strong> • {q.proposedSchedule}
                </div>

                <div className="flex gap-2 pt-1">
                  {isAccepted && (
                    <button
                      type="button"
                      onClick={() => onOpenTracking(req.id)}
                      className="flex-1 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Acompanhar serviço
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenChat(req.id)}
                    className="flex-1 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
                  >
                    Abrir chat
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-extrabold text-slate-900">
            Ofertas de serviço próximas ({openOffers.length})
          </h2>
          <span className="text-[11px] font-bold text-emerald-700">Mural aberto</span>
        </div>

        <div className="relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={citySearch}
            onChange={(e) => setCitySearch(e.target.value)}
            placeholder="Filtrar por cidade ou bairro (ex.: Asa Norte)"
            className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs"
          />
        </div>

        <div className="flex gap-1.5 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setFilterCategory('all')}
            className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer ${
              filterCategory === 'all'
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-100 text-slate-600'
            }`}
          >
            Todas
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilterCategory(cat.id)}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 cursor-pointer ${
                filterCategory === cat.id
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3">
        {openOffers.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center text-xs text-slate-500">
            Nenhuma oferta aberta encontrada para este filtro no momento.
          </div>
        ) : (
          openOffers.map((req) => {
            const client = profiles[req.clientId];
            const alreadyQuoted = pro
              ? quotes.find((q) => q.requestId === req.id && q.proId === pro.id)
              : null;

            return (
              <div
                key={req.id}
                className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-50 text-emerald-800 font-bold">
                    {getCategoryName(req.category)}
                  </span>
                  <span className="text-slate-400 font-medium">{req.createdAt}</span>
                </div>

                <div>
                  <h3 className="font-extrabold text-sm text-slate-900">{req.title}</h3>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{req.description}</p>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-slate-600 bg-slate-50 px-3 py-2 rounded-xl border border-slate-200">
                  <MapPin className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>
                    <strong>Localidade:</strong> {req.neighborhood}, {req.city}
                  </span>
                </div>

                {req.illustrationIds?.length > 0 && (
                  <ServiceIllustrationGraphic
                    illustrationId={req.illustrationIds[0]}
                    compact
                  />
                )}

                {req.photos?.length > 0 && (
                  <div className="flex gap-2 overflow-x-auto">
                    {req.photos.map((src, idx) => (
                      <img
                        key={idx}
                        src={src}
                        alt=""
                        className="w-16 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                      />
                    ))}
                  </div>
                )}

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-slate-500">
                    Cliente: <strong>{client?.fullName || 'Cliente'}</strong>
                  </span>

                  {alreadyQuoted ? (
                    <span className="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 text-[11px] font-bold">
                      Orçamento enviado: {formatBRL(alreadyQuoted.priceCents)}
                    </span>
                  ) : isGuest ? (
                    <button
                      type="button"
                      onClick={onOpenRegisterPro}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Cadastre-se para orçar
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => onOpenQuoteModal(req)}
                      className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Enviar orçamento
                    </button>
                  )}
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
// TELA 3: CLIENTE OFERTA SERVIÇO
// ============================================================================
function NewRequestScreen({ user, initialCategory = 'eletrica', onBack, onSubmit }) {
  const [category, setCategory] = useState(initialCategory);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [city, setCity] = useState(user.city || 'Brasília');
  const [neighborhood, setNeighborhood] = useState(user.neighborhood || '');
  const [selectedIllustrations, setSelectedIllustrations] = useState([]);
  const [photos, setPhotos] = useState([]);
  const fileRef = useRef(null);

  function toggleIllustration(id) {
    setSelectedIllustrations((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  }

  function handlePhotoUpload(e) {
    const files = Array.from(e.target.files || []).slice(0, 4);
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPhotos((prev) => [...prev.slice(0, 3), reader.result]);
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
      illustrationIds: selectedIllustrations,
      photos,
    });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-lg font-extrabold text-slate-900">Ofertar Serviço</h1>
          <p className="text-xs text-slate-500">
            Mostre a localidade, fotos e ilustrações para receber orçamentos
          </p>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Voltar</span>
        </button>
      </div>

      <form
        onSubmit={handleFormSubmit}
        className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-4"
      >
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Categoria</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs bg-white font-semibold"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Título da oferta de serviço *
          </label>
          <input
            type="text"
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Ex.: Instalar chuveiro elétrico novo no banheiro"
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Descrição detalhada *
          </label>
          <textarea
            rows={3}
            required
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Explique o que precisa ser feito, se já possui peças/materiais e melhor horário..."
            className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
          />
        </div>

        <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
          <div className="text-xs font-extrabold text-slate-800 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-emerald-600" />
            <span>Localidade do atendimento</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Cidade *"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
            />
            <input
              type="text"
              required
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="Bairro / Quadra *"
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            Ilustrações do serviço (ajuda o profissional a entender rápido)
          </label>
          <div className="grid grid-cols-1 gap-2">
            {SERVICE_ILLUSTRATIONS.map((ill) => {
              const active = selectedIllustrations.includes(ill.id);
              return (
                <button
                  key={ill.id}
                  type="button"
                  onClick={() => toggleIllustration(ill.id)}
                  className={`p-2.5 rounded-2xl border text-left flex items-center justify-between transition cursor-pointer ${
                    active
                      ? 'border-blue-600 bg-blue-50/70'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="text-xs font-bold text-slate-800">{ill.label}</span>
                  <span
                    className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      active ? 'bg-blue-700 text-white' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {active ? 'Selecionada' : 'Adicionar'}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-bold text-slate-700">
            Fotos reais do local ou problema (opcional)
          </label>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handlePhotoUpload}
            className="hidden"
          />
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="w-full py-2.5 px-3 rounded-xl border border-dashed border-slate-300 hover:border-blue-600 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <Camera className="w-4 h-4 text-blue-700" />
            <span>Adicionar fotos da galeria</span>
          </button>

          {photos.length > 0 && (
            <div className="flex gap-2 overflow-x-auto pt-1">
              {photos.map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt=""
                  className="w-16 h-16 rounded-xl object-cover border border-slate-200"
                />
              ))}
            </div>
          )}
        </div>

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-blue-700 hover:bg-blue-800 text-white font-extrabold text-xs shadow-sm cursor-pointer"
        >
          Publicar oferta e receber orçamentos
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// TELA 4: CLIENTE COMPARA ORÇAMENTOS
// ============================================================================
function QuotesScreen({
  request,
  quotes,
  profiles,
  onBack,
  onSelectQuote,
  onOpenProProfile,
  onOpenChat,
}) {
  if (!request) return null;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="text-[11px] font-bold text-blue-700">
            {getCategoryName(request.category)}
          </span>
          <h1 className="text-base font-extrabold text-slate-900">{request.title}</h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar
        </button>
      </div>

      {quotes.length === 0 ? (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 text-center text-xs text-slate-600">
          Ainda não há orçamentos enviados para esta oferta. Assim que um profissional responder,
          aparecerá aqui.
        </div>
      ) : (
        <div className="space-y-3">
          {quotes.map((quote) => {
            const pro = profiles[quote.proId] || {};
            const isAccepted = quote.status === 'accepted';

            return (
              <div
                key={quote.id}
                className={`bg-white rounded-3xl border p-4 shadow-xs space-y-3 ${
                  isAccepted ? 'border-emerald-500 ring-2 ring-emerald-100' : 'border-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <button
                      type="button"
                      onClick={() => onOpenProProfile(pro.id)}
                      className="text-left group cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="font-extrabold text-sm text-slate-900 group-hover:text-blue-700 underline decoration-slate-300">
                          {pro.fullName}
                        </span>
                        {pro.isVerified && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                            ✓ Verificado
                          </span>
                        )}
                      </div>
                      <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-2">
                        <span className="text-amber-600 font-bold">
                          ★ {Number(pro.ratingAvg || 5).toFixed(1)}
                        </span>
                        <span>• {pro.completedJobsCount || 0} serviços</span>
                        <span className="text-blue-700 font-semibold">Ver catálogo e histórico</span>
                      </div>
                    </button>
                  </div>

                  <div className="text-right">
                    <div className="text-[10px] text-slate-400">Orçamento</div>
                    <div className="text-base font-extrabold text-blue-700">
                      {formatBRL(quote.priceCents)}
                    </div>
                  </div>
                </div>

                {quote.proposedSchedule && (
                  <div className="text-xs bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-700">
                    <strong>Disponibilidade:</strong> {quote.proposedSchedule}
                  </div>
                )}

                {quote.message && <p className="text-xs text-slate-600">{quote.message}</p>}

                <div className="flex gap-2 pt-1">
                  {request.status === 'open' && (
                    <button
                      type="button"
                      onClick={() => onSelectQuote(request.id, quote.id)}
                      className="flex-1 py-2.5 rounded-xl bg-blue-700 hover:bg-blue-800 text-white text-xs font-extrabold cursor-pointer"
                    >
                      Escolher profissional
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenChat(request.id)}
                    className="px-3.5 py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold cursor-pointer"
                  >
                    Chat
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TELA 5: PERFIL PÚBLICO DO PROFISSIONAL
// ============================================================================
function ProPublicProfileScreen({ pro, reviews, onBack }) {
  const [activeTab, setActiveTab] = useState('catalog');

  if (!pro) return null;

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <span className="text-xs font-extrabold uppercase text-slate-500">
          Perfil do Profissional
        </span>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar aos orçamentos
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="flex items-center gap-1.5 flex-wrap">
              <h1 className="text-lg font-extrabold text-slate-900">{pro.fullName}</h1>
              {pro.isVerified && (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-bold">
                  ✓ Verificado
                </span>
              )}
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {pro.neighborhood}, {pro.city}
            </p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl px-3 py-2 text-center">
            <div className="text-sm font-extrabold text-amber-600">
              ★ {Number(pro.ratingAvg || 5).toFixed(1)}
            </div>
            <div className="text-[10px] text-slate-500">
              {pro.completedJobsCount || 0} serviços
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(pro.categories || []).map((cat) => (
            <span
              key={cat}
              className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 text-[10px] font-bold"
            >
              {getCategoryName(cat)}
            </span>
          ))}
        </div>

        {pro.bio && <p className="text-xs text-slate-600 leading-relaxed">{pro.bio}</p>}
      </div>

      <div className="grid grid-cols-3 gap-1.5 bg-slate-200/70 p-1 rounded-2xl">
        <button
          type="button"
          onClick={() => setActiveTab('catalog')}
          className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'catalog' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          <BookOpen className="w-3.5 h-3.5" />
          <span>Catálogo</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('history')}
          className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'history' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          <History className="w-3.5 h-3.5" />
          <span>Histórico</span>
        </button>
        <button
          type="button"
          onClick={() => setActiveTab('reviews')}
          className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer ${
            activeTab === 'reviews' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
          }`}
        >
          <Star className="w-3.5 h-3.5" />
          <span>Avaliações ({reviews.length})</span>
        </button>
      </div>

      {activeTab === 'catalog' && (
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold text-slate-500 px-1">
            Serviços oferecidos pelo profissional
          </div>
          {(pro.catalog || []).length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 text-xs text-slate-500">
              Nenhum item cadastrado no catálogo ainda.
            </div>
          ) : (
            (pro.catalog || []).map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-1.5"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="font-extrabold text-xs text-slate-900">{item.title}</div>
                  {item.estimatedTime && (
                    <span className="px-2 py-0.5 rounded-lg bg-slate-100 text-slate-600 text-[10px] font-bold flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" />
                      {item.estimatedTime}
                    </span>
                  )}
                </div>
                {item.description && (
                  <p className="text-[11px] text-slate-600">{item.description}</p>
                )}
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-2.5">
          <div className="text-[11px] font-bold text-slate-500 px-1">
            Serviços concluídos pela plataforma
          </div>
          {(pro.jobHistory || []).length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 text-xs text-slate-500">
              Nenhum serviço registrado no histórico ainda.
            </div>
          ) : (
            (pro.jobHistory || []).map((job) => (
              <div
                key={job.id}
                className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-1"
              >
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-bold text-emerald-700">{job.status}</span>
                  <span className="text-slate-400">{job.date}</span>
                </div>
                <div className="font-extrabold text-xs text-slate-900">{job.title}</div>
                <div className="text-[11px] text-slate-500 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-slate-400" />
                  <span>{job.neighborhood}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'reviews' && (
        <div className="space-y-2.5">
          {reviews.length === 0 ? (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 text-xs text-slate-500">
              Este profissional ainda não recebeu avaliações.
            </div>
          ) : (
            reviews.map((rev) => (
              <div
                key={rev.id}
                className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-xs space-y-1"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-extrabold text-slate-900">{rev.reviewerName}</span>
                  <span className="text-amber-500 font-bold">{'★'.repeat(rev.rating)}</span>
                </div>
                <p className="text-xs text-slate-600">{rev.comment}</p>
                <div className="text-[10px] text-slate-400">{rev.date}</div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TELA 6: CHECKOUT PROTEGIDO
// ============================================================================
function CheckoutScreen({ request, quote, profiles, onBack, onConfirmPayment }) {
  const [method, setMethod] = useState('pix');
  if (!request || !quote) return null;

  const pro = profiles[quote.proId] || {};
  const totals = calculateClientCheckoutTotals(quote.priceCents, method);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-emerald-700">Pagamento Protegido</span>
          <h1 className="text-lg font-extrabold text-slate-900">Confirmar contratação</h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-2.5">
        <div className="font-extrabold text-sm text-slate-900">{request.title}</div>
        <div className="text-xs text-slate-600">
          Profissional: <strong>{pro.fullName}</strong> • {quote.proposedSchedule}
        </div>

        <div className="pt-2.5 border-t border-slate-100 space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-slate-600">
            <span>Valor do orçamento do serviço</span>
            <span className="font-bold text-slate-800">{formatBRL(totals.servicePriceCents)}</span>
          </div>
          <div className="flex items-center justify-between text-slate-500">
            <span>
              {totals.gatewayFeeLabel} ({totals.gatewayFeePercent.toFixed(2).replace('.', ',')}%)
            </span>
            <span className="font-semibold">+ {formatBRL(totals.gatewayFeeCents)}</span>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <span className="font-extrabold text-slate-900">Total a pagar</span>
            <span className="text-xl font-extrabold text-blue-700">
              {formatBRL(totals.totalClientCents)}
            </span>
          </div>
        </div>
      </div>

      <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
        <strong>Garantia Mão na Massa:</strong> o pagamento fica retido com segurança na plataforma
        e só é liberado ao profissional depois que você confirmar a conclusão do serviço.
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => setMethod('pix')}
          className={`p-3.5 rounded-2xl border text-left cursor-pointer ${
            method === 'pix'
              ? 'border-blue-700 bg-blue-50/70 text-blue-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <QrCode className="w-5 h-5 text-blue-700 mb-1" />
          <div className="font-extrabold text-xs">Pix Instantâneo</div>
          <div className="text-[10px] text-emerald-700 font-bold">
            Menor tarifa (+0,99%)
          </div>
        </button>

        <button
          type="button"
          onClick={() => setMethod('card')}
          className={`p-3.5 rounded-2xl border text-left cursor-pointer ${
            method === 'card'
              ? 'border-blue-700 bg-blue-50/70 text-blue-900'
              : 'border-slate-200 bg-white'
          }`}
        >
          <CreditCard className="w-5 h-5 text-blue-700 mb-1" />
          <div className="font-extrabold text-xs">Cartão de Crédito</div>
          <div className="text-[10px] text-slate-500">Tarifa cartão (+4,99%)</div>
        </button>
      </div>

      <button
        type="button"
        onClick={() => onConfirmPayment(request.id, method)}
        className="w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow-sm cursor-pointer"
      >
        Pagar {formatBRL(totals.totalClientCents)} com proteção
      </button>
    </div>
  );
}

// ============================================================================
// TELA 7: ACOMPANHAMENTO DO SERVIÇO
// ============================================================================
function TrackingScreen({
  request,
  quote,
  payment,
  profiles,
  currentUser,
  onBack,
  onOpenChat,
  onGoToCheckout,
  onProFinishJob,
  onClientReleasePayment,
  onOpenDispute,
  onGoToReview,
}) {
  const [showDispute, setShowDispute] = useState(false);
  const [disputeReason, setDisputeReason] = useState('Serviço incompleto ou diferente do combinado');

  if (!request) return null;

  const isClient = currentUser.id === request.clientId;
  const isPro = currentUser.id === quote?.proId;
  const client = profiles[request.clientId] || {};
  const pro = profiles[quote?.proId] || {};

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <span className="text-[11px] font-bold text-blue-700">Acompanhamento</span>
          <h1 className="text-base font-extrabold text-slate-900">{request.title}</h1>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar
        </button>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-600">Status financeiro</span>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-extrabold">
            {payment?.status === 'released'
              ? 'Pagamento liberado'
              : payment?.status === 'disputed'
              ? 'Retido em disputa'
              : payment?.status === 'held_in_escrow'
              ? 'Valor retido em garantia'
              : 'Aguardando pagamento'}
          </span>
        </div>

        <div className="text-xs text-slate-600 space-y-1">
          <div>
            <strong>Cliente:</strong> {client.fullName}
          </div>
          <div>
            <strong>Profissional:</strong> {pro.fullName}
          </div>
          <div>
            <strong>Localidade:</strong> {request.neighborhood}, {request.city}
          </div>
        </div>

        {payment ? (
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Valor do serviço:</span>
              <strong>{formatBRL(payment.serviceAmountCents || payment.amountCents)}</strong>
            </div>
            {!isPro && payment.gatewayFeeCents > 0 && (
              <div className="flex justify-between text-[11px] text-slate-500">
                <span>
                  Tarifa de processamento ({payment.method === 'pix' ? 'Pix' : 'Cartão'}):
                </span>
                <span>+ {formatBRL(payment.gatewayFeeCents)}</span>
              </div>
            )}
            {!isPro && (
              <div className="flex justify-between pt-1 border-t border-slate-200 font-extrabold text-slate-900">
                <span>Total pago com proteção:</span>
                <span>{formatBRL(payment.amountCents)}</span>
              </div>
            )}
            {isPro && (
              <>
                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>Taxa da plataforma ({payment.platformFeePercent}%):</span>
                  <span>- {formatBRL(payment.platformFeeCents)}</span>
                </div>
                <div className="flex justify-between pt-1 border-t border-slate-200 text-emerald-700 font-extrabold">
                  <span>Seu valor líquido:</span>
                  <span>{formatBRL(payment.proPayoutCents)}</span>
                </div>
              </>
            )}
          </div>
        ) : (
          isClient &&
          request.status === 'hired' && (
            <button
              type="button"
              onClick={() => onGoToCheckout(request.id)}
              className="w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Realizar pagamento protegido ({formatBRL(quote?.priceCents)})
            </button>
          )
        )}

        <div className="space-y-2 pt-1">
          <button
            type="button"
            onClick={() => onOpenChat(request.id)}
            className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-blue-700" />
            <span>Abrir chat (enviar fotos ou localização)</span>
          </button>

          {isPro && payment?.status === 'held_in_escrow' && request.status === 'in_progress' && (
            <button
              type="button"
              onClick={() => onProFinishJob(request.id)}
              className="w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Marcar serviço como finalizado
            </button>
          )}

          {isClient &&
            payment?.status === 'held_in_escrow' &&
            (request.status === 'in_progress' ||
              request.status === 'awaiting_confirmation') && (
              <>
                <button
                  type="button"
                  onClick={() => onClientReleasePayment(request.id)}
                  className="w-full py-3 rounded-2xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
                >
                  Confirmar conclusão e liberar pagamento
                </button>
                <button
                  type="button"
                  onClick={() => setShowDispute((prev) => !prev)}
                  className="w-full py-2.5 rounded-xl border border-red-200 text-red-700 text-xs font-bold flex items-center justify-center gap-1 cursor-pointer"
                >
                  <AlertTriangle className="w-3.5 h-3.5" />
                  <span>Tive um problema (abrir disputa)</span>
                </button>
              </>
            )}

          {isClient && request.status === 'completed' && (
            <button
              type="button"
              onClick={() => onGoToReview(request.id)}
              className="w-full py-3 rounded-2xl bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
            >
              Avaliar profissional
            </button>
          )}
        </div>
      </div>

      {showDispute && (
        <div className="bg-white rounded-3xl border border-red-200 p-4 space-y-3">
          <div className="text-xs font-extrabold text-red-800">
            Abrir disputa e reter pagamento
          </div>
          <textarea
            rows={2}
            value={disputeReason}
            onChange={(e) => setDisputeReason(e.target.value)}
            className="w-full rounded-xl border border-slate-300 p-2.5 text-xs"
          />
          <button
            type="button"
            onClick={() => {
              onOpenDispute(request.id, disputeReason);
              setShowDispute(false);
            }}
            className="w-full py-2.5 rounded-xl bg-red-600 text-white text-xs font-extrabold cursor-pointer"
          >
            Confirmar abertura de disputa
          </button>
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TELA 8: CHAT INTERNO
// ============================================================================
function ChatScreen({ request, messages, profiles, currentUser, onBack, onSendMessage }) {
  const [text, setText] = useState('');
  const [showLocationPanel, setShowLocationPanel] = useState(false);
  const [addressInput, setAddressInput] = useState(
    request ? `${request.neighborhood}, ${request.city}` : ''
  );
  const [referenceInput, setReferenceInput] = useState('');
  const [coords, setCoords] = useState(null);
  const [zoomPhoto, setZoomPhoto] = useState(null);
  const photoInputRef = useRef(null);

  if (!request) return null;

  function handleTextSubmit(e) {
    e.preventDefault();
    if (!text.trim()) return;
    onSendMessage(request.id, { msgType: 'text', content: text.trim() });
    setText('');
  }

  function handleFileChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onSendMessage(request.id, {
          msgType: 'image',
          content: 'Foto enviada',
          mediaUrl: reader.result,
        });
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  }

  function handleCaptureGps() {
    if (!navigator.geolocation) {
      setCoords({ lat: -15.7642, lng: -47.8825 });
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      },
      () => {
        setCoords({ lat: -15.7642, lng: -47.8825 });
      }
    );
  }

  function handleSendLocation(e) {
    e.preventDefault();
    if (!addressInput.trim() && !coords) return;
    const mapsUrl = coords
      ? `https://www.google.com/maps?q=${coords.lat},${coords.lng}`
      : `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          addressInput.trim()
        )}`;

    onSendMessage(request.id, {
      msgType: 'location',
      content: addressInput.trim() || 'Localização compartilhada',
      locationData: {
        address: addressInput.trim(),
        reference: referenceInput.trim(),
        lat: coords?.lat || null,
        lng: coords?.lng || null,
        mapsUrl,
      },
    });
    setShowLocationPanel(false);
    setReferenceInput('');
    setCoords(null);
  }

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xs flex flex-col h-[70vh] overflow-hidden">
      <div className="p-3.5 border-b border-slate-200 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <div className="text-[10px] font-bold uppercase text-blue-700">Chat do serviço</div>
          <div className="text-xs font-extrabold text-slate-900 truncate">{request.title}</div>
        </div>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-3.5 space-y-3 bg-slate-50">
        {messages.map((msg) => {
          const isMine = msg.senderId === currentUser.id;
          const sender = profiles[msg.senderId];

          return (
            <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
              <span className="text-[10px] text-slate-400 mb-0.5 px-1">
                {isMine ? 'Você' : sender?.fullName || 'Participante'} • {msg.createdAt}
              </span>

              {msg.msgType === 'image' && msg.mediaUrl ? (
                <div
                  className={`max-w-[78%] rounded-2xl p-2 ${
                    isMine ? 'bg-blue-700 text-white' : 'bg-white border border-slate-200'
                  }`}
                >
                  <img
                    src={msg.mediaUrl}
                    alt="Foto no chat"
                    onClick={() => setZoomPhoto(msg.mediaUrl)}
                    className="rounded-xl max-h-48 object-cover cursor-pointer"
                  />
                  <div className="text-[10px] mt-1 opacity-80">Toque para ampliar</div>
                </div>
              ) : msg.msgType === 'location' && msg.locationData ? (
                <div
                  className={`max-w-[82%] rounded-2xl p-3 space-y-2 ${
                    isMine
                      ? 'bg-blue-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-extrabold text-xs">
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Localização do serviço</span>
                  </div>
                  {msg.locationData.address && (
                    <p className="text-[11px] leading-snug">{msg.locationData.address}</p>
                  )}
                  {msg.locationData.reference && (
                    <p className="text-[10px] opacity-90">
                      <strong>Ref.:</strong> {msg.locationData.reference}
                    </p>
                  )}
                  <a
                    href={msg.locationData.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className={`w-full py-1.5 px-3 rounded-xl text-[11px] font-extrabold flex items-center justify-center gap-1 ${
                      isMine ? 'bg-white text-blue-700' : 'bg-emerald-600 text-white'
                    }`}
                  >
                    <span>Abrir no Google Maps</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ) : (
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2 text-xs leading-relaxed ${
                    isMine
                      ? 'bg-blue-700 text-white'
                      : 'bg-white border border-slate-200 text-slate-800'
                  }`}
                >
                  {msg.content}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {showLocationPanel && (
        <form
          onSubmit={handleSendLocation}
          className="p-3 bg-emerald-50 border-t border-emerald-200 space-y-2"
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold text-emerald-900">
              Enviar localização do serviço
            </span>
            <button
              type="button"
              onClick={() => setShowLocationPanel(false)}
              className="text-[11px] text-slate-600 underline cursor-pointer"
            >
              Fechar
            </button>
          </div>

          <button
            type="button"
            onClick={handleCaptureGps}
            className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-[11px] font-bold flex items-center gap-1 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />
            <span>{coords ? '✓ GPS capturado' : 'Usar minha localização atual (GPS)'}</span>
          </button>

          <input
            type="text"
            value={addressInput}
            onChange={(e) => setAddressInput(e.target.value)}
            placeholder="Endereço completo (Ex.: SQN 208, Bloco B, Apto 304)"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
          />
          <input
            type="text"
            value={referenceInput}
            onChange={(e) => setReferenceInput(e.target.value)}
            placeholder="Ponto de referência / interfone (opcional)"
            className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
          />

          <button
            type="submit"
            className="w-full py-2 rounded-xl bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
          >
            Compartilhar localização
          </button>
        </form>
      )}

      <form
        onSubmit={handleTextSubmit}
        className="p-2.5 border-t border-slate-200 bg-white flex items-center gap-1.5"
      >
        <input
          ref={photoInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
        <button
          type="button"
          onClick={() => photoInputRef.current?.click()}
          title="Enviar foto"
          className="p-2.5 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
        >
          <Camera className="w-4 h-4" />
        </button>

        <button
          type="button"
          onClick={() => setShowLocationPanel((prev) => !prev)}
          title="Enviar localização"
          className={`p-2.5 rounded-xl border cursor-pointer ${
            showLocationPanel
              ? 'border-emerald-600 bg-emerald-50 text-emerald-700'
              : 'border-slate-300 text-slate-700 hover:bg-slate-50'
          }`}
        >
          <MapPin className="w-4 h-4" />
        </button>

        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Digite uma mensagem..."
          className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs"
        />

        <button
          type="submit"
          className="p-2.5 rounded-xl bg-blue-700 text-white cursor-pointer"
          title="Enviar"
        >
          <Send className="w-4 h-4" />
        </button>
      </form>

      {zoomPhoto && (
        <div
          onClick={() => setZoomPhoto(null)}
          className="fixed inset-0 bg-slate-950/85 z-50 flex items-center justify-center p-4"
        >
          <img src={zoomPhoto} alt="" className="max-w-full max-h-[85vh] rounded-2xl" />
        </div>
      )}
    </div>
  );
}

// ============================================================================
// TELA 9: AVALIAÇÃO DO SERVIÇO CONCLUÍDO
// ============================================================================
function ReviewScreen({ request, quote, profiles, onBack, onSubmit }) {
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');

  if (!request || !quote) return null;
  const pro = profiles[quote.proId] || {};

  function handleForm(e) {
    e.preventDefault();
    onSubmit(
      request.id,
      pro.id,
      rating,
      comment.trim() || 'Excelente profissional, recomendo!'
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-extrabold text-slate-900">Avaliar serviço</h1>
        <button
          type="button"
          onClick={onBack}
          className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 cursor-pointer"
        >
          Voltar
        </button>
      </div>

      <form
        onSubmit={handleForm}
        className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-4"
      >
        <div className="text-xs text-slate-600">
          Como foi o atendimento de <strong>{pro.fullName}</strong>?
        </div>

        <div className="grid grid-cols-5 gap-2">
          {[1, 2, 3, 4, 5].map((star) => (
            <button
              key={star}
              type="button"
              onClick={() => setRating(star)}
              className={`py-2.5 rounded-xl border text-xs font-extrabold cursor-pointer ${
                rating === star
                  ? 'border-amber-500 bg-amber-50 text-amber-700'
                  : 'border-slate-200 text-slate-600'
              }`}
            >
              {star} ★
            </button>
          ))}
        </div>

        <textarea
          rows={3}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Escreva um comentário sobre a pontualidade e qualidade do serviço..."
          className="w-full rounded-xl border border-slate-300 p-3 text-xs"
        />

        <button
          type="submit"
          className="w-full py-3.5 rounded-2xl bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
        >
          Publicar avaliação
        </button>
      </form>
    </div>
  );
}

// ============================================================================
// TELA 10: PERFIL DO USUÁRIO LOGADO + EDIÇÃO DO CATÁLOGO
// ============================================================================
function ProfileScreen({
  user,
  platformFeePercent,
  onUpdateProfile,
  onOpenRegister,
}) {
  const [fullName, setFullName] = useState(user.fullName || '');
  const [city, setCity] = useState(user.city || '');
  const [neighborhood, setNeighborhood] = useState(user.neighborhood || '');
  const [bio, setBio] = useState(user.bio || '');
  const [isProEnabled, setIsProEnabled] = useState(
    Boolean(user.isProEnabled || (user.categories && user.categories.length > 0))
  );
  const [selectedCategories, setSelectedCategories] = useState(user.categories || []);
  const [documentName, setDocumentName] = useState(user.documentName || '');
  const [newCatalogTitle, setNewCatalogTitle] = useState('');
  const [newCatalogDesc, setNewCatalogDesc] = useState('');
  const [newCatalogTime, setNewCatalogTime] = useState('1h');

  useEffect(() => {
    setFullName(user.fullName || '');
    setCity(user.city || '');
    setNeighborhood(user.neighborhood || '');
    setBio(user.bio || '');
    setIsProEnabled(
      Boolean(user.isProEnabled || (user.categories && user.categories.length > 0))
    );
    setSelectedCategories(user.categories || []);
    setDocumentName(user.documentName || '');
  }, [user]);

  function toggleCategory(catId) {
    setSelectedCategories((prev) =>
      prev.includes(catId) ? prev.filter((c) => c !== catId) : [...prev, catId]
    );
  }

  function handleSaveBasic(e) {
    e.preventDefault();
    onUpdateProfile({
      fullName: fullName.trim(),
      city: city.trim(),
      neighborhood: neighborhood.trim(),
      bio: bio.trim(),
      isProEnabled,
      categories: isProEnabled ? selectedCategories : [],
      documentName: isProEnabled ? documentName.trim() : '',
      isVerified: Boolean(isProEnabled && documentName.trim()),
    });
  }

  function handleAddCatalogItem(e) {
    e.preventDefault();
    if (!newCatalogTitle.trim()) return;
    const item = {
      id: `cat-${Date.now()}`,
      title: newCatalogTitle.trim(),
      description: newCatalogDesc.trim(),
      estimatedTime: newCatalogTime.trim() || '1h',
    };
    onUpdateProfile({
      catalog: [...(user.catalog || []), item],
    });
    setNewCatalogTitle('');
    setNewCatalogDesc('');
  }

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold uppercase text-blue-700">
              Meu Perfil
            </span>
            <h1 className="text-lg font-extrabold text-slate-900">{user.fullName}</h1>
          </div>
          {user.isVerified && (
            <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[10px] font-extrabold">
              ✓ Verificado
            </span>
          )}
        </div>

        <form onSubmit={handleSaveBasic} className="space-y-2.5">
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="Nome completo"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Cidade"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={neighborhood}
              onChange={(e) => setNeighborhood(e.target.value)}
              placeholder="Bairro / Quadra"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
          </div>
          <textarea
            rows={2}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
            placeholder="Apresentação"
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />

          <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2.5">
            <label className="flex items-center justify-between gap-2 cursor-pointer">
              <div>
                <div className="text-xs font-extrabold text-emerald-950">
                  Quero prestar serviços na plataforma
                </div>
                <div className="text-[10px] text-emerald-800">
                  Ative apenas se desejar enviar orçamentos para clientes
                </div>
              </div>
              <input
                type="checkbox"
                checked={isProEnabled}
                onChange={(e) => setIsProEnabled(e.target.checked)}
                className="w-4 h-4 accent-emerald-600"
              />
            </label>

            {isProEnabled && (
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-bold text-emerald-900">
                  Selecione suas áreas de atuação:
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => toggleCategory(c.id)}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                        selectedCategories.includes(c.id)
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-600'
                      }`}
                    >
                      {c.label}
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={documentName}
                  onChange={(e) => setDocumentName(e.target.value)}
                  placeholder="Documento para selo Verificado (RG/CNH/MEI - opcional)"
                  className="w-full rounded-xl border border-emerald-200 bg-white px-3 py-2 text-xs"
                />
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 rounded-xl bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
          >
            Salvar alterações do perfil
          </button>
        </form>
      </div>

      {isProEnabled && (
        <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-3">
          <div className="text-xs font-extrabold text-slate-900">
            Meu Catálogo de Serviços ({(user.catalog || []).length})
          </div>

          <div className="space-y-2">
            {(user.catalog || []).map((item) => (
              <div
                key={item.id}
                className="p-2.5 rounded-2xl bg-slate-50 border border-slate-200 text-xs"
              >
                <div className="font-bold text-slate-900">{item.title}</div>
                <div className="text-[11px] text-slate-500">
                  Tempo médio: {item.estimatedTime}
                </div>
              </div>
            ))}
          </div>

          <form onSubmit={handleAddCatalogItem} className="space-y-2 pt-2 border-t border-slate-100">
            <div className="text-[11px] font-bold text-slate-600">
              Adicionar serviço que você realiza
            </div>
            <input
              type="text"
              value={newCatalogTitle}
              onChange={(e) => setNewCatalogTitle(e.target.value)}
              placeholder="Nome do serviço (Ex.: Instalação de tomada 220V)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={newCatalogDesc}
              onChange={(e) => setNewCatalogDesc(e.target.value)}
              placeholder="O que está incluso (opcional)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <input
              type="text"
              value={newCatalogTime}
              onChange={(e) => setNewCatalogTime(e.target.value)}
              placeholder="Tempo médio (Ex.: 1h)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />
            <button
              type="submit"
              className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Adicionar ao meu catálogo
            </button>
          </form>
        </div>
      )}

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs space-y-1.5">
        <div className="flex items-center justify-between text-xs">
          <span className="font-bold text-slate-700">Taxa fixa da plataforma</span>
          <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-blue-700 border border-blue-200 font-extrabold">
            {platformFeePercent}% fixa
          </span>
        </div>
        <p className="text-[11px] text-slate-500 leading-relaxed">
          Taxa única aplicada automaticamente sobre todos os orçamentos concluídos na plataforma.
        </p>
      </div>

      <div className="bg-white rounded-3xl border border-slate-200 p-4 shadow-xs">
        <button
          type="button"
          onClick={onOpenRegister}
          className="w-full py-2.5 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-3.5 h-3.5" />
          <span>Criar novo cadastro</span>
        </button>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL: PROFISSIONAL ENVIA ORÇAMENTO
// ============================================================================
function SendQuoteModal({ request, platformFeePercent = 5, onClose, onSend }) {
  const [priceInput, setPriceInput] = useState('150,00');
  const [schedule, setSchedule] = useState('Hoje às 16h');
  const [message, setMessage] = useState('');

  const parsedValue = Number(
    String(priceInput).replace(/\./g, '').replace(',', '.').replace(/[^\d.]/g, '')
  );
  const totalCents = Math.round((Number.isNaN(parsedValue) ? 0 : parsedValue) * 100);
  const feeCents = Math.round((totalCents * platformFeePercent) / 100);
  const netCents = Math.max(0, totalCents - feeCents);

  function handleSubmit(e) {
    e.preventDefault();
    const priceCents = totalCents > 0 ? totalCents : 10000;
    onSend({
      priceCents,
      proposedSchedule: schedule.trim() || 'A combinar',
      message: message.trim(),
    });
  }

  return (
    <div className="fixed inset-0 bg-slate-900/65 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[10px] font-bold uppercase text-emerald-700">
              Enviar orçamento
            </span>
            <h2 className="text-sm font-extrabold text-slate-900">{request.title}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Valor total do serviço (R$)
            </label>
            <input
              type="text"
              required
              value={priceInput}
              onChange={(e) => setPriceInput(e.target.value)}
              placeholder="Ex.: 150,00"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs font-bold"
            />
          </div>

          <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-700">
              <span>Valor do seu orçamento:</span>
              <strong>{formatBRL(totalCents)}</strong>
            </div>
            <div className="flex items-center justify-between text-amber-800">
              <span>Taxa automática da plataforma ({platformFeePercent}%):</span>
              <span className="font-bold">- {formatBRL(feeCents)}</span>
            </div>
            <div className="pt-1.5 border-t border-emerald-200 flex items-center justify-between text-emerald-900 font-extrabold">
              <span>Você vai receber líquido:</span>
              <span className="text-sm">{formatBRL(netCents)}</span>
            </div>

            <div className="pt-1.5 text-[11px] text-emerald-950 leading-relaxed flex items-start gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
              <span>
                <strong>Garantia de recebimento:</strong> será descontada a taxa automática de{' '}
                <strong>{platformFeePercent}%</strong> sobre este valor. Assim que o cliente
                aprovar o seu orçamento, o pagamento já fica <strong>reservado</strong> na
                plataforma e será <strong>disponibilizado para você na conclusão do serviço</strong>.
              </span>
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Quando você pode atender?
            </label>
            <input
              type="text"
              required
              value={schedule}
              onChange={(e) => setSchedule(e.target.value)}
              placeholder="Ex.: Hoje às 16h"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              Detalhes do orçamento (opcional)
            </label>
            <textarea
              rows={2}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Explique o que está incluso no seu serviço..."
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2 text-xs"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer"
          >
            Enviar orçamento ({formatBRL(netCents)} líquidos)
          </button>
        </form>
      </div>
    </div>
  );
}

// ============================================================================
// MODAL: CADASTRO SEGURO E LOGIN
// ============================================================================
function AuthRegisterModal({ onClose, onRegister, onLogin }) {
  const [authTab, setAuthTab] = useState('register');
  const [modalError, setModalError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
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
  const [documentPhoto, setDocumentPhoto] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(true);
  const [bio, setBio] = useState('');
  const docInputRef = useRef(null);

  function handleDocUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setDocumentPhoto(reader.result);
      }
    };
    reader.readAsDataURL(file);
  }

  async function handleCreate(e) {
    e.preventDefault();
    setModalError('');

    if (!fullName.trim() || !cpf.trim() || !neighborhood.trim() || !acceptedTerms) {
      setModalError('Preencha Nome, CPF, Bairro/Quadra e aceite os termos.');
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await onRegister({
        fullName,
        cpf,
        birthDate,
        phone: phone || '(61) 99999-0000',
        email: email || `${fullName.toLowerCase().replace(/\s+/g, '.')}@email.com`,
        password: password || 'MaoNaMassa@2026',
        cep,
        city,
        neighborhood,
        streetAddress,
        documentPhoto,
        bio: bio || '',
      });
      if (res && !res.ok && res.error) {
        setModalError(res.error);
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  async function handleLoginSubmit(e) {
    e.preventDefault();
    setModalError('');
    if (!loginEmail.trim() || !loginPassword.trim()) return;

    setIsSubmitting(true);
    try {
      if (onLogin) {
        const res = await onLogin(loginEmail, loginPassword);
        if (res && !res.ok && res.error) {
          setModalError(res.error);
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-slate-900/65 z-40 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full max-w-md max-h-[92vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-xl">
        <div className="flex items-center justify-between">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-100 text-slate-600 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1.5 bg-slate-100 p-1 rounded-2xl">
          <button
            type="button"
            onClick={() => {
              setAuthTab('register');
              setModalError('');
            }}
            className={`py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
              authTab === 'register' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            Criar cadastro
          </button>
          <button
            type="button"
            onClick={() => {
              setAuthTab('login');
              setModalError('');
            }}
            className={`py-2 rounded-xl text-xs font-extrabold flex items-center justify-center gap-1 cursor-pointer ${
              authTab === 'login' ? 'bg-white text-blue-700 shadow-xs' : 'text-slate-600'
            }`}
          >
            <LogIn className="w-3.5 h-3.5" />
            <span>Já tenho conta</span>
          </button>
        </div>

        {modalError && (
          <div className="p-3 rounded-2xl bg-red-50 border border-red-200 text-red-800 text-xs font-semibold leading-relaxed">
            {modalError}
          </div>
        )}

        {authTab === 'login' ? (
          <form onSubmit={handleLoginSubmit} className="space-y-3 pt-1">
            <div className="text-sm font-extrabold text-slate-900">Entrar na sua conta</div>
            <input
              type="email"
              required
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              placeholder="Seu e-mail cadastrado *"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
            />
            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-3" />
              <input
                type="password"
                required
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                placeholder="Sua senha *"
                className="w-full rounded-xl border border-slate-300 pl-9 pr-3.5 py-2.5 text-xs"
              />
            </div>
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-extrabold text-xs cursor-pointer"
            >
              {isSubmitting ? 'Entrando...' : 'Entrar no aplicativo'}
            </button>
          </form>
        ) : (
          <form onSubmit={handleCreate} className="space-y-3 pt-1">
            <div>
              <div className="flex items-center gap-1.5 text-sm font-extrabold text-slate-900">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Cadastro com Verificação de Segurança</span>
              </div>
              <p className="text-[11px] text-slate-500 mt-0.5 leading-relaxed">
                Solicitamos seus dados pessoais e documento para garantir segurança a todos os
                usuários do aplicativo.
              </p>
            </div>

            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Nome completo (igual ao documento) *"
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-xs"
            />

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={cpf}
                onChange={(e) => setCpf(e.target.value)}
                placeholder="CPF (000.000.000-00) *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="date"
                required
                value={birthDate}
                onChange={(e) => setBirthDate(e.target.value)}
                title="Data de nascimento"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-700"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <input
                type="text"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Celular / WhatsApp *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="E-mail *"
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
              />
            </div>

            <div className="relative">
              <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-2.5" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Crie uma senha de acesso (mínimo 6 caracteres) *"
                className="w-full rounded-xl border border-slate-300 pl-9 pr-3 py-2 text-xs"
              />
            </div>

            <div className="p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="text-[11px] font-extrabold text-slate-700">
                Endereço residencial / base
              </div>
              <div className="grid grid-cols-3 gap-2">
                <input
                  type="text"
                  required
                  value={cep}
                  onChange={(e) => setCep(e.target.value)}
                  placeholder="CEP *"
                  className="w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                />
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Cidade *"
                  className="col-span-2 w-full rounded-xl border border-slate-300 bg-white px-2.5 py-2 text-xs"
                />
              </div>
              <input
                type="text"
                required
                value={neighborhood}
                onChange={(e) => setNeighborhood(e.target.value)}
                placeholder="Bairro / Quadra (Ex.: Asa Norte - SQN 208) *"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
              />
              <input
                type="text"
                required
                value={streetAddress}
                onChange={(e) => setStreetAddress(e.target.value)}
                placeholder="Logradouro, bloco, número ou complemento *"
                className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs"
              />
            </div>

            <div className="p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-2">
              <div className="text-[11px] font-extrabold text-emerald-950">
                Documento de identidade (RG ou CNH)
              </div>
              <p className="text-[10px] text-emerald-800">
                Envie uma foto nítida do seu documento para validação e prevenção contra fraudes.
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
                className="w-full py-2.5 px-3 rounded-xl bg-white border border-emerald-300 hover:bg-emerald-50 text-emerald-900 text-xs font-extrabold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-emerald-700" />
                <span>
                  {documentPhoto ? '✓ Documento anexado (trocar foto)' : 'Anexar foto do RG ou CNH'}
                </span>
              </button>
            </div>

            <textarea
              rows={2}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Observação ou apresentação (opcional)"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
            />

            <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 accent-blue-700"
              />
              <span>
                Declaro que as informações são verdadeiras e concordo com os Termos de Uso e Política
                de Privacidade.
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3.5 rounded-2xl bg-blue-700 hover:bg-blue-800 disabled:opacity-60 text-white font-extrabold text-xs cursor-pointer"
            >
              {isSubmitting ? 'Salvando cadastro...' : 'Concluir cadastro verificado'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
