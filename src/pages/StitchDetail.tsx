import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

interface Stitch {
  id: string
  name: string
  craft: string
  difficulty: string
}

function StitchDetail() {
  const { id } = useParams()
  const [stitch, setStitch] = useState<Stitch | null>(null)

  useEffect(() => {
    async function fetchStitch() {
      const { data, error } = await supabase
        .from('stitches')
        .select('*')
        .eq('id', id)
        .single()
      if (error) {
        console.error(error)
      } else {
        setStitch(data)
      }
    }
    fetchStitch()
  }, [id])

  if (!stitch) {
    return <p>Loading...</p>
  }

  return (
    <div className='stitch-detail'>
      <h3 className='stitch-detail__name'>{stitch.name}</h3>
      <div className='stitch_detail__meta'>
        <p>Craft: {stitch.craft} </p>
        <p>Difficulty: {stitch.difficulty}</p>
      </div>
    </div>
  )

}

export default StitchDetail