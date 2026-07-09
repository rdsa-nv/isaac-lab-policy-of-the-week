# Policy / Weekly

A new, reproducible Isaac Lab policy every week: rollout, weights, runner
configuration, checksum, provenance, and notes about what made the behavior
interesting.

The site is a data-driven React/Vite build hosted on GitHub Pages. Checkpoints
live in GitHub Releases or their authoritative upstream artifact store so they
do not inflate the Pages artifact or require Git LFS.

## Local development

```bash
npm install
npm run dev
```

Before pushing:

```bash
npm test
npm run check
```

## Publishing a weekly policy

1. Add the optimized rollout and poster to `public/media/`.
2. Add a new typed record to `src/data/policies.ts`, newest first.
3. Update the Open Graph preview in `index.html` and the `lastmod` date in
   `public/sitemap.xml` for the newest issue.
4. Prepare a release folder containing the checkpoint or authoritative URL,
   runner config, `policy.json`, applicable licensing notes, and `SHA256SUMS`.
5. Publish those files as a tagged GitHub Release.
6. Confirm all release URLs and hashes in the policy record.
7. Run tests, build, and push `main`; the Pages workflow deploys automatically.

The homepage and archive render from the same catalog. Once the media and
release assets are ready, adding a record promotes the new issue and keeps
older issues addressable through their archive links.

## Issue 001 provenance

The first drop uses Isaac Lab's published H1 rough-terrain RSL-RL checkpoint and
an exact-checkpoint rollout recorded with
[Isaac Lab](https://github.com/isaac-sim/IsaacLab) at revision
`9e4e62c900c29565cb6f804d7bca7cfd64df99ed`. See
[THIRD_PARTY_NOTICES.md](./THIRD_PARTY_NOTICES.md) and the release manifest for
the exact source paths, runtime versions, and licensing.

## License

The website source is MIT licensed. Licensing and provenance are documented
separately for each policy artifact.
