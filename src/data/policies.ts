export type Policy = {
  issue: number;
  slug: string;
  published: string;
  publishedLabel: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  robot: string;
  task: string;
  algorithm: string;
  trainer: string;
  physics: string;
  isaacLabVersion: string;
  isaacSimVersion: string;
  isaacLabRevision: string;
  checkpoint: {
    filename: string;
    size: string;
    sha256: string;
    publisher: string;
    url: string;
    manifestUrl: string;
  };
  rollout: {
    mp4: string;
    webm: string;
    poster: string;
    duration: string;
    ariaLabel: string;
    hudLabel: string;
    sourceUrl: string;
  };
  metrics: Array<{ value: string; label: string; note?: string }>;
  observations: Array<{ number: string; title: string; body: string }>;
  requirements: string[];
  runCommand: string;
  provenance: string;
};

const releaseBase =
  "https://github.com/rdsa-nv/isaac-lab-policy-of-the-week/releases/download/issue-001";
const h1CheckpointUrl =
  "https://omniverse-content-staging.s3-us-west-2.amazonaws.com/Assets/Isaac/6.0/Isaac/IsaacLab/PretrainedCheckpoints/rsl_rl/Isaac-Velocity-Rough-H1-v0/checkpoint.pt";

export const policies: Policy[] = [
  {
    issue: 1,
    slug: "h1-walks-the-rough-stuff",
    published: "2026-07-09",
    publishedLabel: "09 JUL 2026",
    title: "H1 walks the\nrough stuff.",
    eyebrow: "Unitree H1 · rough-terrain locomotion",
    summary:
      "A PPO policy keeps a full-size humanoid moving over broken ground—using proprioception and a local height scan, without RGB in the loop.",
    description:
      "Rough-terrain walking is a continuous argument with gravity. The policy has to place each foot, absorb uneven contact, track a commanded speed, and recover before a small mistake becomes a fall. Isaac Lab turns that balancing act into 4,096 simultaneous trials.",
    robot: "Unitree H1",
    task: "Isaac-Velocity-Rough-H1-v0",
    algorithm: "PPO",
    trainer: "RSL-RL",
    physics: "PhysX",
    isaacLabVersion: "3.0 Beta",
    isaacSimVersion: "6.0.0",
    isaacLabRevision: "9e4e62c",
    checkpoint: {
      filename: "h1-rough-rsl-rl-iter-2999.pt",
      size: "6.9 MB",
      sha256: "054f5de730d8b2fcb56a602864b5cb5d50074946cfa98278f588ea17f30b66e7",
      publisher: "NVIDIA Isaac Lab",
      url: h1CheckpointUrl,
      manifestUrl: `${releaseBase}/issue-001-manifest.zip`,
    },
    rollout: {
      mp4: "./media/h1-rough-rollout.mp4",
      webm: "./media/h1-rough-rollout.webm",
      poster: "./media/h1-rough-poster.webp",
      duration: "00:07",
      ariaLabel: "Unitree H1 rough-terrain locomotion policy rollout",
      hudLabel: "H1 / ROUGH_TERRAIN",
      sourceUrl:
        "https://github.com/isaac-sim/IsaacLab/blob/9e4e62c900c29565cb6f804d7bca7cfd64df99ed/scripts/reinforcement_learning/rsl_rl/play.py",
    },
    metrics: [
      { value: "256 → 19", label: "observations → actions" },
      { value: "2,999", label: "checkpoint iteration" },
      { value: "6.9 MB", label: "policy weights" },
      { value: "4,096×", label: "parallel environments", note: "Isaac Lab task default" },
    ],
    observations: [
      {
        number: "01",
        title: "It sees the ground without a camera",
        body: "A local height scan joins body velocity, gravity, joint state, and the target command. The policy gets terrain geometry without processing RGB.",
      },
      {
        number: "02",
        title: "Balance becomes a reflex",
        body: "A 512–256–128 MLP maps 256 observations to 19 joint-position targets on every control step. There is no online planner.",
      },
      {
        number: "03",
        title: "The artifact stays inspectable",
        body: "This release pairs the exact checkpoint used for the clip with its runner snapshot, source revision, licensing note, and SHA-256 digest.",
      },
    ],
    requirements: [
      "Linux x86_64 + NVIDIA GPU",
      "Python 3.12 + uv",
      "Isaac Lab at 9e4e62c",
      "About 35 GB free for Isaac Sim and assets",
    ],
    runCommand: `git clone https://github.com/isaac-sim/IsaacLab.git
cd IsaacLab
git checkout 9e4e62c900c29565cb6f804d7bca7cfd64df99ed

uv venv --python 3.12 --seed env_isaaclab
source env_isaaclab/bin/activate
uv pip install -U torch==2.10.0 torchvision==0.25.0 \\
  --index-url https://download.pytorch.org/whl/cu128
uv pip install "isaacsim[all,extscache]==6.0.0" \\
  --extra-index-url https://pypi.nvidia.com \\
  --index-strategy unsafe-best-match --prerelease=allow
./isaaclab.sh -i rsl_rl

mkdir -p weights/h1-rough
curl -L ${h1CheckpointUrl} \\
  -o weights/h1-rough/checkpoint.pt
echo "054f5de730d8b2fcb56a602864b5cb5d50074946cfa98278f588ea17f30b66e7  weights/h1-rough/checkpoint.pt" \\
  | sha256sum --check -

./isaaclab.sh -p scripts/reinforcement_learning/rsl_rl/play.py \\
  --task Isaac-Velocity-Rough-H1-Play-v0 \\
  --checkpoint weights/h1-rough/checkpoint.pt \\
  --num_envs 1 --viz kit`,
    provenance:
      "Checkpoint is downloaded from Isaac Lab's official pretrained-checkpoint store and is not mirrored here because it has no separate model-card license. This rollout was recorded from that exact SHA-256 checkpoint using revision 9e4e62c, the standard RSL-RL player, and a deterministic single-patch view.",
  },
];

export const latestPolicy = policies[0];
