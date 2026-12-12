import './Editorial.css'

const comparisons = [
  ['Getting online', 'Dial-up connections and shared desktop computers', 'Mobile broadband and always-connected devices'],
  ['Finding information', 'Printed references, libraries, and early search engines', 'Instant search, open knowledge, and AI-assisted discovery'],
  ['Staying in touch', 'Landlines, letters, and early email', 'Video calls, messaging, and global communities'],
  ['Creating media', 'Film cameras, tapes, and dedicated editing equipment', 'Phone cameras and accessible creative software'],
  ['Building software', 'Local servers and packaged software releases', 'Cloud platforms, open-source tools, and continuous delivery'],
  ['Protecting data', 'Basic passwords and local backups', 'Encryption, multifactor authentication, and distributed backups'],
]

const people = [
  ['Tim Berners-Lee', 'Created the World Wide Web and advocated for an open web.'],
  ['Fei-Fei Li', 'Advanced computer vision research and human-centered AI.'],
  ['Linus Torvalds', 'Started Linux and Git, foundations of modern software development.'],
  ['Margaret Hamilton', 'Led software engineering for Apollo flight software.'],
]

const top25 = [
  'Ada Lovelace', 'Alan Turing', 'Grace Hopper', 'John von Neumann', 'Claude Shannon',
  'Margaret Hamilton', 'Douglas Engelbart', 'Vint Cerf', 'Bob Kahn', 'Tim Berners-Lee',
  'Linus Torvalds', 'Radia Perlman', 'Hedy Lamarr', 'Katherine Johnson', 'Dennis Ritchie',
  'Ken Thompson', 'Guido van Rossum', 'James Gosling', 'Barbara Liskov', 'Fei-Fei Li',
  'Geoffrey Hinton', 'Yoshua Bengio', 'Demis Hassabis', 'Jensen Huang', 'Lisa Su',
]

export default function Editorial() {
  const path = window.location.pathname
  if (path === '/then-and-now') return (
    <div className="editorial">
      <header className="editorial__hero"><p className="editorial__eyebrow">Then & now</p><h1>Technology before 2000 and after.</h1><p>Six everyday shifts show how access, speed, and scale changed. Each era includes many exceptions, so these are broad snapshots.</p></header>
      <div className="editorial__comparison-head"><span>Before 2000</span><span>After 2000</span></div>
      <div className="editorial__comparisons">{comparisons.map(([topic, before, after]) => <article className="editorial__comparison" key={topic}><h2>{topic}</h2><p>{before}</p><p>{after}</p></article>)}</div>
      <a className="editorial__next" href="/influencers">Meet the people behind the change →</a>
    </div>
  )
  if (path === '/influencers') return (
    <div className="editorial"><header className="editorial__hero"><p className="editorial__eyebrow">People in technology</p><h1>Ideas that changed the field.</h1><p>Technology moves forward through research, collaboration, and people willing to share what they build.</p></header><div className="editorial__grid">{people.map(([name, impact]) => <article className="editorial__person" key={name}><span className="editorial__spark">✦</span><h2>{name}</h2><p>{impact}</p></article>)}</div><a className="editorial__next" href="/top-25">Explore 25 influential people →</a></div>
  )
  if (path === '/top-25') return (
    <div className="editorial"><header className="editorial__hero"><p className="editorial__eyebrow">25 influential people</p><h1>The people behind modern technology.</h1><p>A curated collection spanning computing, networks, software, AI, and hardware. The numbering helps you browse and does not rank their contributions.</p></header><ol className="editorial__list">{top25.map((name) => <li key={name}><span>{name}</span><span aria-hidden="true">↗</span></li>)}</ol><a className="editorial__next" href="/then-and-now">See how technology changed →</a></div>
  )
  return <div className="editorial"><header className="editorial__hero"><h1>Page not found.</h1><p>There’s more to explore on the homepage.</p><a className="editorial__next" href="/">Go home →</a></header></div>
}
