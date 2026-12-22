'use client'

import Image from 'next/image'
import { GraduationCap, Home, School } from 'lucide-react'
import { useRef } from 'react'
import { useLanguage } from '@/contexts/LanguageContext'
import { gsap, prefersReducedMotion, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'
import {
  ecosystemLayout,
  pointsToViewBox,
  resolveConnectorPoints,
  resolveHubTitlePos,
  resolveNodeLabelPos,
  roundedOrthoPath,
  PRODUCT_META,
  type EcosystemLayout,
  type EcosystemNodeId,
  type HubLayout,
  type NodeLayout,
} from '@/data/ecosystem-layout'

export type EcosystemLabels = {
  schoolLabel: string
  homeLabel: string
  schoolTagline: string
  homeTagline: string
  title: string
}

/** Node reveal order (hub-adjacent first, then floaters). */
const NODE_ORDER: EcosystemNodeId[] = [
  'dashboard',
  'school',
  'class',
  'mon',
  'home',
  'parent',
  'pub',
  'smart-pen',
]

function ConnectorLines({ layout }: { layout: EcosystemLayout }) {
  const paths = layout.connectors
    .map((c) => {
      const pts = resolveConnectorPoints(layout, c)
      if (pts.length < 2) return null
      return roundedOrthoPath(pointsToViewBox(pts), layout.cornerRadius)
    })
    .filter(Boolean) as string[]

  return (
    <svg
      viewBox="0 0 1000 1000"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-0 z-[5] h-full w-full"
      aria-hidden
    >
      <g
        fill="none"
        stroke="#7A3FA0"
        strokeWidth={layout.strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      >
        {paths.map((d, i) => (
          <path key={i} data-eco="connector" d={d} />
        ))}
      </g>
    </svg>
  )
}

function ZoneHeader({
  type,
  label,
  x,
  y,
}: {
  type: 'school' | 'home'
  label: string
  x: number
  y: number
}) {
  const isSchool = type === 'school'
  const Icon = isSchool ? School : Home
  return (
    <div
      className="absolute z-20 flex -translate-y-1/2 items-center gap-[clamp(6px,0.7vw,12px)]"
      style={{ left: `${x}%`, top: `${y}%` }}
    >
      <div
        data-eco={isSchool ? 'zone-header-school' : 'zone-header-home'}
        className="flex items-center gap-[clamp(6px,0.7vw,12px)] will-change-transform"
      >
        <span
          className={cn(
            'flex aspect-square w-[clamp(28px,3vw,44px)] items-center justify-center rounded-full',
            isSchool ? 'bg-[#5B2A86]' : 'bg-[#E4198C]',
          )}
        >
          <Icon className="h-[55%] w-[55%] text-white" strokeWidth={2.2} />
        </span>
        <span
          className={cn(
            'font-poppins text-[clamp(15px,1.6vw,24px)] font-extrabold',
            isSchool ? 'text-[#5B2A86]' : 'text-[#B61B78]',
          )}
        >
          {label}
        </span>
      </div>
    </div>
  )
}

function ZoneBanner({ type, children }: { type: 'school' | 'home'; children: React.ReactNode }) {
  const isSchool = type === 'school'
  const Icon = isSchool ? GraduationCap : Home
  const text = String(children).replace(/\n/g, ' ')
  const parts = text
    .split(/(?<=\.)\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
  const lines =
    parts.length >= 4
      ? [`${parts[0]} ${parts[1]}`, `${parts[2]} ${parts[3]}`]
      : parts.length >= 2
        ? [parts.slice(0, -1).join(' '), parts[parts.length - 1]]
        : [text]

  return (
    <div
      className={cn(
        'absolute bottom-[-4.5%] left-[2%] z-30 flex min-h-[9.5%] w-[96%] items-center gap-[2%] rounded-full px-[2.5%] py-[1.1%] text-white shadow-[0_5px_12px_rgba(74,29,110,0.16)]',
        isSchool ? 'bg-[#5B2A86]' : 'bg-gradient-to-r from-[#CF238F] to-[#E4198C]',
      )}
    >
      <span className="flex aspect-square h-[clamp(22px,55%,34px)] shrink-0 items-center justify-center rounded-full bg-white">
        <Icon
          className={cn('h-[55%] w-[55%]', isSchool ? 'text-[#5B2A86]' : 'text-[#E4198C]')}
          strokeWidth={2.2}
        />
      </span>
      <p className="min-w-0 flex-1 font-poppins text-[clamp(8px,0.78vw,12px)] font-semibold leading-[1.25] tracking-[-0.015em] text-white antialiased">
        {lines.map((line, i) => (
          <span key={i} className="block">
            {line}
          </span>
        ))}
      </p>
    </div>
  )
}

function HubBlock({
  hub,
  title,
  selected,
  onPointerDown,
}: {
  hub: HubLayout
  title: string
  selected?: boolean
  onPointerDown?: (e: React.PointerEvent) => void
}) {
  const titlePos = resolveHubTitlePos(hub)
  return (
    <>
      <div
        className={cn(
          'absolute z-30 flex -translate-x-1/2 flex-col items-center px-1',
          onPointerDown && 'cursor-grab touch-none active:cursor-grabbing',
          selected && 'rounded-xl ring-2 ring-brand-400 ring-offset-2 ring-offset-[#F4EFF9]',
        )}
        style={{ left: `${hub.x}%`, top: `${hub.y}%`, width: `${hub.w}%` }}
        onPointerDown={
          onPointerDown
            ? (e) => {
                e.preventDefault()
                onPointerDown(e)
              }
            : undefined
        }
      >
        <div data-eco="hub-logo" className="w-full will-change-transform">
          <div className="relative w-full" style={{ height: `${hub.logoH}cqh` }}>
            <Image
              src="/Lango_Logo.svg"
              alt="Lango"
              width={220}
              height={220}
              className="pointer-events-none mx-auto h-full w-auto"
              priority
              draggable={false}
            />
          </div>
        </div>
      </div>
      <div
        className="pointer-events-none absolute z-30 max-w-[380px] -translate-x-1/2"
        style={{ left: `${titlePos.x}%`, top: `${titlePos.y}%` }}
      >
        <h3
          data-eco="hub-title"
          className="whitespace-pre-line text-center font-poppins text-[clamp(18px,2.2vw,36px)] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#4A1D6E] will-change-transform"
        >
          {title.replace(' EcoSystem', '\nEcoSystem')}
        </h3>
      </div>
    </>
  )
}

function ProductNode({
  node,
  selected,
  onPointerDown,
}: {
  node: NodeLayout
  selected?: boolean
  onPointerDown?: (e: React.PointerEvent, id: EcosystemNodeId) => void
}) {
  const meta = PRODUCT_META[node.id]
  const labelPos = resolveNodeLabelPos(node)
  return (
    <>
      <div
        data-eco="node"
        data-node-id={node.id}
        className={cn(
          'absolute z-20 flex flex-col items-center will-change-transform',
          onPointerDown && 'cursor-grab touch-none active:cursor-grabbing',
          selected && 'rounded-lg ring-2 ring-brand-400 ring-offset-2 ring-offset-[#F4EFF9]',
        )}
        style={{ left: `${node.x}%`, top: `${node.y}%`, width: `${node.w}%` }}
        onPointerDown={
          onPointerDown
            ? (e) => {
                e.preventDefault()
                onPointerDown(e, node.id)
              }
            : undefined
        }
      >
        <div
          className="relative flex w-full items-center justify-center"
          style={{ height: `${node.h}cqh` }}
        >
          <Image
            src={meta.src}
            alt={meta.label}
            width={320}
            height={320}
            className="pointer-events-none h-full w-auto max-w-full object-contain drop-shadow-[0_8px_16px_rgba(74,29,110,0.16)]"
            unoptimized
            draggable={false}
          />
        </div>
      </div>
      <div
        className="pointer-events-none absolute z-20 -translate-x-1/2"
        style={{ left: `${labelPos.x}%`, top: `${labelPos.y}%` }}
      >
        <p
          data-eco="node-label"
          data-node-id={node.id}
          className={cn(
            'whitespace-nowrap text-center font-poppins text-[clamp(11px,1.05vw,15px)] font-bold leading-tight will-change-transform',
            meta.branch === 'school' ? 'text-[#5B2A86]' : 'text-[#B61B78]',
          )}
        >
          {meta.label}
        </p>
      </div>
    </>
  )
}

function prepareConnectors(root: HTMLElement) {
  const connectors = gsap.utils.toArray<SVGPathElement>('[data-eco="connector"]', root)
  connectors.forEach((path) => {
    const length = path.getTotalLength()
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: length,
      opacity: 0,
    })
  })
  return connectors
}

function showFinalState(root: HTMLElement) {
  gsap.set(
    gsap.utils.toArray<HTMLElement>(
      [
        '[data-eco="zone-school"]',
        '[data-eco="zone-home"]',
        '[data-eco="zone-header-school"]',
        '[data-eco="zone-header-home"]',
        '[data-eco="hub-logo"]',
        '[data-eco="hub-title"]',
        '[data-eco="node"]',
        '[data-eco="node-label"]',
      ].join(','),
      root
    ),
    { opacity: 1, x: 0, y: 0, scale: 1, clearProps: 'transform' }
  )
  const connectors = gsap.utils.toArray<SVGPathElement>('[data-eco="connector"]', root)
  connectors.forEach((path) => {
    const length = path.getTotalLength()
    gsap.set(path, {
      strokeDasharray: length,
      strokeDashoffset: 0,
      opacity: 1,
    })
  })
}

/** Shared desktop canvas used by homepage + `/ecosystem-edit`. */
export function EcosystemCanvas({
  layout = ecosystemLayout,
  labels,
  className,
  interactive,
  selectedId,
  onSelect,
  onHubPointerDown,
  onNodePointerDown,
  animateOnScroll = true,
}: {
  layout?: EcosystemLayout
  labels: EcosystemLabels
  className?: string
  interactive?: boolean
  selectedId?: string | null
  onSelect?: (id: string | null) => void
  onHubPointerDown?: (e: React.PointerEvent) => void
  onNodePointerDown?: (e: React.PointerEvent, id: EcosystemNodeId) => void
  /** Staged GSAP reveal when scrolled into view (off for editor). */
  animateOnScroll?: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const root = ref.current
      if (!root) return

      const playEntrance = animateOnScroll && !interactive

      if (!playEntrance || prefersReducedMotion()) {
        showFinalState(root)
        return
      }

      const zoneSchool = root.querySelector<HTMLElement>('[data-eco="zone-school"]')
      const zoneHome = root.querySelector<HTMLElement>('[data-eco="zone-home"]')
      const headerSchool = root.querySelector<HTMLElement>('[data-eco="zone-header-school"]')
      const headerHome = root.querySelector<HTMLElement>('[data-eco="zone-header-home"]')
      const hubLogo = root.querySelector<HTMLElement>('[data-eco="hub-logo"]')
      const hubTitle = root.querySelector<HTMLElement>('[data-eco="hub-title"]')
      const connectors = prepareConnectors(root)

      const nodes = NODE_ORDER.map((id) =>
        root.querySelector<HTMLElement>(`[data-eco="node"][data-node-id="${id}"]`)
      ).filter(Boolean) as HTMLElement[]

      const labelsEls = NODE_ORDER.map((id) =>
        root.querySelector<HTMLElement>(`[data-eco="node-label"][data-node-id="${id}"]`)
      ).filter(Boolean) as HTMLElement[]

      gsap.set([zoneSchool, zoneHome].filter(Boolean), { opacity: 0, scale: 0.97 })
      gsap.set(headerSchool, { opacity: 0, x: -36 })
      gsap.set(headerHome, { opacity: 0, x: 36 })
      gsap.set(hubLogo, { opacity: 0, scale: 0.88, y: 16 })
      gsap.set(hubTitle, { opacity: 0, y: 18 })
      gsap.set(labelsEls, { opacity: 0, y: 10 })

      // Products fly out from hub center
      const hubRect = hubLogo?.getBoundingClientRect()
      const hubCx = hubRect ? hubRect.left + hubRect.width / 2 : 0
      const hubCy = hubRect ? hubRect.top + hubRect.height / 2 : 0

      nodes.forEach((node) => {
        const r = node.getBoundingClientRect()
        const nx = r.left + r.width / 2
        const ny = r.top + r.height / 2
        const dx = (hubCx - nx) * 0.42
        const dy = (hubCy - ny) * 0.42
        gsap.set(node, { opacity: 0, scale: 0.55, x: dx, y: dy })
      })

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: {
          trigger: root,
          start: 'top 72%',
          once: true,
        },
      })

      tl.to(zoneSchool, { opacity: 1, scale: 1, duration: 0.55 }, 0)
        .to(zoneHome, { opacity: 1, scale: 1, duration: 0.55 }, 0.06)
        .to(headerSchool, { opacity: 1, x: 0, duration: 0.5 }, 0.18)
        .to(headerHome, { opacity: 1, x: 0, duration: 0.5 }, 0.22)
        .to(
          hubLogo,
          { opacity: 1, scale: 1, y: 0, duration: 0.6, ease: 'power2.out' },
          0.28
        )
        .to(hubTitle, { opacity: 1, y: 0, duration: 0.5 }, 0.4)

      nodes.forEach((node, i) => {
        tl.to(
          node,
          {
            opacity: 1,
            scale: 1,
            x: 0,
            y: 0,
            duration: 0.55,
            ease: 'back.out(1.2)',
          },
          0.52 + i * 0.055
        )
      })

      labelsEls.forEach((label, i) => {
        tl.to(
          label,
          { opacity: 1, y: 0, duration: 0.4 },
          0.62 + i * 0.055
        )
      })

      if (connectors.length) {
        tl.to(
          connectors,
          {
            strokeDashoffset: 0,
            opacity: 1,
            duration: 0.75,
            stagger: 0.05,
            ease: 'power2.out',
          },
          0.95
        )
      }
    },
    {
      scope: ref,
      dependencies: [layout, animateOnScroll, interactive, labels.title],
      revertOnUpdate: true,
    }
  )

  return (
    <div
      ref={ref}
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-[24px] border border-[#DDCDEB] bg-[#F4EFF9] [container-type:size]',
        className,
      )}
      onPointerDown={
        interactive
          ? (e) => {
              if (e.target === e.currentTarget) onSelect?.(null)
            }
          : undefined
      }
    >
      <div
        data-eco="zone-school"
        className="pointer-events-none absolute z-0 rounded-[3%] border border-[#CDB6E1] bg-[#FBF8FE] shadow-[0_6px_18px_rgba(91,42,134,0.05)] will-change-transform"
        style={{
          left: `${layout.zoneBoxes.school.x}%`,
          top: `${layout.zoneBoxes.school.y}%`,
          width: `${layout.zoneBoxes.school.w}%`,
          height: `${layout.zoneBoxes.school.h}%`,
        }}
      >
        <ZoneBanner type="school">{labels.schoolTagline}</ZoneBanner>
      </div>

      <div
        data-eco="zone-home"
        className="pointer-events-none absolute z-0 rounded-[3%] border border-[#F2B9DA] bg-[#FFF8FC] shadow-[0_6px_18px_rgba(228,25,140,0.05)] will-change-transform"
        style={{
          left: `${layout.zoneBoxes.home.x}%`,
          top: `${layout.zoneBoxes.home.y}%`,
          width: `${layout.zoneBoxes.home.w}%`,
          height: `${layout.zoneBoxes.home.h}%`,
        }}
      >
        <ZoneBanner type="home">{labels.homeTagline}</ZoneBanner>
      </div>

      <ZoneHeader
        type="school"
        label={labels.schoolLabel}
        x={layout.zoneHeaders.school.x}
        y={layout.zoneHeaders.school.y}
      />
      <ZoneHeader
        type="home"
        label={labels.homeLabel}
        x={layout.zoneHeaders.home.x}
        y={layout.zoneHeaders.home.y}
      />

      <ConnectorLines layout={layout} />

      <HubBlock
        hub={layout.hub}
        title={labels.title}
        selected={selectedId === 'hub'}
        onPointerDown={
          interactive
            ? (e) => {
                e.stopPropagation()
                onSelect?.('hub')
                onHubPointerDown?.(e)
              }
            : undefined
        }
      />

      {layout.nodes.map((node) => (
        <ProductNode
          key={node.id}
          node={node}
          selected={selectedId === node.id}
          onPointerDown={
            interactive
              ? (e, id) => {
                  e.stopPropagation()
                  onSelect?.(id)
                  onNodePointerDown?.(e, id)
                }
              : undefined
          }
        />
      ))}
    </div>
  )
}

export default function EcosystemDiagram() {
  const { t } = useLanguage()
  const labels: EcosystemLabels = {
    title: t('home.about.ecosystem.title'),
    schoolLabel: t('home.about.ecosystem.school'),
    homeLabel: t('home.about.ecosystem.home'),
    schoolTagline: t('home.about.ecosystem.school_tagline'),
    homeTagline: t('home.about.ecosystem.home_tagline'),
  }

  return (
    <div role="img" aria-label={t('home.about.image_alt')}>
      <EcosystemCanvas layout={ecosystemLayout} labels={labels} animateOnScroll />
    </div>
  )
}
