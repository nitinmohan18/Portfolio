import type { GithubRepo, GithubUser } from "@/types/project";

const BASE = "https://api.github.com";
const USERNAME = "nitinmohan18";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

const HYPER_LEARNING_TECH_REPO: GithubRepo = {
  id: 8881234,
  name: "HyperLearningTech",
  full_name: "nitinmohan18/HyperLearningTech",
  html_url: "https://github.com/nitinmohan18/HyperLearningTech",
  description: "Hyper Learning helps students master their syllabus through AI-powered notes, mapped previous year questions, instant solutions, and interactive topic-wise learning experiences.",
  homepage: "https://www.hyperlearningtech.in/",
  stargazers_count: 2,
  forks_count: 0,
  language: "TypeScript",
  topics: ["edtech", "education", "nextjs", "react", "typescript"],
  updated_at: new Date().toISOString(),
  created_at: new Date().toISOString(),
  pushed_at: new Date().toISOString(),
  owner: {
    login: "nitinmohan18",
    avatar_url: "https://github.com/nitinmohan18.png",
    html_url: "https://github.com/nitinmohan18",
  },
  fork: false,
};

const FALLBACK_REPOS: GithubRepo[] = [
  {
    id: 11111,
    name: "windly-frontend",
    full_name: "nitinmohan18/windly-frontend",
    html_url: "https://github.com/nitinmohan18/windly-frontend",
    description: "Modern weather forecasting application frontend with real-time interactive UI and weather predictions.",
    homepage: "https://windly-weather.vercel.app",
    stargazers_count: 24,
    forks_count: 6,
    language: "TypeScript",
    topics: ["weather", "nextjs", "tailwindcss", "react"],
    updated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    pushed_at: new Date().toISOString(),
    owner: {
      login: "nitinmohan18",
      avatar_url: "https://github.com/nitinmohan18.png",
      html_url: "https://github.com/nitinmohan18",
    },
    fork: false,
  },
  {
    id: 22222,
    name: "windly-backend",
    full_name: "nitinmohan18/windly-backend",
    html_url: "https://github.com/nitinmohan18/windly-backend",
    description: "Python backend powering weather intelligence through FastAPI services, Random Forest prediction models, and real-time forecast processing.",
    homepage: "",
    stargazers_count: 20,
    forks_count: 4,
    language: "Python",
    topics: ["fastapi", "machine-learning", "python", "weather-prediction"],
    updated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    pushed_at: new Date().toISOString(),
    owner: {
      login: "nitinmohan18",
      avatar_url: "https://github.com/nitinmohan18.png",
      html_url: "https://github.com/nitinmohan18",
    },
    fork: false,
  },
  HYPER_LEARNING_TECH_REPO,
  {
    id: 33333,
    name: "portfolio",
    full_name: "nitinmohan18/portfolio",
    html_url: "https://github.com/nitinmohan18/portfolio",
    description: "Modern personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features highly interactive 3D UI elements and dynamic project fetching.",
    homepage: "https://nitinpandey-portfolio.vercel.app",
    stargazers_count: 18,
    forks_count: 3,
    language: "TypeScript",
    topics: ["portfolio", "nextjs", "3d-carousel", "framer-motion"],
    updated_at: new Date().toISOString(),
    created_at: new Date().toISOString(),
    pushed_at: new Date().toISOString(),
    owner: {
      login: "nitinmohan18",
      avatar_url: "https://github.com/nitinmohan18.png",
      html_url: "https://github.com/nitinmohan18",
    },
    fork: false,
  },
];

export async function getGithubUser(): Promise<GithubUser | null> {
  try {
    const res = await fetch(`${BASE}/users/${USERNAME}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return res.json() as Promise<GithubUser>;
  } catch {
    return null;
  }
}

export async function getGithubRepos(): Promise<GithubRepo[]> {
  try {
    const res = await fetch(
      `${BASE}/users/${USERNAME}/repos?sort=updated&per_page=30`,
      { headers, next: { revalidate: 3600 } }
    );

    let repos: GithubRepo[] = res.ok ? await res.json() : [];

    if (!Array.isArray(repos) || repos.length === 0) {
      repos = FALLBACK_REPOS;
    }

    // Ensure hyperlearningtech is present
    const hasHyper = repos.some(r => r.name.toLowerCase() === "hyperlearningtech");
    if (!hasHyper) {
      repos.push(HYPER_LEARNING_TECH_REPO);
    }
    
    // Apply overrides for specific projects
    repos = repos.map(repo => {
      if (repo.name.toLowerCase() === "windly-backend" || repo.description === "windly weather app backend code") {
        return {
          ...repo,
          description: "Python backend powering weather intelligence through FastAPI services, Random Forest prediction models, and real-time forecast processing."
        };
      }
      if (repo.name.toLowerCase() === "windly-frontend") {
        return {
          ...repo,
          homepage: "https://windly-weather.vercel.app"
        } as unknown as GithubRepo;
      }
      if (repo.name.toLowerCase() === "portfolio" || repo.name.toLowerCase() === "nitin-portfolio") {
        return {
          ...repo,
          description: "Modern personal developer portfolio built with Next.js, TypeScript, Tailwind CSS, and Framer Motion. Features highly interactive 3D UI elements and dynamic project fetching.",
          homepage: "https://nitinpandey-portfolio.vercel.app"
        };
      }
      if (repo.name.toLowerCase() === "hyperlearningtech") {
        return {
          ...repo,
          description: repo.description || "Hyper Learning helps students master their syllabus through AI-powered notes, mapped previous year questions, instant solutions, and interactive topic-wise learning experiences.",
          homepage: repo.homepage || "https://www.hyperlearningtech.in/"
        };
      }
      return repo;
    });

    const sortedRepos = repos.filter((r) => (!r.fork || r.name.toLowerCase() === "hyperlearningtech") && r.name.toLowerCase() !== "nitinmohan18").sort(
      (a, b) => b.stargazers_count - a.stargazers_count
    );

    // Swap windly-frontend and windly-backend if both exist
    const frontendIndex = sortedRepos.findIndex(r => r.name.toLowerCase() === "windly-frontend");
    const backendIndex = sortedRepos.findIndex(r => r.name.toLowerCase() === "windly-backend");
    
    if (frontendIndex !== -1 && backendIndex !== -1) {
      const temp = sortedRepos[frontendIndex];
      sortedRepos[frontendIndex] = sortedRepos[backendIndex];
      sortedRepos[backendIndex] = temp;
    }

    // Ensure Portfolio is placed correctly
    const portfolioIndex = sortedRepos.findIndex(r => r.name.toLowerCase() === "portfolio" || r.name.toLowerCase() === "nitin-portfolio");
    if (portfolioIndex > -1) {
      const portfolioRepo = sortedRepos.splice(portfolioIndex, 1)[0];
      sortedRepos.splice(2, 0, portfolioRepo);
    }

    return sortedRepos;
  } catch {
    return FALLBACK_REPOS;
  }
}