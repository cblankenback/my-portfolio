import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { landscape } from './landscape'

export default function Hero() {
  const canvas = useRef<HTMLCanvasElement>(null)
  useEffect(() => landscape(canvas.current!), [])
  return (
    <section id="hero">
      <canvas ref={canvas} aria-hidden="true" />
      <div className="intro">
        <h1>Christian<br/>Blankenback</h1>
        <p>Data Engineer at <strong>Bank of Canada</strong><br/>
          Founding Engineer at <strong>Mylo Campus</strong></p>
        <div className="actions">
          <a href="#projects">View my work <ArrowDown size={18}/></a>
          <a href="https://github.com/cblankenback">GitHub <ArrowUpRight size={17}/></a>
          <a href="https://www.linkedin.com/in/christianblankenback">LinkedIn <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <div className="horizon">
        <a href="#about">Scroll <ArrowDown size={15}/></a>
      </div>
    </section>
  )
}
