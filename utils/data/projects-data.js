export const projectsData = [
    {
        id: 1,
        name: 'AIGenius Ticketing System',
        description: 'Developed an AI-Powered Customer Support Ticketing System using FastAPI and Clean Architecture. Implemented Multi-Provider LLM Support (Groq, OpenAI, Z.AI) with automatic fallback. Built continuous SLA Monitoring tracking response and resolution times, integrating with Slack for real-time breach alerts. Created an AI Triage module that auto-classifies tickets by product & urgency and utilizes a RAG engine with Milvus Vector Store for generating context-aware responses.',
        tools: ['FastAPI', 'Python', 'PostgreSQL', 'Milvus', 'Groq Llama 3', 'OpenAI', 'RAG', 'Docker', 'Grafana', 'Render'],
        role: 'Full Stack Engineer',
        code: 'https://github.com/I-BRu/Ai-Ticketing',
        demo: 'https://aigenius-ticketing.onrender.com/docs',
    },
    {
        id: 2,
        name: 'GitHub PR Review Agent',
        description: 'Engineered a GitHub Pull Request Review Agent using Python, FastAPI, and LangGraph. Built a webhook server to verify signed GitHub App requests and fetch PR contents. The agent processes incremental diff-first reviews with inline line-specific comments, filtering out minified/generated files. Implemented LLM integration supporting Groq and OpenAI, providing mapping to native GitHub review states (APPROVE, COMMENT, REQUEST_CHANGES), and enabling conversational replies within PRs.',
        tools: ['Python', 'FastAPI', 'LangGraph', 'GitHub Apps Webhook', 'Groq API', 'OpenAI API', 'Docker', 'Vercel'],
        role: 'Backend Engineer',
        code: 'https://github.com/I-BRu/PR-agent',
        demo: '',
    },
    {
        id: 3,
        name: 'Retail Data Analytics Dashboard',
        description: 'Developed an interactive data visualization and analytics dashboard for the retail sector. Built using Streamlit and Python to process complex sales data and provide actionable business intelligence. The robust application is fully containerized and deployed to Microsoft Azure App Service for high availability. Features include real-time metric tracking, predictive sales forecasting, performance visualizations, and comprehensive inventory analytics to drive data-informed retail decisions.',
        tools: ['Python', 'Streamlit', 'Pandas', 'Plotly', 'Data Visualization', 'Machine Learning', 'Azure App Service'],
        role: 'Data Engineer / Full Stack',
        code: '',
        demo: 'https://retail-analysis-demo.azurewebsites.net/',
    },
    {
        id: 4,
        name: 'MapEase - Path Finder',
        description: 'Engineered a high-performance, visually immersive path-finding application that extracts and plots precise longitudes and latitudes. Built using Next.js 15, Tailwind CSS, Mapbox, and Framer Motion for fluid layout animations. The app incorporates a modular component structure, glassmorphism UI elements, and a responsive design optimized for high-speed geospatial data visualization and interactive routing.',
        tools: ['Next.js 15', 'React', 'Tailwind CSS', 'Framer Motion', 'Mapbox', 'shadcn/ui', 'Vercel'],
        role: 'Frontend Developer',
        code: 'https://github.com/I-BRu/MapEase',
        demo: 'https://pathfinder.shadowdev.xyz/map',
    },
    {
        id: 5,
        name: 'SPYLT Milk Landing Page Clone',
        description: 'Developed a high-fidelity, interactive frontend replica of the SPYLT Milk website. Focused on delivering a premium user experience with intricate micro-animations, optimized asset loading, and custom typography integrations. Engineered using React and Vite to achieve a lightning-fast, seamless interface that mirrors industry-leading modern web design standards.',
        tools: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Vercel', 'Frontend Architecture'],
        role: 'Frontend Developer',
        code: '',
        demo: 'https://spylt-clone-pi.vercel.app/',
    },
    {
        id: 6,
        name: 'Newsroom Management',
        description: "My team and I developed a newspaper management dashboard application called Newsroom Management. As a front-end developer, I worked on creating the dashboard using NextJS, Material UI, Redux, Calendar, and other necessary npm libraries. We used React Redux to manage the application's state and React-hook-form and Sun Editor to handle forms.",
        tools: ['NextJS', 'Material UI', 'Redux', 'Sun Editor', "Calendar"],
        code: '',
        demo: '',
        role: 'Full Stack Developer',
    }
];
// Do not remove any property.
// Leave it blank instead as shown below

// {
//     id: 1,
//     name: '',
//     description: "",
//     tools: [],
//     role: '',
//     code: '',
//     demo: '',
// },