import { sortByYearDesc } from './sortByYear'

interface Cowrite {
  artist: string
  song: string
  label: string
  role: string
  year?: number
  spotify?: string
}

const COWRITE_RECORDS: Cowrite[] = [
  {
    artist: 'It Boys!',
    song: '"Better Than Your Boyfriend"',
    role: 'W',
    year: 2012,
    label: 'Hollywood Waste',
    spotify: 'https://open.spotify.com/track/1YoF02zBK18HxBmzBo7rpH',
  },
  {
    artist: 'These Kids Wear Crowns',
    song: '"Lifetime"',
    role: 'W',
    label: 'Capitol',
    spotify: 'https://open.spotify.com/track/6hae3OXtBNvntVocDlMU1I',
  },
  {
    artist: 'Allstar Weekend',
    song: '"Blame It On September"',
    role: 'W',
    year: 2011,
    label: 'Hollywood',
    spotify: 'https://open.spotify.com/track/4J9dWwDeO9rlLBfEUUCYwX',
  },
  {
    artist: 'Ocean Is Theory',
    song: '"My Halo"',
    role: 'W',
    year: 2012,
    label: 'Razor & Tie',
    spotify: 'https://open.spotify.com/track/1bJvPFwRi3vpU1bb3W7e3o',
  },
  { artist: 'The New Cities', song: '"Murder Me"', role: 'W', label: 'Sony Canada' },
  {
    artist: 'The Summer Set',
    song: '"Someone Like You"',
    role: 'W',
    year: 2011,
    label: 'Razor & Tie',
    spotify: 'https://open.spotify.com/track/7p7HIGlBPokJfBmn6AKLL5',
  },
  {
    artist: 'Call The Cops',
    song: '"Girls (I Knew It Wasn\'t Love)"',
    role: 'W',
    year: 2010,
    label: 'Myspace',
  },
  {
    artist: 'Kaya Jones',
    song: '"Boyfriend"',
    role: 'W',
    label: 'HueMan Race',
    spotify: 'https://open.spotify.com/album/6delowwMPeGWMQyvPfpmbz',
  },
  {
    artist: 'Kaya Jones',
    song: '"Every Seven Seconds"',
    role: 'W',
    year: 2011,
    label: 'HueMan Race',
  },
]

export const COWRITES: ReadonlyArray<Cowrite> = sortByYearDesc(COWRITE_RECORDS)
