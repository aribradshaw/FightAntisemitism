// Link back to the main site. It sits left of the account button; on pages
// without one (the landing page) it takes the corner itself. Keep the 1340px
// breakpoint in step with .hashem-faith-home in index.css.
export default function HashemFaithHome({ solo = false }) {
  return (
    <a
      href="https://hashem.faith/"
      className={`hashem-faith-home${solo ? ' hashem-faith-home--solo' : ''}`}
      title="Go to Hashem.Faith"
    >
      <picture>
        <source media="(min-width: 1340px)" srcSet="/hashem-faith-logo.svg" />
        <img src="/hashem-faith-mark.svg" alt="Hashem.Faith" />
      </picture>
    </a>
  )
}
