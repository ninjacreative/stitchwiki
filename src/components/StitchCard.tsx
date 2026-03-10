type Props = {
  name: string
  craft: string
  difficulty: string
}

function StitchCard({ name, craft, difficulty }: Props) {
  return (
    <div className="stitch-card">
      <h2>{name}</h2>
      <p>{craft} - {difficulty}</p>
    </div>
  )
}

export default StitchCard