const highlights = [
  { value: "02", label: "Peer-reviewed publications" },
  { value: "ERA5 · CMIP", label: <>Examined daily data<br />~45 years</> },
  { value: "06", label: "Asian subregions examined" },
  { value: "Python + R", label: "Primary programming languages" },
];

const capabilities = [
  { number: "01", title: "Data Analysis", text: "Explore, process, and work with large datasets to identify meaningful patterns and trends." },
  { number: "02", title: "Statistical Analysis", text: "Apply statistical methods to examine trends, probability, uncertainty, and relationships." },
  { number: "03", title: "Data Visualization", text: "Use charts and spatial visualizations to make analytical results easier to interpret." },
  { number: "04", title: "Applied Insights", text: "Connect evidence to research and practical questions, then communicate what the findings mean." },
];

const skills = [
  { title: "Programming & data processing", items: ["Python", "R", "Large-scale data processing", "Reproducible workflows"] },
  { title: "Statistical analysis", items: ["Statistical analysis", "Trend analysis", "Attribution methods", "Probability and dependence"] },
  { title: "Visualization", items: ["Data visualization", "Geospatial visualization", "Research communication"] },
  { title: "Climate & environmental data", items: ["Hydroclimatology", "Climate extremes", "ERA5 reanalysis", "Environmental datasets"] },
];

const publications = [
  {
    id: "study-2024",
    year: "2024",
    title: "Investigating the spatial and temporal characteristics of compound dry hazard occurrences across the pan-Asian region",
    authors: "Davy Jean Abella and Kuk-Hyun Ahn",
    journal: "Weather and Climate Extremes, 44, 100669",
    doi: "https://doi.org/10.1016/j.wace.2024.100669",
    project: "case-2024",
  },
  {
    id: "study-2025",
    year: "2025",
    title: "Understanding the 2023 compound dry hazard events across the pan-Asian region",
    authors: "Abella, D. J., & Ahn, K.-H.",
    journal: "Environmental Research Letters, 20(11), 114003",
    doi: "https://doi.org/10.1088/1748-9326/ae08cf",
    project: "case-2025",
  },
];

function Arrow() { return <span aria-hidden="true">↗</span>; }

function CapabilityIcon({ index }: { index: number }) {
  const paths = [
    <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 5 5M8 11h6M11 8v6" /></>,
    <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-4 3 2 6-7" /><circle cx="20" cy="6" r="1" /></>,
    <><path d="M4 19V5M4 19h17" /><path d="m7 15 4-5 3 3 5-7" /></>,
    <><path d="M4 5h16M4 12h11M4 19h16" /><circle cx="19" cy="12" r="2" /></>,
  ];
  return <svg className="capability-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[index]}</svg>;
}

function Study2025Chart() {
  const values = [
    { key: "HD", label: "Heatwave + drought", value: "8.7%", width: "8.7%" },
    { key: "HF", label: "Heatwave + fire", value: "34.6%", width: "34.6%" },
    { key: "HDF", label: "Heatwave + drought + fire", value: "7.1%", width: "7.1%" },
    { key: "DF", label: "Drought + fire", value: "12.1%", width: "12.1%" },
  ];
  return <figure className="extent-chart" aria-labelledby="extent-title">
    <div className="chart-heading"><div><p className="eyebrow">PUBLISHED STUDY · 2023</p><h3 id="extent-title">Share of Asia affected</h3></div><span className="chart-unit">LAND AREA</span></div>
    <div className="chart-bars">{values.map((item) => <div className="bar-row" key={item.key}>
      <div className="bar-label"><span>{item.label}</span><strong>{item.value}</strong></div>
      <div className="bar-track"><span style={{ width: item.width }} /></div>
    </div>)}</div>
    <figcaption>Spatial extent of compound hazard types reported for 2023. Recreated from published results; values are not a new analysis.</figcaption>
  </figure>;
}

function ReturnPeriodFigure() {
  return <figure className="return-period-figure">
    <img
      src="https://content.cld.iop.org/journals/1748-9326/20/11/114003/revision2/erlae08cff3_hr.jpg"
      alt="Published Figure 3 from the 2025 study, including the return-period graphs for compound-event severity in panel c and duration in panel f."
      loading="eager"
      decoding="async"
    />
    <figcaption>Published Figure 3 · Return periods for 2023 compound-event severity and duration. <a href="https://doi.org/10.1088/1748-9326/ae08cf" target="_blank" rel="noreferrer">View paper <Arrow /></a></figcaption>
  </figure>;
}

export default function Home() {
  return <>
    <header className="site-header">
      <nav className="nav-wrap" aria-label="Main navigation">
        <a href="#top" className="wordmark" aria-label="Davy Jean Abella — back to top">
          <span>DJA</span>
          <svg className="wordmark-icon" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
            <path d="M3 16.5V4M3 16.5h14" />
            <path d="m5.5 13 3-3 2.5 1.5 4.5-6" />
          </svg>
        </a>
        <div className="nav-links"><a href="#about">About</a><a href="#work">Selected work</a><a href="#publications">Publications</a><a href="#contact">Contact</a></div>
      </nav>
    </header>

    <main id="top">
      <section className="hero section-wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-identity">Davy Jean Abella <span>·</span> Data Analyst | Researcher</p>
          <h1 id="hero-title">Turning complex data into clear, meaningful insights.</h1>
          <p className="hero-description">I analyze complex datasets, uncover meaningful patterns, and transform information into clear visualizations and insights that support better understanding and decision-making.</p>
          <p className="hero-specialties">Python <i>·</i> R <i>·</i> Statistical analysis <i>·</i> Data processing <i>·</i> Data visualization</p>
          <div className="hero-actions"><a className="button button-primary" href="#work">Explore my work <span aria-hidden="true">↓</span></a><a className="button button-secondary" href="#publications">View publications <span aria-hidden="true">↗</span></a></div>
        </div>
        <div className="hero-visual">
          <Study2025Chart />
          <ReturnPeriodFigure />
        </div>
      </section>

      <section className="highlights section-wrap" aria-label="Professional highlights">
        {highlights.map((item) => <article className="highlight" key={item.value}><strong>{item.value}</strong><span>{item.label}</span></article>)}
      </section>

      <section className="section section-about" id="about">
        <div className="section-wrap">
          <div className="section-kicker"><span>01</span><span>ABOUT ME</span></div>
          <div className="about-grid">
            <h2>Understanding data.<br />Discovering patterns.<br /><em>Communicating insights.</em></h2>
            <div className="about-copy">
              <p className="lead">My analytical practice is grounded in Civil and Environmental Engineering and an MSc in Engineering from Kongju National University, completed in August 2024. I was a Global Korea Scholarship recipient from 2021 to 2024.</p>
              <p>Since February 2025, I have worked as a Research Associate at the Atmospheric-Hydrologic Nexus Laboratory (AHN Lab), investigating hydroclimatic extremes and compound events. I process large meteorological and environmental datasets using Python and R, apply statistical and attribution methods, and develop reproducible workflows for analysis and visualization.</p>
              <p>My research experience has shaped how I approach data questions: work carefully with evidence, make patterns visible, and explain what results can—and cannot—tell us. I am also interested in broader applications of data science, machine learning, and AI.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-capabilities" id="what-i-do">
        <div className="section-wrap">
          <div className="section-kicker"><span>02</span><span>WHAT I DO</span></div>
          <div className="section-intro"><h2>From analytical questions<br />to <em>understandable answers.</em></h2><p>Capabilities developed through environmental data analysis and research.</p></div>
          <div className="capability-grid">{capabilities.map((item, index) => <article className="capability" key={item.number}><div className="capability-top"><span>{item.number}</span><CapabilityIcon index={index} /></div><h3>{item.title}</h3><p>{item.text}</p></article>)}</div>
        </div>
      </section>

      <section className="section section-work" id="work">
        <div className="section-wrap">
          <div className="section-kicker"><span>03</span><span>SELECTED PROJECTS</span></div>
          <div className="section-intro"><h2>Research as analytical<br /><em>case studies.</em></h2><p>Two connected studies, presented as distinct investigations. Findings and figures below are attributed to their published papers.</p></div>

          <article className="case-study-card" id="case-2024">
            <div className="case-heading"><div><p className="eyebrow">RESEARCH 01 · Climate extremes; Compound dry hazards; Cascading events; Pan-Asian region</p><h3>Compound dry hazards across Asia</h3></div><span className="case-year">1980—2021</span></div>
            <p className="case-summary">How have heatwaves, droughts, fire dangers, and extreme winds occurred together across the Pan-Asian region; where are cascading events concentrated?</p>
            <div className="study-facts"><div><span>DATA</span><p>ERA5 reanalysis · 1980–2021</p></div><div><span>APPROACH</span><p>Threshold-based hazard identification, spatial and temporal analysis, cascading-event analysis</p></div><div><span>METHODS</span><p>Mann–Kendall trend test, Sen’s slope, likelihood multiplication factor</p></div></div>
            <div className="case-bottom"><div><h4>Reported findings</h4><ul><li>Compound dry hazards increased in spatial extent across Asia.</li><li>Hotspots were concentrated mainly in East, South, and Southeast Asia.</li><li>Cascading-event frequency and duration increased in several subregions.</li></ul></div><div className="regional-scope"><span>REGIONAL SCOPE</span><strong>6 Asian subregions</strong><p>North · Central · East · West · South · Southeast</p></div></div>
            <details className="case-details"><summary>Explore study details <span aria-hidden="true">+</span></summary><div className="details-grid"><div><h4>Research objectives</h4><ul><li>Evaluate interannual variability and identify geographical hotspots.</li><li>Analyze changes in the frequency and duration of cascading events.</li><li>Examine dependence among compound hazards.</li></ul></div><div><h4>Analytical outputs</h4><p>Spatial and temporal analysis of ERA5-derived hazards and cascading events across the Pan-Asian region.</p></div><div className="study-highlights"><h4>Study Highlights</h4><ul><li>Cascading-event frequency and duration increased, particularly in densely populated areas of North, Central, East, and West Asia.</li><li>South Asia experienced conspicuous declines in cascading events.</li><li>Dependence among dry hazards varied across Asian regions, revealing diverse spatial relationships.</li></ul></div><div className="contribution-note details-contribution"><p className="credit-heading"><strong>CRediT authorship contribution statement:</strong></p><p className="credit-author"><strong>Davy Jean Abella</strong>: Writing – original draft, Investigation, Formal analysis, Conceptualization.</p><p className="credit-author"><strong>Kuk-Hyun Ahn</strong>: Writing – review &amp; editing, Validation, Supervision, Project administration.</p></div><figure className="study-figure"><img src="/images/study1_img1.jpg" alt="Annual spatial extent of compound dry hazards in Asia from 1980 to 2021, with trend lines and confidence intervals." /><figcaption>Fig. 3. (excerpt from the article) <strong>The annual percentage of areas in Asia covered by each compound dry hazard (CDH) combination from 1980 to 2021.</strong> Each combination shows the interannual variability of the spatial extent of occurrence of CDHs in the entire Asian region. The slope (red line), confidence interval (red bandwidth) and magnitude of trend (slope) are also presented. slope values with asterisk (*) indicate significant trends (p-value &lt; 0.05). The slope of the trends show an increase of CDHs occurrence where all dry hazard combinations excluding DF and DW have shown significant upward trends. (For interpretation of the references to color in this figure legend, the reader is referred to the Web version of this article.)</figcaption></figure><figure className="study-figure"><img src="/images/study1_img2.jpg" alt="Maps showing return periods of compound dry hazards across Asia, with adjacent horizontal histograms." /><figcaption>Fig. 5. (excerpt from the article) <strong>Return periods of compound dry hazards (CDHs) in Asia</strong> (hotspots are indicated in red color). The horizontal histograms adjacent to each map represent the percentage (%) distribution of return period intervals for each CDH occurrence. Definitions of each CDH combination are indicated in Table 1. (For interpretation of the references to color in this figure legend, the reader is referred to the Web version of this article.)</figcaption></figure><p className="details-source">Full publication details and DOI are listed in <a href="#study-2024">Research &amp; Publications</a>.</p></div></details>
          </article>

          <article className="case-study-card case-study-card--2025" id="case-2025">
            <div className="case-heading"><div><p className="eyebrow">RESEARCH 02 · COMPOUND EVENTS</p><h3>The 2023 heatwave, drought, and fire events</h3></div><span className="case-year">PUBLISHED · 2025</span></div>
            <p className="case-summary">A study of the 2023 compound heatwave, drought, and fire events across the Pan-Asian region, examining their spatial extent, severity, duration, and historical context.</p>
            <Study2025Chart />
            <div className="study-facts"><div><span>DATA</span><p>ERA5 reanalysis · historical context 1960–2023</p></div><div><span>APPROACH</span><p>Threshold-based identification of compound hazards across six Asian subregions</p></div><div><span>CONTEXT</span><p>Extended warm season · April–October</p></div></div>
            <div className="case-bottom"><div><h4>Reported findings</h4><ul><li>Heatwave-driven compound-event extent has increased 4–8 fold since 1980.</li><li>In 2023, compound heatwave–drought–fire events covered 7.1% of Asia’s land area.</li><li>The 2023 HDF severity had an approximate 23-year return period; its duration had a return period exceeding 40 years, a record high.</li></ul></div><div className="regional-scope"><span>RESEARCH CONTEXT</span><strong>Six subregions</strong><p>East and Southeast Asian urban cores were identified as hotspots in the study.</p></div></div>
            <details className="case-details"><summary>Explore study details <span aria-hidden="true">+</span></summary><div className="details-grid"><div><h4>Research objectives</h4><ul><li>Describe the 2023 compound heatwave, drought, and fire events across the Pan-Asian region.</li><li>Examine their spatial extent, severity, duration, and historical context.</li><li>Compare compound-event characteristics across six Asian subregions.</li></ul></div><div><h4>Analytical outputs</h4><p>ERA5-based historical analysis of compound-event characteristics from 1960–2023, alongside CMIP6-based attribution and projections.</p></div><div className="study-highlights"><h4>Study Highlights</h4><ul><li>Heatwave-driven compound-event extent has increased 4–8 fold since 1980.</li><li>In 2023, compound heatwave–drought–fire events covered 7.1% of Asia’s land area.</li><li>The 2023 HDF severity had an approximate 23-year return period; its duration had a return period exceeding 40 years, a record high.</li></ul></div><div className="contribution-note details-contribution"><p className="credit-heading"><strong>CRediT authorship contribution statement:</strong></p><p className="credit-author"><strong>Davy Jean Abella</strong>: Writing – original draft, Investigation, Formal analysis, Conceptualization.</p><p className="credit-author"><strong>Kuk-Hyun Ahn</strong>: Writing – review &amp; editing, Validation, Supervision, Project administration.</p></div><p className="details-source">Findings summarized from the <a href="https://doi.org/10.1088/1748-9326/ae08cf" target="_blank" rel="noreferrer">published Environmental Research Letters paper <Arrow /></a>.</p></div></details>
          </article>
        </div>
      </section>

      <section className="section section-skills" id="skills">
        <div className="section-wrap">
          <div className="section-kicker"><span>04</span><span>TECHNICAL SKILLS</span></div>
          <div className="section-intro"><h2>Tools and methods<br /><em>used in my work.</em></h2><p>Areas supported by my research and analytical practice; no proficiency ratings implied.</p></div>
          <div className="skills-list">{skills.map((group, index) => <article className="skills-row" key={group.title}><span className="skills-index">0{index + 1}</span><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
          <p className="skills-interest">Machine learning and AI are professional interests; no completed work in these areas is claimed here.</p>
        </div>
      </section>

      <section className="section section-publications" id="publications">
        <div className="section-wrap">
          <div className="section-kicker"><span>05</span><span>RESEARCH &amp; PUBLICATIONS</span></div>
          <div className="section-intro"><h2>Peer-reviewed<br /><em>research.</em></h2><p>Published work demonstrating research experience with complex climate data and analytical methods.</p></div>
          <div className="publication-list">{publications.map((paper) => <article className="publication" id={paper.id} key={paper.id}><span className="publication-year">{paper.year}</span><div className="publication-main"><h3>{paper.title}</h3><p>{paper.authors}</p><p className="publication-journal-line"><em>{paper.journal}</em></p><div className="publication-links"><a href={paper.doi} target="_blank" rel="noreferrer">Open DOI <Arrow /></a><a href={`#${paper.project}`}>View case study ↓</a></div></div><span className="publication-status">PUBLISHED</span></article>)}</div>
        </div>
      </section>

      <section className="contact" id="contact"><div className="section-wrap contact-inner"><div><p className="eyebrow">06 · CONTACT</p><h2>Have a question<br />worth <em>exploring?</em></h2></div><div className="contact-copy"><p>I welcome research and analytics conversations, collaboration, and professional opportunities.</p><a className="contact-email" href="mailto:davyabellakr@gmail.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg><span>Email: davyabellakr@gmail.com</span></a></div></div></section>
    </main>
    <footer className="footer"><div className="section-wrap"><span>© 2026 Davy Jean Abella</span><a href="#top">Back to top ↑</a></div></footer>
  </>;
}
