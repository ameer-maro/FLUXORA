import './Technology.css'

const topics = [
  { title: 'Artificial intelligence', text: 'Explore how models learn patterns, support creative work, and help people make informed decisions.' },
  { title: 'Connected systems', text: 'See how networks, devices, and cloud infrastructure move information across the world.' },
  { title: 'Digital security', text: 'Understand the practices that protect accounts, data, and the systems we depend on.' },
]

export default function Technology() {
  return (
    <div className="technology">
      <section id="explore" className="technology__section" aria-labelledby="explore-title">
        <p className="technology__eyebrow">Explore</p>
        <h2 id="explore-title">Technology worth understanding.</h2>
        <p className="technology__intro">Start with the forces changing everyday life. Each topic gives you a clear path into the ideas behind it.</p>
        <div className="technology__cards">
          {topics.map((topic) => (
            <article className="technology__card" key={topic.title}>
              <h3>{topic.title}</h3>
              <p>{topic.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="technology__section technology__split" aria-labelledby="how-title">
        <div>
          <p className="technology__eyebrow">How it works</p>
          <h2 id="how-title">From question to understanding.</h2>
        </div>
        <div className="technology__steps">
          <p><strong>01 · Explore a topic</strong> Choose an area that sparks your curiosity.</p>
          <p><strong>02 · Learn the fundamentals</strong> Follow plain language explanations of the concepts and their real uses.</p>
          <p><strong>03 · Keep asking</strong> Use each idea as a starting point for deeper research and practical experiments.</p>
        </div>
      </section>

      <section id="about" className="technology__section technology__split" aria-labelledby="about-title">
        <div>
          <p className="technology__eyebrow">About Fluxora</p>
          <h2 id="about-title">A clearer view of what comes next.</h2>
        </div>
        <p className="technology__intro">Fluxora is a space for exploring technology through the people, ideas, and decisions behind it. We make complex subjects approachable so more people can take part in the conversation.</p>
      </section>

      <section id="insights" className="technology__section" aria-labelledby="insights-title">
        <p className="technology__eyebrow">Insights</p>
        <h2 id="insights-title">Questions shaping the future.</h2>
        <div className="technology__cards">
          <article className="technology__card"><h3>What makes AI useful?</h3><p>Good tools start with a real human need, clear limits, and a way to check the results.</p></article>
          <article className="technology__card"><h3>Who builds a safer internet?</h3><p>Security depends on thoughtful design, maintained systems, and habits everyone can use.</p></article>
          <article className="technology__card"><h3>How does technology reach everyone?</h3><p>Accessibility, affordability, and trust shape who can benefit from a new idea.</p></article>
        </div>
      </section>
      <section className="technology__section" aria-labelledby="stories-title">
        <p className="technology__eyebrow">Go deeper</p>
        <h2 id="stories-title">Follow the story of technology.</h2>
        <div className="technology__cards technology__links">
          <a className="technology__card" href="/explore"><h3>Explore apps</h3><p>Find tools to learn, build, design, and organize.</p><span>Browse apps →</span></a>
          <a className="technology__card" href="/then-and-now"><h3>Before 2000 / After 2000</h3><p>Compare the tools and habits that shaped two eras.</p><span>Explore comparison →</span></a>
          <a className="technology__card" href="/influencers"><h3>Technology influencers</h3><p>Meet people whose work changed how we build and connect.</p><span>Meet the people →</span></a>
          <a className="technology__card" href="/top-25"><h3>25 influential people</h3><p>Browse a curated collection across computing and AI.</p><span>See all 25 →</span></a>
        </div>
      </section>
    </div>
  )
}
