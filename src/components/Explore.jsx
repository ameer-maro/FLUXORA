import { useState } from 'react'
import './Editorial.css'
import './Explore.css'

const apps = [
  { name: 'GitHub', category: 'Build', description: 'Host code, collaborate, and track changes.', url: 'https://github.com', icon: 'github' },
  { name: 'Figma', category: 'Design', description: 'Design interfaces and work together in real time.', url: 'https://www.figma.com', icon: 'figma' },
  { name: 'Notion', category: 'Organize', description: 'Collect notes, projects, and team knowledge.', url: 'https://www.notion.so', icon: 'notion' },
  { name: 'Canva', category: 'Design', description: 'Create visual content with ready-made tools.', url: 'https://www.canva.com', icon: 'canva' },
  { name: 'Wikipedia', category: 'Learn', description: 'Explore open reference articles on almost any subject.', url: 'https://www.wikipedia.org', icon: 'wikipedia' },
  { name: 'Khan Academy', category: 'Learn', description: 'Learn computing, math, and science at your pace.', url: 'https://www.khanacademy.org', icon: 'khanacademy' },
  { name: 'Stack Overflow', category: 'Build', description: 'Find technical questions and community answers.', url: 'https://stackoverflow.com', icon: 'stackoverflow' },
  { name: 'CodePen', category: 'Build', description: 'Experiment with front-end code in the browser.', url: 'https://codepen.io', icon: 'codepen' },
]

export default function Explore() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const visible = apps.filter((app) => (category === 'All' || app.category === category) && `${app.name} ${app.description}`.toLowerCase().includes(query.toLowerCase()))
  return <div className="editorial explore"><header className="editorial__hero"><p className="editorial__eyebrow">Explore apps</p><h1>Tools for curious minds.</h1><p>Find places to learn, build, design, and organize. Each card opens the app’s official site.</p></header><div className="explore__controls"><label htmlFor="app-search">Find an app</label><input id="app-search" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search apps" /><div className="explore__filters" aria-label="Filter apps">{['All', 'Build', 'Design', 'Learn', 'Organize'].map((item) => <button key={item} type="button" aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div></div><div className="explore__grid">{visible.map((app) => <a className="explore__app" key={app.name} href={app.url} target="_blank" rel="noreferrer"><img src={`/apps/${app.icon}.svg`} alt="" /><span className="explore__category">{app.category}</span><h2>{app.name} ↗</h2><p>{app.description}</p></a>)}</div>{visible.length === 0 && <p className="explore__empty">No apps match that search.</p>}</div>
}
