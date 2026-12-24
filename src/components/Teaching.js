const courses = [
  ['Spring 2026', 'EAS 5160 / 5170', 'Mathematical Foundations of Machine Learning', 'Online'],
  ['Fall 2025', 'ESE 5300', 'Elements of Probability Theory', 'Head TA'],
  ['Spring 2025', 'CIS 3200', 'Introduction to Algorithms', 'Head of Homework Committee'],
  ['Spring & Fall 2024', 'CIS 1600', 'Discrete Math', 'Head of Homework Committee'],
];

export default function Teaching() {
  return (
    <ul className="courses">
      {courses.map(([term, code, course, detail]) => (
        <li key={code}>
          <span className="meta">{term}</span>
          <div>{course}<div className="meta">{code} · {detail}</div></div>
        </li>
      ))}
    </ul>
  );
}
