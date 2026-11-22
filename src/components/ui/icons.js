/**
 * Named icon map so data files can reference icons by string
 * (keeps content files free of component imports).
 */
import {
  BookOpenCheck,
  FlaskConical,
  Hand,
  HeartHandshake,
  MessagesSquare,
  Monitor,
  Palette,
  Puzzle,
  ShieldCheck,
  Sprout,
} from 'lucide-react'

export const iconMap = {
  BookOpenCheck,
  FlaskConical,
  Hand,
  HeartHandshake,
  MessagesSquare,
  Monitor,
  Palette,
  Puzzle,
  ShieldCheck,
  Sprout,
}

export const getIcon = (name) => iconMap[name] ?? BookOpenCheck
