import { useEffect } from 'react'

export function useTitle(title: string, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} — GG` : 'GG — Discover your next favorite'
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
