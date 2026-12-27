/**
 * Brand loading screen shown every time the homepage loads (including reloads), on top
 * of the already-rendered page. Other pages open straight away. It is plain HTML + CSS so it appears with the first paint,
 * before any JavaScript loads, and needs no JavaScript to go away.
 *
 * The inline script runs before the page paints:
 *  - any page other than the homepage gets data-splash="skip";
 *  - on the homepage data-splash="on" holds the page's own entrance animations until the
 *    splash lifts (data-splash="done"), so they play when the visitor can see them.
 */
// Keep in step with the 3s delay on .site-splash in globals.css
export const SPLASH_MS = 3000

export const splashScript = `(function(){var d=document.documentElement;if(location.pathname!=="/"){d.dataset.splash="skip";return}d.dataset.splash="on";setTimeout(function(){d.dataset.splash="done"},${SPLASH_MS})})()`

export function SiteSplash() {
  return (
    <div className="site-splash" aria-hidden="true">
      <div className="site-splash-inner">
        <img src="/assets/logo/logo-splash.webp" alt="" width={560} height={307} fetchPriority="high" />
        <span className="site-splash-line" />
      </div>
    </div>
  )
}
