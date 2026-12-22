import { PortableText, type PortableTextComponents } from '@portabletext/react'
import type { PortableTextBlock } from '@portabletext/types'

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-4 font-inter text-base leading-7 text-[#6a7282]">{children}</p>,
    h2: ({ children }) => <h2 className="mb-3 mt-8 font-poppins text-2xl text-[#101828]">{children}</h2>,
    h3: ({ children }) => <h3 className="mb-2 mt-6 font-poppins text-xl text-[#101828]">{children}</h3>,
  },
  types: {
    video: ({ value }) =>
      value?.src ? (
        <video
          src={value.src}
          controls
          playsInline
          className="mb-6 w-full max-w-md rounded-xl"
        />
      ) : null,
    youtube: ({ value }) =>
      value?.videoId ? (
        <div
          className="relative mb-6 w-full max-w-xl overflow-hidden rounded-xl"
          style={{ paddingTop: '56.25%' }}
        >
          <iframe
            src={`https://www.youtube.com/embed/${value.videoId}?rel=0`}
            title={value.title ?? 'Lango video'}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
            loading="lazy"
            className="absolute inset-0 h-full w-full"
          />
        </div>
      ) : null,
  },
  marks: {
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="text-brand-500 underline underline-offset-2"
        target="_blank"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
}

type NewsBodyProps = {
  value?: Array<PortableTextBlock | Record<string, unknown>>
}

export function NewsBody({ value }: NewsBodyProps) {
  if (!value?.length) return null
  return <PortableText value={value as never} components={components} />
}
