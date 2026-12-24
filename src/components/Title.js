export default function Title({ children }) {
  return (
    <h1 aria-label={children}>
      <span className="type-name" aria-hidden="true">
        {Array.from(children, (letter, i) => <span key={i} style={{ '--i': i }}>{letter}</span>)}
      </span>
    </h1>
  );
}
