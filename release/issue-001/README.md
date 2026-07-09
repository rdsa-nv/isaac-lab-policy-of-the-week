# Issue 001 — H1 walks the rough stuff

This manifest accompanies `h1-rough-rsl-rl-iter-2999.pt`, Isaac Lab's published
RSL-RL PPO checkpoint for the `Isaac-Velocity-Rough-H1-v0` task.

## Contents

- `h1-rough-rsl-rl-iter-2999.pt` — PyTorch checkpoint hosted by Isaac Lab's
  official pretrained-checkpoint store, not mirrored in this release
- `CHECKPOINT.url` — original NVIDIA-hosted checkpoint URL
- `runner.yaml` — human-readable snapshot of the registered RSL-RL runner
- `policy.json` — machine-readable artifact metadata and provenance
- `SHA256SUMS` — digests for the manifest files and upstream checkpoint
- `LICENSE.upstream` — BSD 3-Clause license for the Isaac Lab runtime/config

## Quick run

Clone Isaac Lab at revision
`9e4e62c900c29565cb6f804d7bca7cfd64df99ed`, install its dependencies, and
download and verify the checkpoint as follows:

```bash
mkdir -p weights/h1-rough
curl -L "$(cat CHECKPOINT.url)" -o weights/h1-rough/checkpoint.pt
echo "054f5de730d8b2fcb56a602864b5cb5d50074946cfa98278f588ea17f30b66e7  weights/h1-rough/checkpoint.pt" \
  | sha256sum --check -
```

```bash
./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/play.py \
  --task Isaac-Velocity-Rough-H1-Play-v0 \
  --checkpoint weights/h1-rough/checkpoint.pt \
  --num_envs 1 --viz kit
```

## Provenance note

The website's rollout was recorded from this exact checkpoint with the standard
Isaac Lab RSL-RL player at the pinned source revision, then transcoded to MP4
and WebM for the web.

The capture used one deterministic terrain patch, a fixed 0.6 m/s forward
command, and the camera coordinates recorded in `policy.json`. These are
visualization overrides only; the policy weights and task observations are
unchanged.

The checkpoint endpoint publishes no separate model-card license. This release
therefore links to the original NVIDIA-hosted file instead of mirroring it.
