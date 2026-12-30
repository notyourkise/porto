/* eslint-disable @next/next/no-html-link-for-pages */

// Halaman "/" mengarahkan ke bahasa yang sesuai dengan browser.
const redirectScript = `location.replace((navigator.language||"id").toLowerCase().indexOf("en")===0?"/en/":"/id/")`;

export default function Page() {
  return (
    <main>
      <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
      <noscript>
        <meta httpEquiv="refresh" content="0;url=/id/" />
      </noscript>
      <a href="/id/">Bahasa Indonesia</a> | <a href="/en/">English</a>
    </main>
  );
}
