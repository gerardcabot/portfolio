/** Non-translatable identifiers: URLs & tags stay stable across locales */
export type ProjectLinkIcon = "github" | "demo" | "video" | "article" | "linkedin";

export type ProjectSeed = {
  tags: string[];
  primaryUrl: string;
  links: { url: string; icon: ProjectLinkIcon }[];
};

export const projectSeeds: ProjectSeed[] = [
  {
    tags: ["NumPyro", "Bayesian modelling", "SkillCorner tracking", "Basketball analytics"],
    primaryUrl: "https://advantage-race.streamlit.app",
    links: [
      { url: "https://advantage-race.streamlit.app", icon: "demo" },
      { url: "https://github.com/gerardcabot/advantage-race", icon: "github" },
      { url: "https://youtu.be/W5zjc4Bzbkk", icon: "video" },
      {
        url: "https://www.linkedin.com/posts/gerard-cabot_basketball-sportsanalytics-datascience-ugcPost-7540366675901071360-z28z/",
        icon: "linkedin",
      },
    ],
  },
  {
    tags: ["Python", "scikit-learn", "SkillCorner tracking", "Football analytics"],
    primaryUrl: "https://github.com/gerardcabot/the-pass-you-didnt-make",
    links: [
      { url: "https://youtu.be/T1Arj7kcxyA", icon: "video" },
      { url: "https://github.com/gerardcabot/the-pass-you-didnt-make", icon: "github" },
    ],
  },
  {
    tags: ["Graph neural networks", "GATv2", "StatsBomb 360", "Scouting"],
    primaryUrl:
      "https://www.linkedin.com/posts/gerard-cabot_footballanalytics-scouting-statsbomb-ugcPost-7520530194827313154-ZaC1/",
    links: [
      {
        url: "https://www.linkedin.com/posts/gerard-cabot_footballanalytics-scouting-statsbomb-ugcPost-7520530194827313154-ZaC1/",
        icon: "linkedin",
      },
    ],
  },
  {
    tags: ["React", "Flask", "XGBoost", "StatsBomb", "Vercel"],
    primaryUrl: "https://react-flask-psi.vercel.app/visualization",
    links: [
      { url: "https://react-flask-psi.vercel.app/visualization", icon: "demo" },
      { url: "https://github.com/gerardcabot/ai-football-scouting-platform", icon: "github" },
      {
        url: "https://www.linkedin.com/posts/gerard-cabot_footballanalytics-sportsanalytics-datascience-ugcPost-7396274681382612992-p549/",
        icon: "linkedin",
      },
    ],
  },
  {
    tags: ["Python", "Machine learning", "Time series", "Anomaly detection"],
    primaryUrl: "https://youtu.be/YW85r934Krg",
    links: [
      { url: "https://youtu.be/YW85r934Krg", icon: "video" },
      {
        url: "https://aiguesdebarcelona.cat/es/web/ab-corporativa/prensa/-/asset_publisher/YmSYgh5kicxB/content/tercera-edicio-data-challenge",
        icon: "article",
      },
    ],
  },
];
