# The released abt-import pins the image by digest

**Status:** accepted (2026-12-05)

The tap's formula `sha256` covers `scripts/abt-import` but not the image it runs, because the script names the image by its version tag, and a moved tag reaches every host unchecked ([homebrew-tap ADR 0001](https://github.com/afrossard/homebrew-tap/blob/main/docs/adr/0001-protect-the-tap-and-its-source-repos.md), #175).
The digest cannot live in the committed script, because release-please tags the release commit before `publish-image.yml` builds the image, so the tagged source can never name its own image's digest.

We decided that the release workflow, after publishing the image, writes the image's multi-arch index digest into a copy of `scripts/abt-import` and uploads it as the release asset `actual-budget-transformer-<version>.tar.gz`, and the tap's formula installs from that asset instead of the tag's source tarball.
The formula's `sha256` then covers the digest, so the `abt-import` a host installs can only run the exact image that release built.
The committed script keeps naming the image by tag, so running it from a checkout still works, and `ABT_IMAGE` still overrides either.

This is the decision container-base made for its launcher ([container-base ADR-0028](https://github.com/afrossard/container-base/blob/main/docs/adr/0028-the-released-launcher-pins-the-agent-image-by-digest.md)), and its reasoning and rejected options carry over unchanged.
`msb` 0.7.14 was shown there to run a multi-arch image given as `name:tag@sha256:…`.
The digest comes from `docker/build-push-action`'s `digest` output, which reads buildx's `containerimage.digest`; a two-platform push to a scratch registry showed that to be the OCI image index digest the registry serves under the tag.

## Trade-off

The pin lives in a build product rather than in reviewed source: what a host installs is the committed script plus one line the release job writes, which no PR shows.
`tests/ts/package-abt-import.test.ts` packs the committed script on every PR and checks that the image line is the only difference, so the gap is that one line.
Rejected, as in container-base: a follow-up commit pinning the digest (each tagged script would pin the previous release's image), the formula writing the digest at install (a second trust anchor in the tap), and verifying a signature at launch (`cosign` or `gh` on the host).

## Consequences

- **The tap's formula changes** to install the release asset, and its test to expect the digest after the tag.
  Its Renovate config has to wait for the asset and reject a bump to the source tarball, as it does for container-base (afrossard/homebrew-tap#31).
- **The asset's name is Renovate's convention**, not a description: its `homebrew` manager tries only `releases/download/<version>/<repo>-<version>.tar.gz` before falling back to the unpinned source tarball.
- **A release exists without its asset** between release-please creating it and `publish-abt-import` finishing, and for good if that job fails.
- **`publish-abt-import` needs `contents: write`**, on top of the publish job's `packages: write`.
- **Dispatching `Publish image` by hand moves the version tag to a new digest, but not the asset**, so an installed `abt-import` keeps running the image its release built.
- **A replaced asset cannot reach hosts**, because the formula's `sha256` no longer matches it.
