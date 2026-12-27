import { Fragment } from "react";

/** The box people must tick before they send anything. The browser stops the form until it is ticked, and the server checks it again. */
export default function Agree({ links, className }: { links: { label: string; href: string }[]; className?: string }) {
  return (
    <label className={className}>
      <input type="checkbox" name="agree" value="yes" required />
      <span>
        I have read and agree to the{" "}
        {links.map((l, i) => (
          <Fragment key={l.href}>
            {i > 0 && " and "}
            <a href={l.href} target="_blank" rel="noopener">{l.label}</a>
          </Fragment>
        ))}
      </span>
    </label>
  );
}
