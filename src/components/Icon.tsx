import {
  Scissors,
  Clock,
  Sparkles,
  MapPin,
  Star,
  Award,
  ShieldCheck,
  Heart,
  Zap,
  Users,
  Phone,
  Calendar,
  CalendarCheck,
  ThumbsUp,
  Gem,
  type LucideProps,
} from 'lucide-react'

/**
 * Registry of the lucide-react icons that config `features` may reference by
 * name. Add an icon here to make it available in `src/config/*`.
 */
const ICONS = {
  Scissors,
  Clock,
  Sparkles,
  MapPin,
  Star,
  Award,
  ShieldCheck,
  Heart,
  Zap,
  Users,
  Phone,
  Calendar,
  CalendarCheck,
  ThumbsUp,
  Gem,
}

export type IconName = keyof typeof ICONS

export default function Icon({ name, ...props }: { name: string } & LucideProps) {
  const Component = (ICONS as Record<string, typeof Scissors>)[name] ?? Sparkles
  return <Component aria-hidden="true" {...props} />
}
