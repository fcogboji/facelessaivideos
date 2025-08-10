import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCredits(credits: number): string {
  return credits.toLocaleString()
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}

export function truncateText(text: string, length: number): string {
  if (text.length <= length) return text
  return text.substring(0, length) + '...'
}

export const videoStyles = [
  { value: 'realistic', label: 'Realistic', description: 'Photorealistic AI images' },
  { value: 'anime', label: 'Anime', description: 'Japanese animation style' },
  { value: 'cartoon', label: 'Cartoon', description: 'Western cartoon style' },
  { value: 'ink', label: 'Japanese Ink', description: 'Traditional ink painting' },
  { value: 'oil_painting', label: 'Oil Painting', description: 'Classical oil painting' },
  { value: 'watercolor', label: 'Watercolor', description: 'Watercolor painting' },
]

export const voiceOptions = [
  { value: 'Adam', label: 'Adam', description: 'Male, middle-aged' },
  { value: 'Charlotte', label: 'Charlotte', description: 'Female, young' },
  { value: 'Will', label: 'Will', description: 'Male, young' },
  { value: 'Bryan', label: 'Bryan', description: 'Male, old' },
  { value: 'Audrey', label: 'Audrey', description: 'Female, middle-aged' },
  { value: 'Josh', label: 'Josh', description: 'Narration, Deep, Young' },
]

export const musicOptions = [
  { value: 'Ghost Arpeggios', label: 'Ghost Arpeggios', description: 'Violin, Scary' },
  { value: 'Epic Cinematic', label: 'Epic Cinematic', description: 'Orchestra, Dramatic' },
  { value: 'Ambient Space', label: 'Ambient Space', description: 'Synthesizer, Peaceful' },
  { value: 'Medieval Fantasy', label: 'Medieval Fantasy', description: 'Lute, Mystical' },
  { value: 'Modern Beat', label: 'Modern Beat', description: 'Electronic, Energetic' },
]
