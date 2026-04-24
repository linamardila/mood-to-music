import { useState } from 'react'
import styles from './MoodMatcher.module.css'

const moods = [
  {
    name: 'happy',
    description: 'Bright, upbeat vinyl selections with a warm, joyful vibe.',
    albums: [
      {
        title: 'Abbey Road',
        artist: 'The Beatles',
        year: 1969,
        notes: 'A polished classic full of bright melodies and smooth production.',
      },
      {
        title: 'Goodbye Yellow Brick Road',
        artist: 'Elton John',
        year: 1973,
        notes: 'Playful piano pop with cheerful arrangements and crisp hooks.',
      },
      {
        title: 'Rumours',
        artist: 'Fleetwood Mac',
        year: 1977,
        notes: 'A warm, radio-ready record with generous energy and polish.',
      },
    ],
  },
  {
    name: 'melancholic',
    description: 'Introspective, smoky sounds designed for quiet late-night listening.',
    albums: [
      {
        title: 'Blue',
        artist: 'Joni Mitchell',
        year: 1971,
        notes: 'A deeply personal singer-songwriter record that feels fragile and honest.',
      },
      {
        title: 'Harvest',
        artist: 'Neil Young',
        year: 1972,
        notes: 'Soft acoustic storytelling with a tender, wistful mood.',
      },
      {
        title: 'Astral Weeks',
        artist: 'Van Morrison',
        year: 1968,
        notes: 'Dreamy, melancholic arrangements that drift into quiet reflection.',
      },
    ],
  },
  {
    name: 'energetic',
    description: 'Bold, high-voltage vinyl picks that keep the momentum moving.',
    albums: [
      {
        title: 'London Calling',
        artist: 'The Clash',
        year: 1979,
        notes: 'Urgent punk rock with restless energy and sharp attitude.',
      },
      {
        title: 'Back in Black',
        artist: 'AC/DC',
        year: 1980,
        notes: 'Loud, anthemic hard rock with a relentless rhythmic drive.',
      },
      {
        title: 'Songs in the Key of Life',
        artist: 'Stevie Wonder',
        year: 1976,
        notes: 'A vibrant, soulful album packed with dynamic grooves.',
      },
    ],
  },
  {
    name: 'chill',
    description: 'Soft, warm grooves made for relaxing and slow afternoons.',
    albums: [
      {
        title: 'Kind of Blue',
        artist: 'Miles Davis',
        year: 1959,
        notes: 'A mellow jazz masterpiece with timeless, soothing atmosphere.',
      },
      {
        title: 'Grace',
        artist: 'Jeff Buckley',
        year: 1994,
        notes: 'Dreamy vocals and flowing guitar textures that feel calm and intimate.',
      },
      {
        title: 'Still Crazy After All These Years',
        artist: 'Paul Simon',
        year: 1975,
        notes: 'Laidback folk-pop with gentle rhythms and rich warmth.',
      },
    ],
  },
  {
    name: 'romantic',
    description: 'Lush, cinematic selections built for slow, intimate evenings.',
    albums: [
      {
        title: 'After the Gold Rush',
        artist: 'Neil Young',
        year: 1970,
        notes: 'Tender songwriting with emotional resonance and soft textures.',
      },
      {
        title: 'The Best of Sade',
        artist: 'Sade',
        year: 1984,
        notes: 'Silky, soulful music with a sensual, understated elegance.',
      },
      {
        title: 'Hounds of Love',
        artist: 'Kate Bush',
        year: 1985,
        notes: 'Evocative, cinematic pop with romantic sweep and sophistication.',
      },
    ],
  },
  {
    name: 'nostalgic',
    description: 'Vintage favorites that feel like warm memories pressed on vinyl.',
    albums: [
      {
        title: 'Hotel California',
        artist: 'Eagles',
        year: 1976,
        notes: 'A classic soft-rock staple with wistful storytelling and lush melodies.',
      },
      {
        title: 'Born to Run',
        artist: 'Bruce Springsteen',
        year: 1975,
        notes: 'Expansive, cinematic rock that carries a timeless sense of yearning.',
      },
      {
        title: 'Rumours',
        artist: 'Fleetwood Mac',
        year: 1977,
        notes: 'Warmly produced and instantly familiar soft-rock perfection.',
      },
    ],
  },
]

function MoodMatcher() {
  const [selectedMood, setSelectedMood] = useState(moods[0].name)
  const mood = moods.find((item) => item.name === selectedMood)

  return (
    <section className={styles.root}>
      <div className={styles.hero}>
        <h1 className={styles.title}>What&apos;s your mood?</h1>
      </div>

      <div className={styles.moodGrid}>
        {moods.map((item) => (
          <button
            key={item.name}
            type="button"
            className={`${styles.moodButton} ${item.name === selectedMood ? styles.active : ''}`}
            onClick={() => setSelectedMood(item.name)}
            aria-pressed={item.name === selectedMood}
          >
            {item.name}
          </button>
        ))}
      </div>

      <div className={styles.cards}>
        {mood?.albums.map((album) => (
          <article key={`${mood.name}-${album.title}`} className={styles.card}>
            <h2 className={styles.albumTitle}>{album.title}</h2>
            <p className={styles.albumMeta}>
              {album.artist} • {album.year}
            </p>
            <p className={styles.albumNotes}>{album.notes}</p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default MoodMatcher
