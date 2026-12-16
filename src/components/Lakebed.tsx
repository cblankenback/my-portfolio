// Tile the terrain as text so the glyphs stay sharp at any screen width.
function terrain(phase: number) {
  const texture = ' .:+x#%@@'
  return Array.from({ length: 10 }, (_, row) =>
    Array.from({ length: 120 }, (_, column) => {
      const x = column * Math.PI / 60 + phase
      const grain = Math.sin(column * 71 + row * 19 + phase)
      const depth = row - 5 + 1.7*Math.sin(2*x) + Math.sin(5*x) + .6*Math.cos(11*x) + grain*.5
      return depth < 0 ? ' ' : texture[Math.min(8, Math.floor(depth + 2 + grain))]
    }).join('').repeat(6)
  ).join('\n')
}

const far = terrain(0)
const near = terrain(2)
const reeds = String.raw`        /
   )   (     (
  (     \   /
   \  ) |  (   /
    )/  |   ) /
   ( \  |  / /
    \ \ | / /
     \ \|/ /`

export default function Lakebed() {
  return (
    <div className="lakebed" aria-hidden="true">
      <pre className="far">{far}</pre>
      <pre className="reeds">{reeds}</pre>
      <pre className="reeds right">{reeds}</pre>
      <pre className="near">{near}</pre>
      <i className="fish">{'><(((°>'}</i>
      <i className="fish returning">{'<°))><'}</i>
      <i className="fish gold">{'><((°>'}</i>
    </div>
  )
}
