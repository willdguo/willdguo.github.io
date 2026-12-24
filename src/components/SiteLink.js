const newTab = { target: '_blank', rel: 'noopener noreferrer' };

export default function SiteLink({ href, openInNewTab = false, children, ...props }) {
  const url = new URL(href, window.location.href);
  // Quartz shares the production hostname but is a separate notes site.
  const outside = /^https?:$/.test(url.protocol) &&
    (url.origin !== window.location.origin || url.pathname.startsWith('/quartz/'));
  return <a href={href} {...props} {...(outside || openInNewTab ? newTab : {})}>{children}</a>;
}
