import logo from '../assets/stitchwiki.png'

function Home() {
  return (
    <div className="frontpage">
      <img src={logo} alt="StitchWiki" />
      <h1>Find the perfect stitch</h1>
      <p>Browse hundreds of knitting and crochet stitches</p>
    </div>
  )
}

export default Home