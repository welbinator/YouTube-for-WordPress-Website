import { 
  Layout, 
  Youtube, 
  Database, 
  Lock, 
  RefreshCw, 
  ListVideo, 
  Search,
  MonitorPlay,
  Zap,
  CheckCircle2
} from 'lucide-react';
import { Feature, UseCase, Step, FaqItem } from './types';

export const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Use Cases', href: '#use-cases' },
  { label: 'How It Works', href: '#how-it-works' },
  { label: 'FAQ', href: '#faq' },
];

export const FEATURES: Feature[] = [
  {
    title: 'Gutenberg Blocks',
    description: 'Drag and drop YouTube Feeds and Live Status blocks directly into your posts. No shortcodes needed.',
    icon: Layout,
  },
  {
    title: 'Video Post Type',
    description: 'Import videos as actual WordPress posts. Manage them with the same tools you use for blogs.',
    icon: Database,
  },
  {
    title: 'Auto-Sync',
    description: 'Keep your site fresh. The plugin automatically detects new uploads and adds them to your site.',
    icon: RefreshCw,
  },
  {
    title: 'Playlist Taxonomy',
    description: 'Organize videos automatically. YouTube playlists are converted to WordPress taxonomies.',
    icon: ListVideo,
  },
  {
    title: 'Live Detection',
    description: 'Automatically switch content when you go live. Show a "Live Now" banner instantly.',
    icon: MonitorPlay,
  },
  {
    title: 'Secure Storage',
    description: 'Military-grade Sodium encryption keeps your YouTube API credentials safe.',
    icon: Lock,
  },
];

export const USE_CASES: UseCase[] = [
  {
    title: 'Video Blog',
    role: 'Content Creators',
    description: 'Transform your WordPress site into a video hub. Every new YouTube upload automatically becomes a blog post, boosting SEO and keeping fans engaged on YOUR platform.',
    features: ['Auto-import new uploads', 'SEO-friendly post structure', 'Grid layouts'],
    image: 'https://picsum.photos/800/600?random=1',
  },
  {
    title: 'Sermon Library',
    role: 'Churches',
    description: 'Manage your sermon library effortlessly. Organize by series using playlists, and let the homepage automatically update when Sunday service goes live.',
    features: ['Playlist organization', 'Live stream detection', 'Searchable archives'],
    image: 'https://picsum.photos/800/600?random=2',
  },
  {
    title: 'Course Materials',
    role: 'Educators',
    description: 'Build a learning portal. Group educational videos by topic and present them in a distraction-free environment for your students.',
    features: ['Distraction-free player', 'Topic categorization', 'Bulk import library'],
    image: 'https://picsum.photos/800/600?random=3',
  },
];

export const STEPS: Step[] = [
  {
    number: '01',
    title: 'Install Plugin',
    description: 'Download "YouTube for WordPress" directly from the official WordPress directory and activate it.',
  },
  {
    number: '02',
    title: 'Connect API',
    description: 'Enter your free YouTube Data API key. We guide you through the process and encrypt it safely.',
  },
  {
    number: '03',
    title: 'Start Publishing',
    description: 'Use the "Import" tab to fetch your library, or drag a "YouTube Feed" block onto any page.',
  },
];

export const FAQS: FaqItem[] = [
  {
    question: 'Is this plugin really free?',
    answer: 'Yes! The core plugin is open-source and available for free on the WordPress repository. We believe in empowering creators.',
  },
  {
    question: 'Does it slow down my website?',
    answer: 'No. We use intelligent caching to minimize API calls to YouTube. Thumbnails are optimized, and the player only loads when requested (facade mode).',
  },
  {
    question: 'Do I need a paid YouTube API key?',
    answer: 'No. The standard YouTube Data API v3 is free with a generous quota that is sufficient for 99% of websites.',
  },
  {
    question: 'Can I customize the design?',
    answer: 'Absolutely. Our blocks support standard WordPress styling controls, and developer-friendly templates allow for full CSS customization.',
  },
];