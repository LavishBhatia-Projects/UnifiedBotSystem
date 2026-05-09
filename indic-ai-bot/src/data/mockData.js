import {
  Activity,
  Bot,
  Globe2,
  Instagram,
  MessageSquareMore,
  MessagesSquare,
  Sparkles,
  SquareTerminal,
  Send,
  ShieldCheck,
  TimerReset,
  Zap,
} from 'lucide-react';

export const summaryStats = [
  { label: 'Total Messages', value: 48216, suffix: '+', delta: '+12.4%', icon: MessagesSquare },
  { label: 'Active Sessions', value: 128, suffix: '', delta: '+8 today', icon: Activity },
  { label: 'Avg Response Time', value: 1.9, suffix: 's', delta: '-18%', icon: TimerReset },
  { label: 'Uptime', value: 99.98, suffix: '%', delta: 'Stable', icon: ShieldCheck },
];

export const platformCards = [
  {
    id: 'telegram',
    name: 'Telegram',
    accent: '#00f5ff',
    accentSoft: 'rgba(0, 245, 255, 0.16)',
    icon: Send,
    connected: true,
    messages: 18240,
    lastActive: '2m ago',
    sessions: 42,
    description: 'Broadcasts, group replies, and command-driven automation.',
    action: 'View Logs',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    accent: '#ff2d78',
    accentSoft: 'rgba(255, 45, 120, 0.16)',
    icon: Instagram,
    connected: true,
    messages: 13902,
    lastActive: '7m ago',
    sessions: 35,
    description: 'DM auto-replies, lead capture, and story-triggered workflows.',
    action: 'Configure',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    accent: '#25d366',
    accentSoft: 'rgba(37, 211, 102, 0.16)',
    icon: MessageSquareMore,
    connected: false,
    messages: 16074,
    lastActive: '18m ago',
    sessions: 51,
    description: 'Support flows, media handling, and contact-specific routing.',
    action: 'Configure',
  },
];

export const activityFeed = [
  {
    id: 1,
    platform: 'Telegram',
    accent: '#00f5ff',
    user: '@nova_ops',
    message: 'Requested bulk campaign status and got an instant summary.',
    time: 'Just now',
  },
  {
    id: 2,
    platform: 'Instagram',
    accent: '#ff2d78',
    user: 'lead.form.dm',
    message: 'Captured an inbound lead and queued persona-aware follow-up.',
    time: '12s ago',
  },
  {
    id: 3,
    platform: 'WhatsApp',
    accent: '#25d366',
    user: '+91 98XXXXXX12',
    message: 'Answered pricing, then escalated to a human handoff.',
    time: '28s ago',
  },
  {
    id: 4,
    platform: 'Telegram',
    accent: '#00f5ff',
    user: '@team_grid',
    message: 'Auto-tagged a support thread with the keyword trigger: refund.',
    time: '41s ago',
  },
  {
    id: 5,
    platform: 'Instagram',
    accent: '#ff2d78',
    user: 'story.reply',
    message: 'Media response matched the configured brand voice perfectly.',
    time: '58s ago',
  },
  {
    id: 6,
    platform: 'WhatsApp',
    accent: '#25d366',
    user: 'vip_customer',
    message: 'Resolved an order status query in under two seconds.',
    time: '1m ago',
  },
];

export const platformShare = [
  { label: 'Telegram', value: 43, accent: '#00f5ff' },
  { label: 'Instagram', value: 31, accent: '#ff2d78' },
  { label: 'WhatsApp', value: 26, accent: '#25d366' },
];

export const analyticsSeries = {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  telegram: [1480, 1720, 1635, 1900, 2210, 2490, 2380],
  instagram: [960, 1110, 1240, 1370, 1455, 1510, 1605],
  whatsapp: [1220, 1310, 1400, 1515, 1655, 1720, 1810],
};

export const keywordLeaderboard = [
  { keyword: 'pricing', count: 1821, platform: 'Telegram' },
  { keyword: 'support', count: 1534, platform: 'WhatsApp' },
  { keyword: 'demo', count: 1188, platform: 'Instagram' },
  { keyword: 'refund', count: 1022, platform: 'Telegram' },
  { keyword: 'shipping', count: 907, platform: 'WhatsApp' },
];

export const heatmapHours = [
  12, 18, 24, 28, 34, 43, 55, 62, 74, 89, 96, 102, 118, 124, 112, 106, 99, 88, 81, 67, 56, 42, 31, 22,
];

export const botSections = [
  { id: 'general', label: 'General Settings', icon: Globe2 },
  { id: 'auto-reply', label: 'Auto-Reply Rules', icon: Sparkles },
  { id: 'keywords', label: 'Keyword Triggers', icon: Zap },
  { id: 'persona', label: 'AI Persona', icon: Bot },
  { id: 'platforms', label: 'Platform-Specific Settings', icon: SquareTerminal },
];

export const keywordRules = [
  { id: 1, keyword: 'pricing', response: 'Send the plan breakdown and a short feature comparison.', channel: 'Telegram' },
  { id: 2, keyword: 'demo', response: 'Offer a booking link and ask for preferred time slot.', channel: 'Instagram' },
  { id: 3, keyword: 'support', response: 'Route to support queue, then suggest the help center article.', channel: 'WhatsApp' },
];

export const logs = [
  {
    id: 1001,
    platform: 'Telegram',
    date: '2026-05-02 09:12',
    status: 'answered',
    contact: '@aurora_foundry',
    summary: 'Automated a campaign status reply with document links.',
    thread: [
      { from: 'User', text: 'Can you share the latest campaign status?' },
      { from: 'Bot', text: 'Absolutely. The current campaign is at 82% completion and the creative queue is clear.' },
      { from: 'User', text: 'Great, send the report.' },
      { from: 'Bot', text: 'Done. I sent the report bundle and highlighted the key deltas.' },
    ],
  },
  {
    id: 1002,
    platform: 'Instagram',
    date: '2026-05-02 09:41',
    status: 'pending',
    contact: 'lead.form.dm',
    summary: 'New lead asked for pricing and feature details.',
    thread: [
      { from: 'User', text: 'What is the starting price for the plan?' },
      { from: 'Bot', text: 'I can share that. Do you want monthly or yearly billing?' },
    ],
  },
  {
    id: 1003,
    platform: 'WhatsApp',
    date: '2026-05-02 10:03',
    status: 'failed',
    contact: '+91 98XXXXXX12',
    summary: 'Media response exceeded the current send limit.',
    thread: [
      { from: 'User', text: 'Please resend the invoice screenshot.' },
      { from: 'Bot', text: 'I am preparing that now.' },
      { from: 'System', text: 'Message delivery failed due to media timeout.' },
    ],
  },
  {
    id: 1004,
    platform: 'Telegram',
    date: '2026-05-02 10:24',
    status: 'answered',
    contact: '@team_grid',
    summary: 'Keyword trigger resolved a refund request with escalation fallback.',
    thread: [
      { from: 'User', text: 'I need a refund update.' },
      { from: 'Bot', text: 'I found your order and shared the refund ETA with support.' },
    ],
  },
];
