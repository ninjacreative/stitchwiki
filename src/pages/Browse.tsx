import StitchList from "../components/StitchList"
import logo from '../assets/stitchwiki.png'

function Browse() {
  return (
    <div>
      <img src={logo} alt="StitchWiki" />
      <h1>Browse Stitches</h1>
      <StitchList />
    </div>
  )
}

export default Browse
