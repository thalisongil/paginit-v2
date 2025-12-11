import { create } from 'zustand'

interface CanvasStore {
  cols: number
  rows: number
  gap: number
  zoom: number
  paginationType: 'standard' | 'offset' | 'hexagonal'
  setCols: (cols: number) => void
  setRows: (rows: number) => void
  setGap: (gap: number) => void
  setZoom: (zoom: number) => void
  setPaginationType: (type: 'standard' | 'offset' | 'hexagonal') => void
}

export const useCanvasStore = create<CanvasStore>((set) => ({
  cols: 2,
  rows: 2,
  gap: 0,
  zoom: 100,
  paginationType: 'standard',
  setCols: (cols) => set({ cols }),
  setRows: (rows) => set({ rows }),
  setGap: (gap) => set({ gap }),
  setZoom: (zoom) => set({ zoom }),
  setPaginationType: (type) => set({ paginationType: type }),
}))