import { Branches, Hub, Padlock, Stack } from '@lucasmarkes/hairline/react'
import type { FigureName } from '../types'

const FIGURES = {
  hub: { Component: Hub, label: 'A hub with tiles around it; the tile under the pointer rises.' },
  branches: { Component: Branches, label: 'A commit graph; the commit under the pointer rises with its history.' },
  stack: { Component: Stack, label: 'A stack of frames; the pointer picks one and the frames above lift away.' },
  padlock: { Component: Padlock, label: 'A padlock whose shackle lifts as the pointer comes near.' },
} as const

export function Figure({ name }: { name: FigureName }) {
  const { Component, label } = FIGURES[name]
  return (
    <div className="figure">
      <Component intensity={0.6} label={label} play />
    </div>
  )
}
