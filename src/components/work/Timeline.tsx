/* Draft plan: edit to match how your team really delivers */
const WEEKS = [
  { when: "Week 1", title: "Brainstorm", get: "A short project brief, page list and timeline." },
  { when: "Week 2", title: "Wireframes", get: "Clickable layouts of your main pages." },
  { when: "Week 3", title: "Visual design", get: "Colours, type and finished screens to approve." },
  { when: "Weeks 4–5", title: "Build", get: "A private preview link you can test as we go." },
  { when: "Week 6", title: "Big launch", get: "Your site goes live, with a handover walkthrough." },
];

export function Timeline() {
  return (
    <section className="wx-time" aria-labelledby="wx-time-title">
      <h2 id="wx-time-title">Meet the process</h2>
      <p>What you get each week on a typical website project.</p>
      <ol>
        {WEEKS.map((w) => (
          <li key={w.when}>
            <span>{w.when}</span>
            <h3>{w.title}</h3>
            <p>{w.get}</p>
          </li>
        ))}
      </ol>
      <a href="/contact">Start your project</a>
    </section>
  );
}
