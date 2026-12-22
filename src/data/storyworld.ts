export type StoryworldCharacter = {
  id: string
  name: string
  bioKey: string
  imageSrc: string
  imageWidth: number
  imageHeight: number
}

export const storyworldCharacters: StoryworldCharacter[] = [
  {
    id: 'dan',
    name: 'Dan',
    bioKey: 'storyworld.character.dan.bio',
    imageSrc: '/figma/storyworld/character-1.png?v=2',
    imageWidth: 138,
    imageHeight: 313,
  },
  {
    id: 'chris-wong',
    name: 'Chris Wong',
    bioKey: 'storyworld.character.chris.bio',
    imageSrc: '/figma/storyworld/character-2.png?v=2',
    imageWidth: 139,
    imageHeight: 301,
  },
  {
    id: 'uncle-tommy',
    name: 'Uncle Tommy',
    bioKey: 'storyworld.character.uncle_tommy.bio',
    imageSrc: '/figma/storyworld/character-3.png?v=2',
    imageWidth: 183,
    imageHeight: 381,
  },
  {
    id: 'jessica',
    name: 'Jessica',
    bioKey: 'storyworld.character.jessica.bio',
    imageSrc: '/figma/storyworld/character-4.png?v=2',
    imageWidth: 147,
    imageHeight: 312,
  },
  {
    id: 'ryan',
    name: 'Ryan',
    bioKey: 'storyworld.character.ryan.bio',
    imageSrc: '/figma/storyworld/character-5.png?v=2',
    imageWidth: 140,
    imageHeight: 290,
  },
]

export const defaultCharacterId = 'uncle-tommy'

export const storyworldStoryline = {
  titleKey: 'storyworld.storyline.title',
  descKey: 'storyworld.storyline.desc',
  youtubeId: '6w0B_wbKNp0',
  width: 592,
  height: 443,
}
