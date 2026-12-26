import type { RefObject } from 'react'

export type TabId = 'home' | 'projects' | 'skills' | 'experience' | 'contact'
export type Kind = 'app' | 'web'
export type Link = [label: string, href: string]
export type Go = (id: TabId) => void

export interface Shot { src: string; w: number; h: number }

// How far the page has read into the open tab, and whether the visitor took over.
export type Drive = RefObject<{ tab: TabId; y: number; hand: boolean }>
