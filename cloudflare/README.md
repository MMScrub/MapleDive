# Optional community rarity

GitHub Pages serves only the game. Keep this folder out of the Pages artifact. The Worker requires a Cloudflare Workers Free account with D1 and a workers.dev subdomain. The public tracking address is configured in tracking.js. An empty address disables all requests. The Worker needs the existing DB binding and a daily 00:05 UTC cleanup trigger. No Cloudflare secrets belong in client code.

For a fresh deployment only, from this directory, using an authenticated Wrangler session, create mapledive-counts with `npx wrangler d1 create mapledive-counts` and put the returned database_id into wrangler.toml. Apply schema.sql once via `npx wrangler d1 execute mapledive-counts --remote --file=schema.sql`. Deploy using `npx wrangler deploy`. Verify GET /v1/tiers with Origin https://mmscrub.github.io, then set endpoint in ../tracking.js to the Worker HTTPS origin without a trailing slash. Deploy the game separately. Keep the answer order in sync between the Worker and client and bump the API version when changing it.

Each accepted pick sends an indexed answer, question ID, UTC date, mode and rotating random per-question ticket. Each browser counts once per question, mode and day. No raw guesses or player accounts. Users can disable contributions in Help. Tickets are cleared daily at 00:05 UTC, aggregates after 90 days. Only tiers are public. Browser storage and origin checks limit accidental repeats, but cannot guarantee unique humans. Add abuse controls if needed. Do not enable paid upgrades. Requests may fail if Free quotas are exceeded. Play continues locally.

## Blended scoring

Use the last 90 completed UTC days of Daily responses for each exact question ID. Exclude Practice and the current day. A question with fewer than 10 accepted picks uses its editorial tiers. Otherwise, the community weight is the smaller of two thirds and `n / (n + 30)`, where n is the number of counted picks. Round the weighted tier to the nearest integer.

- Below 30 picks or two per possible answer on average, only lower an answer when it has at least three picks and at least twice its expected count under an even split. Blend toward Beginner and limit the decrease to one tier. Never promote based on silence in this phase.
- With more evidence, add one to each count, then compare its share with an even split. Ratios at or above 2, 1, 0.5, 0.25 and below 0.25 give community tiers 1 through 5. Answers with fewer than three picks cannot be demoted in this phase.
- The client freezes scores for the run and applies its one or two Mesillion limit after removing earlier picks. The limit and the weights are game design choices. They do not estimate the probability that any person knows an answer.

Run `node cloudflare/test.mjs` with Node 24 from the project root. The bundle includes the same starting tiers as the client. Regenerate it whenever those tiers or the question catalog change.

For a dashboard deployment regenerate the single-module copy with `node cloudflare/bundle.mjs > cloudflare/dashboard.mjs` from the repository root. Deploy this module with the existing DB binding. The GitHub Pages site does not serve it.
