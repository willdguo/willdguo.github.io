export default function Title({ children, variant, replay }) {
  const projects = children === 'Projects';
  if (projects && variant !== 'f1' && variant !== 'f4') return <h1>{children}</h1>;
  return (
    <h1 aria-label={children}>
      <span className="type-name" key={variant + replay} aria-hidden="true">
        {Array.from(children, (letter, i) => <span key={i} style={{ '--i': i }}>{letter}</span>)}
      </span>
    </h1>
  );
}
