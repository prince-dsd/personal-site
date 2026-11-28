import { nav, navIds, links, repos, work, career, bench } from "./data";
import Image from "next/image";

// 53 weeks x 7 days contribution grid; 43 contributions, ending Nov 23–25
function buildGrid() {
  const weeks = 53;
  const cells: number[] = new Array(weeks * 7).fill(0);
  let seed = 7;
  const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280);
  let placed = 0;
  const last = weeks * 7 - 5;
  [last, last + 1, last + 2].forEach((i) => { cells[i] = 3; placed += 3; });
  while (placed < 43) {
    const i = Math.floor(rnd() * (last - 7));
    const add = 1 + Math.floor(rnd() * 3);
    cells[i] += add; placed += add;
  }
  return cells;
}
const level = (n: number) => (n === 0 ? 0 : n < 2 ? 1 : n < 3 ? 2 : n < 4 ? 3 : 4);
const months = ["Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov"];

const Prompt = ({ n, cmd }: { n: string; cmd: string }) => (
  <div className="prompt"><span className="num">{n}</span><span className="dollar">$</span> {cmd}</div>
);

export default function Page() {
  const cells = buildGrid();
  return (
    <>
      <nav className="nav">
        {nav.map((label, i) => (
          <a key={label} href={`#${navIds[i]}`} className={i === 0 ? "active" : ""}>
            <span className="idx">{i}:</span>{label}{i === 0 && <span className="cursor">*****</span>}
          </a>
        ))}
        <span className="open"><i /> open to new roles</span>
      </nav>

      <main id="top" className="wrap">
        <div className="intro reveal">
          <div className="pc">~/prince $ whoami</div>
          <h1>Prince <span>Kumar</span></h1>
          <p className="tag">Full‑stack software engineer focused on backend and systems</p>
          <p className="bio">He is a full-stack software engineer (Node.js/TypeScript/Java/Go) with ~7 years building B2B SaaS and streaming systems. He is experienced in backend architecture, performance tuning, distributed file sync, and CI/CD on cloud platforms.</p>
          <div className="links">{links.map((l, i) => <a key={i} href={l.href} target="_blank" rel="noreferrer">{l.label}</a>)}</div>
        </div>

        <div className="term reveal">
          <div className="bar"><b className="r" /><b className="y" /><b className="g" /><span>prince — zsh</span></div>
          <div className="neo">
            <Image className="photo" src="/photogit.png" alt="Prince Kumar" width={640} height={640} priority />
            <dl>
              <dt className="hd"><span className="u">prince</span>@<span className="u">91squarefeet</span></dt>
              <dd className="rule">───────────────────</dd>
              <div><dt>role</dt><dd>Software Engineer</dd></div>
              <div><dt>company</dt><dd>91Squarefeet</dd></div>
              <div><dt>uptime</dt><dd>7 years</dd></div>
              <div><dt>location</dt><dd>Gurugram, India</dd></div>
              <div><dt>edu</dt><dd>B.Tech Computer Science and Engineering, Lovely Professional University</dd></div>
              <div><dt>stack</dt><dd>Typescript · Golang · Java</dd></div>
              <div><dt>github</dt><dd>@prince-dsd · 15 followers</dd></div>
            </dl>
          </div>
        </div>

        <section id="activity" className="reveal">
          <Prompt n="01" cmd="git log --since=1.year | wc -l" />
          <h2><span className="big">43</span>contributions in the last year</h2>
          <a className="gh" href="https://github.com/prince-dsd" target="_blank" rel="noreferrer">@prince-dsd</a>
          <div className="scroll">
            <div className="months">{months.map((m) => <span key={m}>{m}</span>)}</div>
            <div className="grid">{cells.map((c, i) => <i key={i} className={`l${level(c)}`} />)}</div>
          </div>
          <div className="legend"><span>Nov 23 → Nov 25</span><span>less <i className="l0" /><i className="l1" /><i className="l2" /><i className="l3" /><i className="l4" /> more</span></div>
          <div className="stats">
            <div><small>longest streak</small><b>2</b> days</div>
            <div><small>busiest on</small><b>Mondays</b></div>
            <div><small>best week</small><b>12</b> contributions</div>
            <div><small>public repos</small><b>74</b></div>
          </div>
        </section>

        <section id="repos" className="reveal">
          <Prompt n="02" cmd="gh repo list --sort stars --limit 6" />
          <h2>Pinned repositories</h2>
          <div className="cards">
            {repos.map((r) => (
              <a key={r.name} className="card" href={`https://github.com/prince-dsd/${r.name}`} target="_blank" rel="noreferrer">
                <b>{r.name}</b><em>Public</em>
                <p>{r.desc}</p>
                <span>{r.lang && <u>{r.lang}</u>} ★ {r.stars}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="work" className="reveal">
          <Prompt n="03" cmd="open ./work" />
          <h2>Selected work</h2>
          <div className="cards four">
            {work.map((w) => (
              <a key={w.href} className="card shot" href={w.href} target="_blank" rel="noreferrer">
                {w.img ? <img src={w.img} alt={w.title} /> : <div className="ph" />}
                <b>{w.title}</b><span>{w.host}</span>
              </a>
            ))}
          </div>
        </section>

        <section id="journey" className="reveal">
          <Prompt n="04" cmd="git log --graph --first-parent career" />
          <h2>Career</h2>
          <ol className="log">
            {career.map((c) => (
              <li key={c.hash}>
                <code>{c.hash}{c.head && <em>HEAD → main</em>}{c.initial && <em>initial commit</em>}</code>
                <h3>{c.title}</h3>
                {c.body && <p>{c.body}</p>}
              </li>
            ))}
          </ol>
        </section>

        <section id="wins" className="reveal">
          <Prompt n="05" cmd="make bench" />
          <h2>Results</h2>
          <div className="cards three">
            {bench.map((b) => (
              <div key={b.id} className="card">
                <code>✓ bench/{b.id}</code>
                <strong>{b.metric}</strong>
                <h3>{b.title}</h3>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="postmortem" className="reveal">
          <Prompt n="06" cmd="cat postmortems/*.md" />
          <h2>A hard problem, solved</h2>
          <div className="pm">
            <div className="pmh"><code>postmortems/01.md</code><span>resolved</span></div>
            <dl>
              <dt>incident</dt><dd>High API latency caused by N+1 queries and missing indexes</dd>
              <dt>fix</dt><dd>Fixed N+1 queries and added indexes to reduce latency</dd>
              <dt>outcome</dt><dd>Lowered p95 API latency from 834ms to 456ms</dd>
            </dl>
          </div>
        </section>

        <section id="projects" className="reveal">
          <Prompt n="07" cmd="ls ~/projects" />
          <h2>Projects</h2>
          <div className="card">
            <h3>Distributed file storage and synchronization system</h3>
            <p>A system handling large CAD files over unstable networks using parallel uploads and conflict resolution to improve reliability and team collaboration.</p>
          </div>
        </section>

        <section id="stack" className="reveal">
          <Prompt n="08" cmd="cat stack.txt" />
          <h2>Stack</h2>
          <div className="chips"><span>Typescript</span><span>Golang</span><span>{"{ }"} Java</span></div>
          <div className="commit">
            <code><span className="dollar">$</span> git commit -m</code>
            <blockquote>“I'm particularly proud of building a distributed file storage and synchronization system at 91Squarefeet”</blockquote>
            <cite>— Prince</cite>
          </div>
        </section>

        <section id="next" className="reveal">
          <Prompt n="09" cmd="git checkout -b next" />
          <h2>What's next</h2>
          <div className="card nextc"><code>next</code><h3>Software Development Engineer</h3>
            <a className="btn" href="https://www.linkedin.com/in/princekumar25" target="_blank" rel="noreferrer">Say hello on LinkedIn</a></div>
          <div className="pc exit">~/prince $ exit</div>
          <div className="done">[Process completed]</div>
        </section>

        <footer>
          <div className="footer-cta">
            <span className="footer-eyebrow">Have an opportunity or a project?</span>
            <b>Let&apos;s chat on WhatsApp.</b>
            <p>For roles, collaborations, or just a quick hello, send me a message directly.</p>
            <a
              className="whatsapp-cta"
              href="https://wa.me/916239352779?text=Hey%20Prince"
              target="_blank"
              rel="noopener noreferrer"
            >
              Message Prince <span aria-hidden="true">↗</span>
            </a>
          </div>
          <small>made by Prince<br />updated 25 Nov 2026</small>
        </footer>
      </main>
    </>
  );
}
