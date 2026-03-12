import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import StitchCard from './StitchCard'

function StitchList() {
  const [stitches, setStitches] = useState([])

  useEffect(() => {
    supabase
      .from('stitches')
      .select('*')
      .then(({ data }) => {
        setStitches(data)
      })
  }, [])

  return (
    <div className="stitch-grid">
      {stitches.map((stitch) => (
      <StitchCard 
        key={stitch.id}
        id={stitch.id}
        name={stitch.name}
        craft={stitch.craft}
        difficulty={stitch.difficulty}
      />
    ))}
    </div>
  )
}

export default StitchList