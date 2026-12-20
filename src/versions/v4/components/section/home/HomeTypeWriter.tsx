"use client"

import { Typewriter } from 'react-simple-typewriter'

const HomeTypeWriter = () => {
  return (
    <Typewriter
      words={[
        '<Frontend Developer />',
        '<Manga Reader />',
      ]}
      cursor
      loop={true}
      cursorStyle='|'
      typeSpeed={50}
      deleteSpeed={50}
      delaySpeed={800}
    />
  )
}

export default HomeTypeWriter