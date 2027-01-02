# Optional community rarity

GitHub Pages serves only the game. Keep this folder out of the Pages artifact. The Worker requires a Cloudflare Workers Free account with D1 and a workers.dev subdomain. The public tracking address is configured in tracking.js. An empty address disables all requests. The Worker needs the existing DB binding and a daily 00:05 UTC cleanup trigger. No Cloudflare secrets belong in client code.

For a fresh deployment only, from this directory, using an authenticated Wrangler session, create mapledive-counts with `npx wrangler d1 create mapledive-counts` and put the returned database_id into wrangler.toml. Apply schema.sql once via `npx wrangler d1 execute mapledive-counts --remote --file=schema.sql`. Deploy using `npx wrangler deploy`. Verify GET /v1/tiers with Origin https://mmscrub.github.io, then set endpoint in ../tracking.js to the Worker HTTPS origin without a trailing slash. Deploy the game separately. Keep the answer order in sync between the Worker and client and bump the API version when changing it.

Each accepted pick sends an indexed answer, question ID, UTC date, mode and rotating random per-question ticket. Each browser counts once per question, mode and day. No raw guesses or player accounts. Users can disable contributions in Help. Tickets are cleared daily at 00:05 UTC, aggregates after 90 days. The public API returns tiers and thresholded aggregate counts. Browser storage and origin checks limit accidental repeats, but cannot guarantee unique humans. Add abuse controls if needed. Do not enable paid upgrades. Requests may fail if Free quotas are exceeded. Play continues locally.

## Blended scoring

Use the last 90 completed UTC days of Daily responses for each exact question ID. Exclude Practice and the current day. A question with fewer than 10 accepted picks uses its editorial tiers. Otherwise, the community weight is the smaller of two thirds and `n / (n + 30)`, where n is the number of counted picks. Round the weighted tier to the nearest integer.

- Below 30 picks or two per possible answer on average, only lower an answer when it has at least three picks and at least twice its expected count under an even split. Blend toward Beginner and limit the decrease to one tier. Never promote based on silence in this phase.
- With more evidence, add one to each count, then compare its share with an even split. Ratios at or above 2, 1, 0.5, 0.25 and below 0.25 give community tiers 1 through 5. Answers with fewer than three picks cannot be demoted in this phase.
- The client freezes scores for the run and applies its one or two Mesillion limit after removing earlier picks. The limit and the weights are game design choices. They do not estimate the probability that any person knows an answer.

Run `node cloudflare/test.mjs` with Node 24 from the project root. The bundle includes the same starting tiers as the client. Regenerate it whenever those tiers or the question catalog change.

For a dashboard deployment regenerate the single-module copy with `node cloudflare/bundle.mjs > cloudflare/dashboard.mjs` from the repository root. Deploy this module with the existing DB binding. The GitHub Pages site does not serve it.


## Results comparison

GET `/v1/shares` returns answer counts in catalog order for questions with at least 20 accepted Daily picks over 90 UTC dates including today. Cache for 60 seconds. Results in either mode compare against this same Daily sample. No Practice votes, skips, tickets or raw input are included. The sample counts picks rather than unique people.

For a pick with count k, sum counts at or below k and divide by all accepted picks. Round up to the next whole percent so ties never overstate rarity. For example, two singletons out of 20 are both Top 10%. Unobserved answers have no measured percentile. Scoring still uses completed days only.

## Daily finish chart

Before deploying this version to an existing database, apply `finishes.sql` once. The fresh installation schema already includes the table. Deploy the Worker before the game. GET `/v1/finishes` returns the current UTC date and an empty list until 20 finishes, then a grouped depth distribution. POST the date, a separate random daily ticket, and the total depth to the same path. Scores must be attainable in five rounds. Individual tickets are never returned. The scheduled cleanup deletes earlier dates. A browser can submit once per day with the same ticket. The scores are self-reported and cannot establish unique players.

The chart rounds down the percentage of shared Daily finishes strictly below your score. It smooths 500 m buckets for display only. Practice, insufficient data and unavailable network show only the score banner. Replaying or reopening a saved run never submits a finish.
