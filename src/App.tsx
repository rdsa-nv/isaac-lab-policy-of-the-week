import {
  ArrowDown,
  ArrowRight,
  Box,
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Menu,
  PackageCheck,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useState, type MouseEvent } from "react";
import { CopyButton } from "./components/CopyButton";
import { Countdown } from "./components/Countdown";
import { RolloutPlayer } from "./components/RolloutPlayer";
import { latestPolicy, policies, type Policy } from "./data/policies";

const githubUrl = "https://github.com/rdsa-nv/isaac-lab-policy-of-the-week";
const issueCode = (issue: number) => issue.toString().padStart(3, "0");
const policyHref = (policy: Policy, target = "latest") =>
  `?policy=${encodeURIComponent(policy.slug)}#${target}`;

const policyFromLocation = () => {
  const slug = new URLSearchParams(window.location.search).get("policy");
  return policies.find((candidate) => candidate.slug === slug) ?? latestPolicy;
};

function App() {
  const [policy, setPolicy] = useState(policyFromLocation);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    const scrollToHash = () => {
      const target = window.location.hash.slice(1);
      if (target) document.getElementById(target)?.scrollIntoView();
    };
    const syncPolicyFromUrl = () => {
      setPolicy(policyFromLocation());
      requestAnimationFrame(scrollToHash);
    };
    window.addEventListener("keydown", closeOnEscape);
    window.addEventListener("popstate", syncPolicyFromUrl);
    requestAnimationFrame(scrollToHash);
    return () => {
      window.removeEventListener("keydown", closeOnEscape);
      window.removeEventListener("popstate", syncPolicyFromUrl);
    };
  }, []);

  useEffect(() => {
    document.title = `Issue ${issueCode(policy.issue)} — ${policy.title.replace("\n", " ")} | Policy / Weekly`;
  }, [policy]);

  const closeMenu = () => setMenuOpen(false);
  const openPolicy = (event: MouseEvent<HTMLAnchorElement>, item: Policy, target = "latest") => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    window.history.pushState({}, "", policyHref(item, target));
    setPolicy(item);
    requestAnimationFrame(() => {
      const targetElement = document.getElementById(target);
      targetElement?.scrollIntoView();
      targetElement?.focus({ preventScroll: true });
    });
  };

  return (
    <>
      <header className="site-header">
        <a
          className="wordmark"
          href={policyHref(latestPolicy, "top")}
          onClick={(event) => openPolicy(event, latestPolicy, "top")}
        >
          <span className="wordmark__mark"><i /><i /><i /></span>
          <span>POLICY</span>
          <b>/</b>
          <span>WEEKLY</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((open) => !open)}
          aria-expanded={menuOpen}
          aria-controls="site-navigation"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav id="site-navigation" className={menuOpen ? "site-nav site-nav--open" : "site-nav"}>
          <a
            href={policyHref(latestPolicy)}
            onClick={(event) => { closeMenu(); openPolicy(event, latestPolicy); }}
          >Latest</a>
          <a href="#field-notes" onClick={closeMenu}>Field notes</a>
          <a href="#run" onClick={closeMenu}>Run it</a>
          <a href="#archive" onClick={closeMenu}>Archive</a>
          <a className="site-nav__github" href={githubUrl} target="_blank" rel="noreferrer">
            <Github aria-hidden="true" /> GitHub
          </a>
        </nav>
      </header>

      <main id="main" tabIndex={-1}>
        <section className="hero" id="top" tabIndex={-1} aria-labelledby="policy-title">
          <div className="hero__grid" aria-hidden="true" />
          <div className="hero__issue-ghost" aria-hidden="true">
            {issueCode(policy.issue)}
          </div>
          <div className="hero__content">
            <div className="issue-label reveal">
              <span>ISSUE {issueCode(policy.issue)}</span>
              <i />
              <span>{policy.publishedLabel}</span>
            </div>
            <p className="hero__eyebrow reveal reveal--delay-1">{policy.eyebrow}</p>
            <h1 className="reveal reveal--delay-1" id="policy-title">
              {policy.title.split("\n").map((line) => <span key={line}>{line}</span>)}
            </h1>
            <p className="hero__summary reveal reveal--delay-2">{policy.summary}</p>
            <div className="hero__actions reveal reveal--delay-2">
              <a className="button button--primary" href={policy.checkpoint.url}>
                <Download aria-hidden="true" /> Download weights
                <small>{policy.checkpoint.size}</small>
              </a>
              <a className="button button--secondary" href="#run">
                Run this policy <ArrowDown aria-hidden="true" />
              </a>
            </div>
          </div>
          <aside className="hero__aside" aria-label={`Issue ${issueCode(policy.issue)} stack`}>
            <span>ISSUE {issueCode(policy.issue)} STACK</span>
            <dl>
              <div><dt>ROBOT</dt><dd>{policy.robot}</dd></div>
              <div><dt>LEARNING</dt><dd>{policy.algorithm} / {policy.trainer}</dd></div>
              <div><dt>PHYSICS</dt><dd>{policy.physics}</dd></div>
            </dl>
          </aside>
        </section>

        <section
          className="latest-section section-shell"
          id="latest"
          tabIndex={-1}
          aria-labelledby="rollout-title"
        >
          <div className="section-kicker">
            <h2 id="rollout-title">01 / ROLLOUT</h2>
            <p>Watch the behavior before reading the numbers.</p>
          </div>
          <RolloutPlayer key={policy.slug} rollout={policy.rollout} />
        </section>

        <section className="metrics-strip" aria-label="Policy facts">
          <div className="metrics-strip__label">
            <Zap aria-hidden="true" />
            <span>POLICY<br />AT A GLANCE</span>
          </div>
          {policy.metrics.map((metric) => (
            <div className="metric" key={metric.label}>
              <strong>{metric.value}</strong>
              <span>{metric.label}</span>
              {metric.note && <small>{metric.note}</small>}
            </div>
          ))}
        </section>

        <section className="field-notes section-shell" id="field-notes">
          <div className="section-heading">
            <div>
              <span className="section-heading__index">02 / FIELD NOTES</span>
              <h2>Why this one<br /><em>is cool.</em></h2>
            </div>
            <p>{policy.description}</p>
          </div>

          <div className="observations">
            {policy.observations.map((observation) => (
              <article className="observation" key={observation.number}>
                <span>{observation.number}</span>
                <div>
                  <h3>{observation.title}</h3>
                  <p>{observation.body}</p>
                </div>
                <ArrowRight aria-hidden="true" />
              </article>
            ))}
          </div>
        </section>

        <section className="run-section" id="run">
          <div className="run-section__intro section-shell">
            <div>
              <span className="section-heading__index">03 / REPRODUCE</span>
              <h2>Run it on<br />your machine.</h2>
            </div>
            <div className="requirements">
              <span>YOU'LL NEED</span>
              <ul>
                {policy.requirements.map((requirement) => (
                  <li key={requirement}><CheckCircle2 aria-hidden="true" /> {requirement}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="terminal section-shell">
            <div className="terminal__bar">
              <div><i /><i /><i /></div>
              <span>bash — issue-{issueCode(policy.issue)}</span>
              <CopyButton value={policy.runCommand} />
            </div>
            <pre><code>{policy.runCommand}</code></pre>
          </div>

          <div className="artifact section-shell">
            <div className="artifact__icon"><PackageCheck aria-hidden="true" /></div>
            <div className="artifact__title">
              <span>ARTIFACT MANIFEST</span>
              <h3>{policy.checkpoint.filename}</h3>
              <p>{policy.checkpoint.size} · PyTorch checkpoint · published by {policy.checkpoint.publisher}</p>
            </div>
            <dl className="artifact__metadata">
              <div><dt>TASK</dt><dd>{policy.task}</dd></div>
              <div><dt>RUNTIME</dt><dd>Isaac Lab {policy.isaacLabVersion} / Sim {policy.isaacSimVersion}</dd></div>
              <div><dt>RUNNER</dt><dd>{policy.trainer} / {policy.algorithm}</dd></div>
              <div className="artifact__hash">
                <dt>SHA-256</dt>
                <dd>
                  <span>{policy.checkpoint.sha256}</span>
                  <CopyButton value={policy.checkpoint.sha256} label="Copy" compact />
                </dd>
              </div>
            </dl>
            <div className="artifact__actions">
              <a className="button button--primary" href={policy.checkpoint.url}>
                <Download aria-hidden="true" /> Weights
              </a>
              <a className="button button--secondary" href={policy.checkpoint.manifestUrl}>
                <Box aria-hidden="true" /> Full manifest
              </a>
            </div>
            <p className="artifact__provenance">{policy.provenance}</p>
          </div>
        </section>

        <section className="archive section-shell" id="archive">
          <div className="section-heading section-heading--archive">
            <div>
              <span className="section-heading__index">04 / ARCHIVE</span>
              <h2>Every drop.<br /><em>No black boxes.</em></h2>
            </div>
            <div className="next-drop">
              <span>NEXT POLICY DROPS IN</span>
              <Countdown />
            </div>
          </div>

          <div className="archive-list">
            {policies.map((item) => (
              <a className="archive-row" href={policyHref(item)} onClick={(event) => openPolicy(event, item)} key={item.slug}>
                <span className="archive-row__issue">{issueCode(item.issue)}</span>
                <div className="archive-row__image">
                  <img src={item.rollout.poster} alt={`${item.robot} rollout poster for ${item.title.replace("\n", " ")}`} />
                </div>
                <div className="archive-row__title">
                  <span>{item.publishedLabel}</span>
                  <h3>{item.title.replace("\n", " ")}</h3>
                </div>
                <div className="archive-row__tags">
                  <span>{item.robot}</span><span>{item.algorithm}</span><span>{item.physics}</span>
                </div>
                <ArrowRight aria-hidden="true" />
              </a>
            ))}
            <div className="archive-row archive-row--empty" aria-label={`Issue ${latestPolicy.issue + 1} coming next week`}>
              <span className="archive-row__issue">{issueCode(latestPolicy.issue + 1)}</span>
              <div className="archive-row__empty-mark">?</div>
              <div className="archive-row__title"><span>NEXT THURSDAY</span><h3>Training now…</h3></div>
              <div className="archive-row__tags"><span>NEW ROBOT</span><span>NEW BEHAVIOR</span></div>
            </div>
          </div>
        </section>

        <section className="manifesto" id="about">
          <div className="manifesto__inner section-shell">
            <span className="section-heading__index">WHY POLICY / WEEKLY</span>
            <p>
              Robot learning gets more useful when you can <em>see it, inspect it,</em> and{" "}
              <em>run it yourself.</em>
            </p>
            <div>
              <p>One interesting policy every Thursday. Rollout, weights, config, evaluation notes, and the rough edges included.</p>
              <a className="button button--primary" href={githubUrl} target="_blank" rel="noreferrer">
                <Github aria-hidden="true" /> Watch on GitHub <ExternalLink aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-shell">
        <a
          className="wordmark"
          href={policyHref(latestPolicy, "top")}
          onClick={(event) => openPolicy(event, latestPolicy, "top")}
        >
          <span className="wordmark__mark"><i /><i /><i /></span>
          <span>POLICY / WEEKLY</span>
        </a>
        <p>Built in the open with Isaac Lab. Not an official NVIDIA publication.</p>
        <div>
          <a href={githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://isaac-sim.github.io/IsaacLab/" target="_blank" rel="noreferrer">Isaac Lab ↗</a>
          <a href="https://github.com/leggedrobotics/rsl_rl" target="_blank" rel="noreferrer">RSL-RL ↗</a>
        </div>
      </footer>
    </>
  );
}

export default App;
