const courses = [
  ['Spring 2026', 'EAS 5160 / 5170 (Online)', 'Mathematical Foundations of Machine Learning', 'TA'],
  ['Fall 2025', 'ESE 5300', 'Elements of Probability Theory', 'Head TA'],
  ['Spring 2025', 'CIS 3200', 'Introduction to Algorithms', 'TA'],
  ['Spring & Fall 2024', 'CIS 1600', 'Discrete Math', 'TA'],
];

export default function Teaching({ yearEgg }) {
  return (
    <ul className="courses">
      {courses.map(([term, code, course, detail]) => (
        <li key={code}>
          <span className="meta">
            {yearEgg && term === 'Spring 2025' ? <>Spring {yearEgg}</> : term}
          </span>
          <div>{course}<div className="meta">{code} · {detail}</div></div>
        </li>
      ))}
    </ul>
  );
}
