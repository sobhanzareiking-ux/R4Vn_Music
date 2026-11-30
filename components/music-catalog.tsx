'use client'

import { useMemo, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { TrackCard } from '@/components/track-card'
import { CATALOG, GENRES } from '@/data/catalog'

export function MusicCatalog() {
  const params = useSearchParams()
  const query = (params.get('q') ?? '').trim().toLowerCase()
  const [genre, setGenre] = useState<(typeof GENRES)[number]>('All')

  const filtered = useMemo(
    () =>
      CATALOG.filter(
        (t) =>
          (genre === 'All' || t.genre === genre) &&
          (!query || t.title.toLowerCase().includes(query) || t.artist.toLowerCase().includes(query)),
      ),
    [query, genre],
  )

  return (
    <>
      <div role="group" aria-label="Filter by genre" className="flex flex-wrap gap-2">
        {GENRES.map((g) => (
          <button
            key={g}
            type="button"
            onClick={() => setGenre(g)}
            aria-pressed={genre === g}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              genre === g
                ? 'border-primary bg-primary text-primary-foreground'
                : 'border-border text-muted-foreground hover:border-primary/60 hover:text-foreground'
            }`}
          >
            {g}
          </button>
        ))}
      </div>
      {query && (
        <p className="mt-4 text-sm text-muted-foreground">
          Results for &quot;{query}&quot;: {filtered.length}
        </p>
      )}
      {filtered.length === 0 ? (
        <p className="mt-12 text-center text-muted-foreground">No tracks found.</p>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((t) => (
            <TrackCard key={t.id} track={t} />
          ))}
        </div>
      )}
    </>
  )
}
