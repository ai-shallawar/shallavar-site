import Link from "next/link";

export default function NotFound() {
  return (
    <header className="hd t-sky">
      <div className="w">
        <h1>This page flew away</h1>
        <p className="lead">The address may be wrong, or the page has moved.</p>
        <div className="row">
          <Link className="btn" href="/">Go to the home page</Link>
          <Link className="btn alt" href="/services">See our services</Link>
        </div>
      </div>
    </header>
  );
}
