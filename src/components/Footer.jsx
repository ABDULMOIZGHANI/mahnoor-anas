import { profile } from '../data.js'

export default function Footer({ scrollTo }) {
  return (
    <footer className="footer">
      <div className="footer__row mono">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>{profile.location}</span>
        <button onClick={() => scrollTo(0)} className="roll">
          <span data-text="Back to top ↑">Back to top ↑</span>
        </button>
      </div>
      <div className="footer__big">
        <div className="footer__name">
          {profile.first}
          <span className="serif accent">{profile.last}</span>
        </div>
      </div>
    </footer>
  )
}
