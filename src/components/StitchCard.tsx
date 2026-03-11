type StitchProps = {
  name: string
  craft: string
  difficulty: string
}

function StitchCard({ name, craft, difficulty }: StitchProps) {
  return (
    <div className="stitch-card">
      <h2 className="stitch-card__name">{name}</h2>
      <p className="stitch-card__meta">{craft} · {difficulty}</p>
    </div>
  )
}

export default StitchCard