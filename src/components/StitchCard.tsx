import { Link } from 'react-router-dom'

type StitchProps = {
  id: string
  name: string
  craft: string
  difficulty: string
}

function StitchCard({ id, name, craft, difficulty }: StitchProps) {
  return (
    <Link to={`/stitch/${id}`} className="stitch-card">
      <h2 className="stitch-card__name">{name}</h2>
      <p className="stitch-card__meta">{craft} · {difficulty}</p>
    </Link>
  )
}

export default StitchCard