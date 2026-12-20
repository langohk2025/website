import { INTERNATIONAL_SCHOOLS_PATH } from '@/lib/site'

export type ProductFeature = {
  slug: string
  titleKey: string
  descKey: string
  imageAltKey: string
  imageSrc: string
  imageWidth: number
  imageHeight: number
  imageOnLeft: boolean
  href?: string
  imageClassName?: string
}

export const productFeatures: ProductFeature[] = [
  {
    slug: 'lango-school',
    titleKey: 'product.school.title',
    descKey: 'product.school.desc',
    imageAltKey: 'product.school.image_alt',
    imageSrc: '/figma/product/lango-school.png',
    imageWidth: 490,
    imageHeight: 497,
    imageOnLeft: true,
  },
  {
    slug: 'lango-class',
    titleKey: 'product.class.title',
    descKey: 'product.class.desc',
    imageAltKey: 'product.class.image_alt',
    imageSrc: '/figma/product/lango-class.png',
    imageWidth: 470,
    imageHeight: 475,
    imageOnLeft: false,
  },
  {
    slug: 'lango-home',
    titleKey: 'product.home.title',
    descKey: 'product.home.desc',
    imageAltKey: 'product.home.image_alt',
    imageSrc: '/figma/product/lango-home.png',
    imageWidth: 473,
    imageHeight: 473,
    imageOnLeft: true,
  },
  {
    slug: 'lango-pen',
    titleKey: 'product.pen.title',
    descKey: 'product.pen.desc',
    imageAltKey: 'product.pen.image_alt',
    imageSrc: '/figma/product/lango-pen.png',
    imageWidth: 481,
    imageHeight: 450,
    imageOnLeft: false,
  },
  {
    slug: 'exam-preparation',
    titleKey: 'product.exam.title',
    descKey: 'product.exam.desc',
    imageAltKey: 'product.exam.image_alt',
    imageSrc: '/figma/product/exam-prep.png',
    imageWidth: 571,
    imageHeight: 319,
    imageOnLeft: true,
    href: INTERNATIONAL_SCHOOLS_PATH,
    imageClassName: 'rounded-[32px]',
  },
  {
    slug: 'vocational-training',
    titleKey: 'product.vocational.title',
    descKey: 'product.vocational.desc',
    imageAltKey: 'product.vocational.image_alt',
    imageSrc: '/figma/product/vocational.png',
    imageWidth: 571,
    imageHeight: 321,
    imageOnLeft: false,
    imageClassName: 'rounded-[32px]',
  },
]
