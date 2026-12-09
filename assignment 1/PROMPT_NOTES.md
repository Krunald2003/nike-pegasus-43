# Prompt notes

Request (saved as given):

> Build a Next.js shoe page with Tailwind CSS from my page plan in this folder and "Pegasus 43 size and stock list".
>
> Rules:
> - Fit a 375-pixel phone screen with no pinching and no sideways scrolling.
> - Use the first-screen order from my page plan.
> - Show price $140 and colorway Black/White-Volt once, above the sizes.
> - Show all 26 sizes in display_order as a grid of large tap buttons, labelled with size_label, like M 9 / W 10.5.
> - Grey out the sold-out sizes M 3.5, M 10, M 15.5 and M 16, and make them not tappable.
> - Add a small "Only a few left" note on every size whose stock_status is low_stock.
> - Put the photo in a fixed-size box so the sizes never jump while it loads.
>
> Hand back a working Next.js page with Tailwind CSS that I can run locally and open at phone size. Also save this request in a file called PROMPT_NOTES.md.

Slow 4G phone trace request (saved as given):

> Start the Next.js dev server if it isn't running. Then use Chrome DevTools MCP to record a performance trace of the Pegasus 43 shoe page, from first paint to fully loaded.
>
> Phone screen: 375 x 812 CSS px viewport, 3x pixel density, mobile on.
> Network and CPU: throttle to Slow 4G with 150 ms round trip and 1638.4 Kbps, plus a 4x CPU slowdown.
>
> Hand back: each element that moves the element with data-testid="size-grid", how many px it moves the grid, and when in the load it happens. Don't change any code yet.
