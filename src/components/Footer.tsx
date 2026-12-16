import { ArrowUp, ArrowUpRight } from 'lucide-react'

import Lakebed from './Lakebed'

export default function Footer() {
  return (
    <footer id="contact">
      <Lakebed />
      <span>© {new Date().getFullYear()} Christian Blankenback</span>
      <a href="mailto:blan0218@algonquinlive.com">Email <ArrowUpRight /></a>
      <a href="https://www.linkedin.com/in/christianblankenback">LinkedIn <ArrowUpRight /></a>
      <a href="https://github.com/cblankenback">GitHub <ArrowUpRight /></a>
      <a href="#hero" aria-label="Back to top"><ArrowUp /></a>
    </footer>
  )
}
