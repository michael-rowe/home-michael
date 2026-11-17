import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { resolveRelative, simplifySlug } from "../util/path"
import { getDate } from "./Date"
import recentStyle from "./styles/recentNotes.scss"
import style from "./styles/newsletterNav.scss"
import { classNames } from "../util/lang"

// Issues go out when they're ready, not monthly, so each is labelled by its
// title, with the send date (the frontmatter `date`) underneath. Local-time
// day on a UTC-midnight date — see RecentlyAddedList.
function issueDate(d: Date): string {
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })
}

// Left-hand "Past issues" panel for the newsletter archive.
// Lists every published newsletter (type: newsletter), most recent first, labelled by title and send date.
export default (() => {
  const NewsletterNav: QuartzComponent = ({
    fileData,
    allFiles,
    cfg,
    displayClass,
  }: QuartzComponentProps) => {
    const currentSlug = simplifySlug(fileData.slug!)
    if (
      !(
        currentSlug === "Newsletters" ||
        currentSlug.startsWith("Newsletters/") ||
        currentSlug === "newsletter"
      )
    ) {
      return null
    }

    const issues = allFiles
      .filter((f) => (f.frontmatter?.type as string | undefined) === "newsletter")
      .sort((a, b) => (getDate(cfg, b)?.getTime() ?? 0) - (getDate(cfg, a)?.getTime() ?? 0))

    if (issues.length === 0) {
      return null
    }

    return (
      <div class={classNames(displayClass, "recent-notes", "newsletter-nav")}>
        <h3>Past issues</h3>
        <ul class="recent-ul">
          {issues.map((f) => {
            const d = getDate(cfg, f)
            const label = (f.frontmatter?.title as string | undefined) ?? simplifySlug(f.slug!)
            const isActive = simplifySlug(f.slug!) === currentSlug
            return (
              <li class={`recent-li${isActive ? " active" : ""}`}>
                <div class="section">
                  <div class="desc">
                    <h3>
                      <a
                        href={resolveRelative(fileData.slug!, f.slug!)}
                        class="internal"
                        aria-current={isActive ? "page" : undefined}
                      >
                        {label}
                      </a>
                    </h3>
                  </div>
                  {d && (
                    <p class="meta">
                      <time datetime={d.toISOString()}>{issueDate(d)}</time>
                    </p>
                  )}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  NewsletterNav.css = recentStyle + "\n" + style
  return NewsletterNav
}) satisfies QuartzComponentConstructor
