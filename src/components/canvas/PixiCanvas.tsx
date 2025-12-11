'use client'

import { useEffect, useRef } from 'react'
import * as PIXI from 'pixi.js'
import { useCanvasStore } from '@/lib/stores/useCanvasStore'
import { useImagesStore } from '@/lib/stores/useImagesStore'

export function PixiCanvas() {
  const canvasRef = useRef<HTMLDivElement>(null)
  const appRef = useRef<PIXI.Application | null>(null)
  
  const { cols, rows, gap } = useCanvasStore()
  const { images } = useImagesStore()

  useEffect(() => {
    if (!canvasRef.current) return

    // Inicializar PixiJS
    const app = new PIXI.Application({
      width: 800,
      height: 600,
      backgroundColor: 0xffffff,
      antialias: true,
    })

    canvasRef.current.appendChild(app.view as HTMLCanvasElement)
    appRef.current = app

    // Cleanup
    return () => {
      app.destroy(true, { children: true })
    }
  }, [])

  useEffect(() => {
    if (!appRef.current) return

    // Limpar stage
    appRef.current.stage.removeChildren()

    // Renderizar grid
    // TODO: Implementar lógica de renderização
    
  }, [cols, rows, gap, images])

  return (
    <div 
      ref={canvasRef} 
      className="w-full h-full flex items-center justify-center"
    />
  )
}