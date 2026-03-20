import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../lib/supabase'

interface Stitch {
  id: string
  name: string
  craft: string
  difficulty: string
}

interface StitchImage {
  id: string
  url: string
  type: string
  sort_order: number
  caption: string | null
}

function StitchDetail() {
  const { id } = useParams()
  const [stitch, setStitch] = useState<Stitch | null>(null)
  const [images, setImages] = useState<StitchImage[]>([])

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

      const { data: imageData, error: imageError } = await supabase
        .from('stitch_images')
        .select('*')
        .eq('stitch_id', id)
        .order('sort_order')
      if (imageError) {
        console.error(imageError)
      } else {
        setImages(imageData)
      }
    }
    fetchStitch()

  }, [id])

  if (!stitch) {
    return <p>Loading...</p>
  }

  return (
    <div className='stitch-detail' data-stitch-id={stitch.id}>
      <h3 className='stitch-detail__name'>{stitch.name}</h3>
      <div className='stitch-detail__meta'>
        <p>Craft: {stitch.craft} </p>
        <p>Difficulty: {stitch.difficulty}</p>
      </div>
      <div className='stitch-detail__images'>
        <div className='stitch-detail-images__swatch'>
          {images.map((image) => (
            <img key={image.id} src={image.url} alt={image.caption ?? ''} /> 
          ))}
        </div>
      </div>
    </div>
  )

}

export default StitchDetail