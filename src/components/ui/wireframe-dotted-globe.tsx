"use client"

import { useEffect, useRef, useState } from "react"
import * as d3 from "d3"
import type { GeoPermissibleObjects } from "d3"
import type { PulseEvent } from "@/data/global-pulse"

interface RotatingEarthProps {
  width?: number
  height?: number
  className?: string
  events?: PulseEvent[]
  selectedEventId?: string | null
  focusCoordinate?: [number, number]
  onSelectEvent?: (event: PulseEvent) => void
}

type Ring = [number, number][]
type PolygonCoordinates = Ring[]

interface LandFeature {
  type: "Feature"
  properties?: {
    featurecla?: string
  }
  geometry:
    | {
        type: "Polygon"
        coordinates: PolygonCoordinates
      }
    | {
        type: "MultiPolygon"
        coordinates: PolygonCoordinates[]
      }
}

interface LandFeatureCollection {
  type: "FeatureCollection"
  features: LandFeature[]
}

interface DotData {
  lng: number
  lat: number
}

interface MarkerPosition {
  id: string
  x: number
  y: number
  visible: boolean
}

let cachedLandFeatures: LandFeatureCollection | null = null
let cachedDots: DotData[] | null = null

export default function RotatingEarth({
  width = 860,
  height = 640,
  className = "",
  events = [],
  selectedEventId = null,
  focusCoordinate,
  onSelectEvent,
}: RotatingEarthProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const rotationRef = useRef<[number, number]>([0, -8])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [markerPositions, setMarkerPositions] = useState<MarkerPosition[]>([])
  const [canvasSize, setCanvasSize] = useState({ width, height })

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const context = canvas.getContext("2d")
    if (!context) return

    let isMounted = true
    const containerWidth = Math.max(280, Math.min(width, window.innerWidth - 32))
    const containerHeight = Math.max(300, Math.min(height, window.innerHeight - 120))
    const radius = Math.min(containerWidth, containerHeight) / 2.35

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = containerWidth * dpr
    canvas.height = containerHeight * dpr
    canvas.style.width = `${containerWidth}px`
    canvas.style.height = `${containerHeight}px`
    setCanvasSize({ width: containerWidth, height: containerHeight })
    context.scale(dpr, dpr)

    const projection = d3
      .geoOrthographic()
      .scale(radius)
      .translate([containerWidth / 2, containerHeight / 2])
      .clipAngle(90)

    const path = d3.geoPath().projection(projection).context(context)
    const graticule = d3.geoGraticule()
    const targetRotation: [number, number] | null = focusCoordinate
      ? [-focusCoordinate[0], -focusCoordinate[1]]
      : null
    const rotation = rotationRef.current
    const allDots: DotData[] = []
    let landFeatures: LandFeatureCollection | null = null
    let autoRotate = true
    let isSettlingOnTarget = targetRotation !== null

    const pointInPolygon = (point: [number, number], polygon: Ring): boolean => {
      const [x, y] = point
      let inside = false

      for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [xi, yi] = polygon[i]
        const [xj, yj] = polygon[j]

        if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) {
          inside = !inside
        }
      }

      return inside
    }

    const pointInFeature = (point: [number, number], feature: LandFeature): boolean => {
      const geometry = feature.geometry

      if (geometry.type === "Polygon") {
        const coordinates = geometry.coordinates
        if (!pointInPolygon(point, coordinates[0])) return false

        for (let i = 1; i < coordinates.length; i++) {
          if (pointInPolygon(point, coordinates[i])) return false
        }

        return true
      }

      for (const polygon of geometry.coordinates) {
        if (pointInPolygon(point, polygon[0])) {
          let inHole = false

          for (let i = 1; i < polygon.length; i++) {
            if (pointInPolygon(point, polygon[i])) {
              inHole = true
              break
            }
          }

          if (!inHole) return true
        }
      }

      return false
    }

    const generateDotsInPolygon = (feature: LandFeature, dotSpacing = 20) => {
      const dots: [number, number][] = []
      const [[minLng, minLat], [maxLng, maxLat]] = d3.geoBounds(feature as GeoPermissibleObjects)
      const stepSize = dotSpacing * 0.08

      for (let lng = minLng; lng <= maxLng; lng += stepSize) {
        for (let lat = minLat; lat <= maxLat; lat += stepSize) {
          const point: [number, number] = [lng, lat]
          if (pointInFeature(point, feature)) dots.push(point)
        }
      }

      return dots
    }

    const updateMarkerPositions = () => {
      const currentRotation = projection.rotate()
      const center: [number, number] = [-currentRotation[0], -currentRotation[1]]

      const nextPositions = events.map((event) => {
        const [lat, lng] = event.location
        const projected = projection([lng, lat])
        const visible = d3.geoDistance([lng, lat], center) <= Math.PI / 2

        return {
          id: event.id,
          x: projected?.[0] ?? -100,
          y: projected?.[1] ?? -100,
          visible:
            visible &&
            Boolean(projected) &&
            projected![0] >= 0 &&
            projected![0] <= containerWidth &&
            projected![1] >= 0 &&
            projected![1] <= containerHeight,
        }
      })

      if (isMounted) setMarkerPositions(nextPositions)
    }

    const render = () => {
      context.clearRect(0, 0, containerWidth, containerHeight)

      const currentScale = projection.scale()
      const scaleFactor = currentScale / radius

      context.beginPath()
      context.arc(containerWidth / 2, containerHeight / 2, currentScale + 18, 0, 2 * Math.PI)
      const halo = context.createRadialGradient(
        containerWidth / 2,
        containerHeight / 2,
        currentScale * 0.72,
        containerWidth / 2,
        containerHeight / 2,
        currentScale + 18,
      )
      halo.addColorStop(0, "rgba(12, 16, 20, 0)")
      halo.addColorStop(1, "rgba(80, 212, 226, 0.14)")
      context.fillStyle = halo
      context.fill()

      context.beginPath()
      context.arc(containerWidth / 2, containerHeight / 2, currentScale, 0, 2 * Math.PI)
      context.fillStyle = "#050607"
      context.fill()
      context.strokeStyle = "rgba(255, 255, 255, 0.74)"
      context.lineWidth = 1.2 * scaleFactor
      context.stroke()

      if (landFeatures) {
        context.beginPath()
        path(graticule() as GeoPermissibleObjects)
        context.strokeStyle = "rgba(255, 255, 255, 0.18)"
        context.lineWidth = 0.8 * scaleFactor
        context.stroke()

        context.beginPath()
        landFeatures.features.forEach((feature) => {
          path(feature as GeoPermissibleObjects)
        })
        context.strokeStyle = "rgba(255, 255, 255, 0.82)"
        context.lineWidth = 0.75 * scaleFactor
        context.stroke()

        allDots.forEach((dot) => {
          const projected = projection([dot.lng, dot.lat])
          if (
            projected &&
            projected[0] >= 0 &&
            projected[0] <= containerWidth &&
            projected[1] >= 0 &&
            projected[1] <= containerHeight
          ) {
            context.beginPath()
            context.arc(projected[0], projected[1], 1.05 * scaleFactor, 0, 2 * Math.PI)
            context.fillStyle = "rgba(190, 195, 200, 0.58)"
            context.fill()
          }
        })
      }

      updateMarkerPositions()
    }

    const loadWorldData = async () => {
      try {
        setIsLoading(true)
        setError(null)

        if (cachedLandFeatures && cachedDots) {
          landFeatures = cachedLandFeatures
          allDots.push(...cachedDots)
          render()
          setIsLoading(false)
          return
        }

        const response = await fetch(
          "https://raw.githubusercontent.com/martynafford/natural-earth-geojson/refs/heads/master/110m/physical/ne_110m_land.json",
        )
        if (!response.ok) throw new Error("Failed to load land data")

        const data = (await response.json()) as LandFeatureCollection
        if (!isMounted) return

        landFeatures = data
        landFeatures.features.forEach((feature) => {
          const dots = generateDotsInPolygon(feature, 20)
          dots.forEach(([lng, lat]) => {
            allDots.push({ lng, lat })
          })
        })

        cachedLandFeatures = data
        cachedDots = [...allDots]

        render()
        setIsLoading(false)
      } catch {
        if (!isMounted) return
        setError("Failed to load land map data")
        setIsLoading(false)
      }
    }

    const rotate = () => {
      if (targetRotation && isSettlingOnTarget) {
        rotation[0] += (targetRotation[0] - rotation[0]) * 0.055
        rotation[1] += (targetRotation[1] - rotation[1]) * 0.055

        const deltaLng = Math.abs(targetRotation[0] - rotation[0])
        const deltaLat = Math.abs(targetRotation[1] - rotation[1])
        if (deltaLng + deltaLat < 1.2) {
          isSettlingOnTarget = false
        }
      } else if (autoRotate) {
        rotation[0] += 0.2
      }

      projection.rotate(rotation)
      rotationRef.current = rotation
      render()
    }

    const rotationTimer = d3.timer(rotate)

    const handleMouseDown = (event: MouseEvent) => {
      autoRotate = false
      const startX = event.clientX
      const startY = event.clientY
      const startRotation: [number, number] = [...rotation]

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const sensitivity = 0.38
        const dx = moveEvent.clientX - startX
        const dy = moveEvent.clientY - startY

        rotation[0] = startRotation[0] + dx * sensitivity
        rotation[1] = Math.max(-90, Math.min(90, startRotation[1] - dy * sensitivity))

        projection.rotate(rotation)
        render()
      }

      const handleMouseUp = () => {
        document.removeEventListener("mousemove", handleMouseMove)
        document.removeEventListener("mouseup", handleMouseUp)

        window.setTimeout(() => {
          autoRotate = true
          isSettlingOnTarget = false
        }, 450)
      }

      document.addEventListener("mousemove", handleMouseMove)
      document.addEventListener("mouseup", handleMouseUp)
    }

    const handleWheel = (event: WheelEvent) => {
      event.preventDefault()
      const scaleFactor = event.deltaY > 0 ? 0.92 : 1.08
      const nextRadius = Math.max(radius * 0.68, Math.min(radius * 1.9, projection.scale() * scaleFactor))
      projection.scale(nextRadius)
      render()
    }

    canvas.addEventListener("mousedown", handleMouseDown)
    canvas.addEventListener("wheel", handleWheel, { passive: false })

    loadWorldData()

    return () => {
      isMounted = false
      rotationTimer.stop()
      canvas.removeEventListener("mousedown", handleMouseDown)
      canvas.removeEventListener("wheel", handleWheel)
    }
  }, [events, focusCoordinate, height, width])

  const markerMap = new Map(markerPositions.map((marker) => [marker.id, marker]))

  if (error) {
    return (
      <div className={`dark flex min-h-[360px] items-center justify-center rounded-[1.5rem] bg-card p-8 ${className}`}>
        <div className="text-center">
          <p className="mb-2 font-semibold text-destructive">Error loading Earth visualization</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className={`relative isolate flex justify-center overflow-visible ${className}`}>
      <div
        className="relative"
        style={{
          width: canvasSize.width,
          height: canvasSize.height,
          maxWidth: "100%",
        }}
      >
        <canvas
          ref={canvasRef}
          className="block max-w-full cursor-grab bg-transparent active:cursor-grabbing"
          style={{ height: "auto" }}
        />
        {events.map((event) => {
          const marker = markerMap.get(event.id)
          const isActive = selectedEventId === event.id

          return (
            <button
              key={event.id}
              type="button"
              aria-label={event.title}
              onClick={() => onSelectEvent?.(event)}
              className={`absolute h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full transition duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                marker?.visible ? "scale-100 opacity-100" : "pointer-events-none scale-50 opacity-0"
              }`}
              style={{
                left: marker?.x ?? -100,
                top: marker?.y ?? -100,
              }}
            >
              <span
                className={`absolute inset-0 rounded-full border ${
                  isActive ? "border-cyan-50" : "border-cyan-200/80"
                } animate-[pulse_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite]`}
              />
              <span className="absolute inset-2 rounded-full border border-cyan-100/80 bg-cyan-300/15" />
              <span
                className={`absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 ring-[#050607] ${
                  isActive ? "bg-white" : "bg-cyan-200"
                }`}
              />
            </button>
          )
        })}
      </div>
      {isLoading ? (
        <div className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto flex w-max items-center gap-3 rounded-full bg-[#08090b]/90 px-4 py-2 text-xs text-zinc-400 ring-1 ring-white/10">
          <span className="h-1.5 w-12 overflow-hidden rounded-full bg-white/10">
            <span className="block h-full w-1/2 animate-[pulse_1.2s_cubic-bezier(0.22,1,0.36,1)_infinite] rounded-full bg-cyan-200/70" />
          </span>
          Loading land mesh
        </div>
      ) : (
        <div className="pointer-events-none absolute bottom-5 left-5 rounded-lg bg-[#08090b]/90 px-3 py-2 text-xs text-zinc-400 ring-1 ring-white/10">
          Drag to rotate / Scroll to zoom
        </div>
      )}
    </div>
  )
}
