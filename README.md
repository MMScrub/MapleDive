# MapleDive

[Play MapleDive](https://mmscrub.github.io/MapleDive/)

How far can you descend in five answers? Play the same **Daily** challenge as friends each UTC day or start a fresh **Practice** run. Type at least two characters to search the whole catalog. Tab fills the first suggestion. Enter submits a highlighted choice, a unique clear completion or a close spelling. Choose between ambiguous matches with the arrow keys. Suggestions can include answers that do not fit the current prompt. Use a different name each round. A skip uses one round and earns no depth.

Finish five rounds with at least one correct answer to earn a Daily streak day. The countdown resets at midnight UTC. Replay and Practice cannot add streak days. Daily and Practice personal bests save separately on this browser. Clearing site data removes these records.

The expanded pool has 144 prompts with at least 12 distinct answers each. Each new run opens with a monster and mixes four more topics in a different order — places and people, skills and jobs, equipment, and supplies or quests. Daily cycles through each topic before repeating its prompts. Practice remembers drawn question IDs in this browser and exhausts each topic before refilling it, even across reloads when storage is available.

| Provisional tier | Beginner | Islander | Adventurer | Hidden Street | One in a Mesillion |
| --- | ---: | ---: | ---: | ---: | ---: |
| Depth gained | 350 m | 595 m | 840 m | 1,120 m | 1,400 m |

Provisional scoring uses editorial estimates. Blended scoring gradually incorporates shared Daily picks while keeping at least one-third editorial weight. These are game tiers, not measured probabilities. Each new round has one One in a Mesillion answer. Questions with 40 or more answers may have two. Extra top picks earn Hidden Street. If earlier picks exhaust the top tier, the best remaining answer moves up. Ties use the prompt’s featured pick, editorial rarity and finally catalog order. The optional Worker is disabled when the endpoint is blank. See [tracking](cloudflare/README.md). Start in Orbis, enter Orbis Tower at 200 m, reach El Nath at 1,040 m, Aqua Road at 3,000 m and Deep Sea Dungeon at 6,000 m. Five top-tier answers reach the Cave of Pianus at 7,000 m. Use **Replay descent** to watch a completed dive again. Use **Copy results** for a spoiler-free Discord breakdown by rarity, including skips. Daily #1 is December 29, 2026 UTC. Practice runs are unnumbered.

The mage celebrates once on arrival unless your device requests reduced motion.

`reef.webp` contains transparent water patches stacked in school order at source resolution. The underwater layer in `world.js` uses `shoals` for positions, travel ranges and periods. Edit `fishRows` and `fishColors` to change transparent sprite art independently of the stationary background.

## AI use and artwork

I’m MMScrub, the creator of MapleDive. I used AI to help write the code and generate temporary artwork for the game. The current map and character sprites are placeholders while I test the gameplay and animations. I plan to replace them with custom artwork made for MapleDive.

## Local development

Run `python -m http.server 8000 --bind 127.0.0.1` from this directory and open [localhost](http://127.0.0.1:8000/). Browser modules need HTTP. There are no packages to install or build step. Run the catalog checks with `node .github/check.mjs` on Node 24.

- `main.js` connects the interface, progress and run state.
- `engine.js` selects prompts, searches names, validates answers and scores each round. To test a different frequency model, pass a function that returns a tier from 1 to 5 as the fourth argument to `judge`. Freeze the model for a whole daily challenge.
- `data.js` supplies entries and question sets. Give each prompt a stable ID, clear wording and at least ten distinct accepted names. Add alternate spellings to the matching entry so duplicate checks use the same canonical name. Record evidence and edition limits in [SOURCES.md](SOURCES.md).
- `world.js` traces the spiral illustration in `map.webp`, animates the 32-pose `mage.webp` atlas and handles foreground masks. `sprites.js` draws the logo. Wide layouts load `horizon.webp` for the left and right continuations. Its two 740 × 2172 tiles include 182 logical pixels of transparent overlap each. The original 724-pixel route remains centered. `index.html` and `style.css` define the interface.

## Publishing

In the public repository, choose **Settings → Pages → Build and deployment → Source → GitHub Actions**. Push to `main` or run **MapleDive Pages** from Actions. The [workflow](.github/workflows/pages.yml) checks syntax, validates the catalog and deploys only the game files. Add new runtime files to its copy step. Check the deployment URL in the workflow summary, then try a full dive on a phone and a desktop.

## Credits

Independent fan trivia inspired by [Krillion](https://krillion.io/). MapleStory belongs to its respective owners. This project is unaffiliated with Nexon. See [source notes](SOURCES.md) for data coverage and [release history](CHANGELOG.md) for changes.

The bundled font is a subset of [Nunito](https://github.com/googlefonts/nunito), copyright 2014 The Nunito Project Authors, distributed under the [SIL Open Font License 1.1](OFL.txt).
