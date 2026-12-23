# .github

Organization profile and defaults for Missionbound Labs. The public profile is
[`profile/README.md`](profile/README.md).

The demo table in the profile is generated from
[missionbound-labs/labs](https://github.com/missionbound-labs/labs): the demo table in its
`README.md` and the cards in `site/gallery.js`. Change a demo there, not here. The
[`Sync demo table`](.github/workflows/sync-demos.yml) workflow checks once a day and commits
the new table; to update it right away, run the workflow by hand from the Actions tab, or run
`node scripts/sync-demos.mjs <path to a labs checkout>`.

If the workflow fails, `labs` lists its demos inconsistently or changed a format, and the error
says which. GitHub turns off scheduled workflows in a public repository after 60 days without
activity; the Actions tab has a button to turn it on again.
