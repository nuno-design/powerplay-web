# Powerplay design context

Before future blueprint or construction visual work, read `design-references/blueprints/README.md` and inspect the relevant user-provided reference images in that folder. The user explicitly asked to retain these and use them next time.

Use one consistent square drafting grid unless the user explicitly requests a different grid. All decorative grids share the same `--square` value on both axes. Keep the body grid centered on a grid line, page widths in whole cells, and section dividers opaque so grids never overlap. The previously reported squished cells in `design-references/blueprints/01-grid-proportions-issue.png` were caused by overlapping, offset grids and have been corrected.

Each shared divider edge has one line owner. `.square-break` draws its two horizontal seams and uses the same fine diagonal `--gutter-hatch` as the outer side margins, on a subtle neutral gray (`#F5F5F5`) light-theme surface shared with the vertical gutters; preceding sections and final card rows must not add a bottom border there. Preserve its one-cell height and section alignment. Page rails sit on the body's grid coordinates using pseudo-elements, not outward shadows that create adjacent strokes. Keep internal card-row borders on the following row only.

All blueprint visuals must use the same blue hues unless the user explicitly requests otherwise. Reuse the shared `--blueprint-base`, `--blueprint-tint`, `--blueprint-grid`, `--blueprint-paper`, and `--blueprint-overlay` tokens in `app/globals.css` across the hero, product visuals, construction story, testimonial, and future blueprint surfaces. Do not add section-specific color washes, gradients, opacity, or filters that change their hue or tint strength. Preserve the existing parallax and square grid.

Keep two full layout-grid columns in each desktop outer gutter. The desktop canvas has 32 columns with 28 content columns. Mobile uses a 16-column content canvas between fixed 8px outer gutters, with 16px horizontal content padding. Its square size is (100vw - 16px) / 16, and the grid is centered on the viewport. Keep cell sizes fluid and boundaries aligned. The user requested Conductor-inspired side margins: the outer cell uses fine diagonal hatching and the inner cell stays clear, separated by a light vertical rule. This is an intentional exception to the decorative square grid; preserve the square grid inside the page and its section alignment. Reuse `--gutter-surface` and `--gutter-hatch` for the body and pinned blueprint scene so the margins remain consistent while scrolling.

Section boundaries must align with the continuous body grid vertically as well as horizontally. `GridAlignment` rounds content-driven section ends to whole cells after resize, font loading, and tab changes. It discovers `main > section` automatically and aligns nested rows before their containing section. Add selectors for new internal structural rows when needed. Measure document coordinates using the current scrollY on each read; cached viewport offsets drift during reflow while scrolled. Use whole-cell column spans totaling 28 on desktop; avoid fractional splits such as 30-column ratios in the 28-column canvas. Keep hero blueprint padding visually balanced when a row grows to the next cell.

The user explicitly requires an alignment check after every addition, removal, typography change, or layout edit. Verify rendered section boundaries against the actual body background cell size at desktop and mobile widths, including after a tab change; tolerance is at most 1 CSS pixel. Check the continuous gutter/divider grid visually as well. This is standing authorization for focused browser QA. Do not claim alignment based on CSS or a passing build alone. The alignment observer must survive streamed content, hot updates, newly mounted panels, font loading, and image loading.

Brand primary blue is `#0029B5`. Derive blue accents from this color and preserve the black wordmark, black headings, and white secondary CTA treatment.

Dashboard typography follows the same neutral palette: black values, row text, and tab labels; neutral gray secondary labels and units. Do not tint dashboard text blue. Reserve blue for data bars and the active tab underline.

Keep the hero blueprint section and dashboard frame height stable across Progress, Materials, and Cashflow tabs. Longer dashboard content scrolls inside the active panel beneath the fixed dashboard header; do not enlarge the surrounding section to fit charts.

Use semantic green for successful actions and completed work: completion checks, approved/verified/closed badges, and sign-off confirmations. Use the shared `--success*` tokens, including a soft green surface for completion messages. Pending states stay neutral; numeric metrics and ordinary record text stay black. The user explicitly wants success to feel positive and distinct.

Preserve the Powerplay symbol’s three distinct overlapping color layers. Use primary `#0029B5`, midtone `#4261C8`, and highlight `#8C9FDE`; a single solid fill erases its folded shape.

Do not add decorative labels such as “Illustrative project”, “Sample project data”, or similar meta labels to product visuals. Keep copy useful to the visitor; the user explicitly rejected these labels.

Brand secondary is red `#ED4856`. Use the shared `--brand-secondary` token for accents, including the enterprise illustration hover ink, and keep the wordmark dot and custom cursor in the same red.

In dark mode, enterprise illustration linework uses light brand-blue ink (#9BB7F5), deepening to #648BE2 on card hover. Keep secondary red restricted to the existing small clipped accent faces, with the original sketch hatching preserved. Do not use white linework or recolor the entire illustration red. Preserve transparent paper and the existing light-theme treatment.

Use pure achromatic grays for light-theme neutrals (equal R, G, and B). Dark mode is an explicit user-requested exception: use a near-black brand-blue hue for surfaces, gutters, borders, and inactive tracks, with main surface `#11141E` and background/gutters `#0C0E16`. Keep text neutral, preserve the light-theme gray gutters, and retain the brand blue, secondary red, and semantic success green accents.

Always load and refresh in light mode. The theme toggle applies only to the current visit; do not restore a saved dark preference. The site supports a dark theme via `data-theme="dark"` on the root; press D outside editable fields to toggle. Neutral CSS uses `--theme-*` tokens with original light values as fallbacks. In dark mode use light neutral text and wordmark, use the shared theme-aware blueprint palette, and use the same primary blue for chart ink and semantic green for readability. Preserve both themes when adding surfaces or visuals.

Secondary text uses shared theme tokens everywhere: `--theme-text-muted` is `#646464` in light mode and white at 70% opacity in dark mode; `--theme-text-subtle` is `#767676` in light mode and white at 60% in dark mode. `--muted-foreground` and `--blue-mid` alias the muted token. Keep descriptions, captions, chart labels, and dashboard units consistent, while retaining white text on blueprint surfaces and semantic success colors.

Dark-theme interactive primary blue is `#1053E7`, with hover `#0D47C4`; the dark logo layers are `#1053E7`, `#4E80ED`, and `#9BB7F5`. Light-theme brand blue stays `#0029B5`. Shared blueprint surfaces use the primary brand blue in dark mode too; the user rejected the muted navy treatment as too dull. Use dark `--blueprint-base: var(--blue)`, `--blueprint-tint: #1053e7b3`, `--blueprint-grid: #ffffff17`, and `--blueprint-ink: #9BB7F5`; preserve the existing light palette, square grid, and parallax.

Enterprise capability illustrations stay brand blue in their default state. Do not desaturate them to grayscale; preserve the clipped red hover accents and dark-theme blue ink.

The opening logo animation must run completely on every page load and refresh. Server-render the white intro cover and keep the page hidden until the drawing resolves. Never add wall-clock dismissal timers or bypasses for hash URLs, small screens, or returning visits. Pause playback while the document is hidden. Optional sound must not control visual completion.
