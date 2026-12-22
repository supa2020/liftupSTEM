import categoriesData from '@/src/data/categories.json'
import learnData from '@/src/data/learn-items.json'
import programsData from '@/src/data/programs.json'
import labNotesData from '@/src/data/lab-notes.json'
import siteData from '@/src/data/site.json'

export type Status = 'Idea' | 'Exploring' | 'In Development'
export type CategoryId = 'ai-robotics' | 'health-biomed' | 'community-outreach'

export interface Category { id: CategoryId; label: string; color: string; icon: string; description: string }
export interface LearnItem { title: string; category: CategoryId; description: string; status: Status; link?: string }
export interface Program { title: string; category: CategoryId; status: Status; description: string; serves: string; link?: string }
export interface LabNote { title: string; category: CategoryId; tried: string; happened: string; change: string }
export interface Resource { title: string; description: string; href: string }
export interface SiteConfig { getInvolvedFormUrl: string; resources: Resource[] }

export const categories = (categoriesData ?? []) as Category[]
export const learnItems = (learnData ?? []) as LearnItem[]
export const programs = (programsData ?? []) as Program[]
export const labNotes = (labNotesData ?? []) as LabNote[]
export const siteConfig = (siteData ?? { getInvolvedFormUrl: '', resources: [] }) as SiteConfig

export function getCategory(id?: string): Category | undefined {
  return categories?.find?.((c: Category) => c?.id === id)
}
