export const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function NewTab({ children, ...props }) {
  return <a {...props} {...newTab}>{children}</a>;
}
