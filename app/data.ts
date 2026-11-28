export const nav = ["whoami", "activity", "repos", "work", "career", "bench", "postmortem", "projects", "stack", "next"];
export const navIds = ["top", "activity", "repos", "work", "journey", "wins", "postmortem", "projects", "stack", "next"];

export const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/princekumar25" },
  { label: "princekumar21.netlify.app", href: "https://princekumar21.netlify.app/" },
  { label: "GitHub", href: "https://github.com/prince-dsd" },
  { label: "LinkedIn", href: "https://linkedin.com/in/princekumar25" },
  { label: "leetcode.com", href: "https://leetcode.com/u/me" },
  { label: "leetcode.com", href: "https://leetcode.com/u/me_prince" },
];

export const repos = [
  { name: "price-glare", desc: "No description, just code.", lang: "TypeScript", stars: 6 },
  { name: "K1617_11614427_B42_OSCA3", desc: "Maximum Acceptable Page Fault Rate", lang: "C", stars: 3 },
  { name: "prince-dsd", desc: "No description, just code.", lang: "JavaScript", stars: 1 },
  { name: "devatlas", desc: "https://devatlas.herokuapp.com/", lang: "JavaScript", stars: 1 },
  { name: "arbiter", desc: "Arbiter is a webapp designed with the help of sentiment analysis to predict ratings of movies through assessment of reviews provided by…", lang: "HTML", stars: 1 },
  { name: "keeper", desc: "No description, just code.", lang: "", stars: 1 },
];

export const work = [
  { title: "Prince Kumar | Software Engineer", host: "princekumar21.netlify.app", href: "https://princekumar21.netlify.app/", img: "https://princekumar21.netlify.app/static/og-image-4c614d34a9f6ebbf766f06edc90c5c6b.png" },
  { title: "freeCodeCamp.org", host: "freecodecamp.org", href: "https://www.freecodecamp.org/certification/fcc2163db96-0d51-4841-b167-5a70a0fefa9d/back-end-development-and-apis", img: "https://cdn.freecodecamp.org/platform/universal/fcc_meta_1920X1080-indigo.png" },
  { title: "LinuxFoundationX LFS101x Certificate | edX", host: "courses.edx.org", href: "https://courses.edx.org/certificates/ae7af7172cfb4fe180d3b9c956ac6bb3", img: "https://courses.edx.org/asset-v1:LinuxFoundationX+LFS101x+1T2017+type@asset+block@course_image.png" },
  { title: "NPTEL Certificate NPTEL17CSAN.jpg", host: "nptel.ac.in", href: "https://nptel.ac.in/noc/E_Certificate/linkedin/noc17-cs06/NPTEL17CS0626620025AN.jpg", img: "" },
];

export const career = [
  { hash: "85fc9f8", head: true, title: "Software Engineer @ 91Squarefeet", body: "At 91Squarefeet he built distributed file storage and synchronization capabilities for large CAD files and reliability over unstable networks." },
  { hash: "d2cc751", title: "Product Engineer @ Stylumia Intelligence", body: "Worked as a product engineer (listed on his background)." },
  { hash: "59b510d", title: "Software Developer @ Velvet Video Remote", body: "Worked as a software developer (listed on his background)." },
  { hash: "0000000", initial: true, title: "B.Tech Computer Science and Engineering, Lovely Professional University", body: "" },
];

export const bench = [
  { id: "01", metric: "834ms to 456ms", title: "Reduced API p95 latency", body: "Reduced p95 API latency by fixing N+1 queries and adding indexes." },
  { id: "02", metric: "✓", title: "Built distributed file storage and sync", body: "Built a distributed file storage and synchronization system with parallel uploads and conflict resolution." },
  { id: "03", metric: "15K+ quarterly transactions", title: "Processed high-volume transactions with idempotency", body: "Processed quarterly transactions with idempotency keys for billing reconciliation." },
];
