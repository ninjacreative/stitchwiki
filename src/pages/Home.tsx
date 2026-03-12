import logo from '../assets/stitchwiki-logo.png'

function Home() {
  return (
    <div className="frontpage">
      <img src={logo} alt="StitchWiki" />
      <h1>Find the perfect stitch</h1>
      <p>Browse hundreds of knitting and crochet stitches in one place</p>
    </div>
  )
}

export default Home