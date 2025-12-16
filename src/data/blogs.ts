export interface BlogPost {
    id: string;
    slug: string;
    title: string;
    subtitle: string;
    content: string; // HTML string for rich text
    author: {
        name: string;
        avatar: string;
        bio: string;
    };
    publishedAt: string;
    readTime: string; // e.g., "4 min read"
    tags: string[];
    image?: string;
    claps: number;
    comments: number;
}

export const blogPosts: BlogPost[] = [
    {
        id: "1",
        slug: "ai-agents-complete-course",
        title: "AI Agents: Complete Course",
        subtitle: "From beginner to intermediate to production.",
        author: {
            name: "Marina Wyss",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            bio: "Senior Applied Scientist at Amazon working on Gen AI.",
        },
        publishedAt: "Dec 6, 2025",
        readTime: "30 min read",
        tags: ["Artificial Intelligence", "Machine Learning", "Programming"],
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000",
        claps: 1300,
        comments: 44,
        content: `
      <p>If you've been paying attention to AI in 2025, you've probably noticed that everyone is talking about agents. And for good reason. AI agents can handle everything from simple everyday tasks to complex, multi-agent workflows at enterprise scale.</p>
      
      <p>And this is just the beginning. We're about to see a lot more innovation in this space.</p>
      
      <p>If you're new here, I'm Marina. I'm a Senior Applied Scientist at Amazon working on Gen AI, and today I'm breaking down everything you need to know about building and working with AI agents.</p>
      
      <h2 className="text-2xl font-bold mt-8 mb-4">What is an AI Agent?</h2>
      <p>At its core, an AI agent is a system that can perceive its environment, reason about it, and take actions to achieve a specific goal. Unlike a standard LLM chatbot that just gives you text, an agent actually <em>does</em> things.</p>
      
      <p>I've gone deep on my research for this topic. I took a bunch of different courses, read books, and built my own agents. My research notes ended up being about 150 pages long, and I've distilled all this down for you into one post.</p>
      
      <h3 className="text-xl font-bold mt-6 mb-3">The Architecture</h3>
      <p>Most modern agents follow loop-based architecture: Thought -> Action -> Observation. This allows them to self-correct and handle complex, multi-step problems that would stump a zero-shot prompt.</p>
      
      <img src="https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=1000" alt="AI Architecture diagram" class="w-full my-8 rounded-lg" />
      
      <p>In this course, we will cover:</p>
      <ul class="list-disc pl-6 mb-4 space-y-2">
        <li>Tool calling and function execution</li>
        <li>Memory management and context windows</li>
        <li>Planning and reasoning strategies</li>
        <li>Multi-agent orchestration</li>
      </ul>
    `
    },
    {
        id: "2",
        slug: "counterfeit-latent-space",
        title: "The Counterfeit Latent Space: Why AI Needs a Physics Engine",
        subtitle: "Manhattan's most dangerous design lie sits inside a $20 million townhouse.",
        author: {
            name: "Daniel Flügger",
            avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            bio: "Google Cloud Community Expert.",
        },
        publishedAt: "2 days ago",
        readTime: "8 min read",
        tags: ["Data Science", "Physics", "Design"],
        image: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&q=80&w=1000",
        claps: 120,
        comments: 5,
        content: `
      <p>Manhattan's most dangerous design lie sits inside a $20 million townhouse. To the naked eye, the living room showcases bespoke furniture and perfect lighting. But something is off.</p>
      
      <p>When we train generative models on images alone, we ignore the underlying physical laws that govern our reality. We are essentially creating a counterfeit latent space—one that looks right but acts wrong.</p>
      
      <h2 className="text-2xl font-bold mt-8 mb-4">The Physics of Reality</h2>
      <p>Objects don't just float. Light doesn't bend arbitrarily. Materials have weight, texture, and structural integrity. Current diffusion models struggle with these concepts because they learn pixel distributions, not cause-and-effect relationships.</p>
      
      <blockquote>"We are building dream machines, not simulation engines."</blockquote>
      
      <p>To move forward, we need to integrate physics engines directly into the training loop of our foundation models. This isn't just about better video generation; it's about creating AI that understands the world it inhabits.</p>
    `
    },
    {
        id: "3",
        slug: "future-of-remote-work",
        title: "The Future of Remote Work is Not Hybrid",
        subtitle: "Why the compromise solution is failing both employers and employees.",
        author: {
            name: "Sarah Chen",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            bio: "Future of Work Strategist.",
        },
        publishedAt: "Dec 10, 2025",
        readTime: "6 min read",
        tags: ["Remote Work", "Leadership", "Culture"],
        image: "https://images.unsplash.com/photo-1593642532973-d31b6557fa68?auto=format&fit=crop&q=80&w=1000",
        claps: 850,
        comments: 124,
        content: `
      <p>We've spent the last three years arguing about how many days people should be in the office. Two days? Three days? Anchor days?</p>
      
      <p>This debate misses the point entirely. The future of work isn't about <em>where</em> you are; it's about <em>how</em> you connect. Asynchronous communication, documentation-first culture, and output-based management are the real pillars of a successful modern organization.</p>
      
      <p>Hybrid models often combine the worst of both worlds: the commute of the office with the isolation of remote work on the other days.</p>
    `
    },
    {
        id: "4",
        slug: "react-19-server-components",
        title: "Understanding React 19 Server Components",
        subtitle: "A deep dive into the architecture that's changing frontend development.",
        author: {
            name: "Michael Ross",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            bio: "Frontend Architect.",
        },
        publishedAt: "Dec 12, 2025",
        readTime: "12 min read",
        tags: ["React", "JavaScript", "Web Development"],
        image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=1000",
        claps: 2400,
        comments: 89,
        content: `
      <p>React Server Components (RSC) represent the biggest paradigm shift in the React ecosystem since Hooks. But what exactly problem are they solving?</p>
      
      <p>In this article, we'll look at the waterfall problem, bundle size optimization, and how RSCs allow us to write backend code directly in our components without exposing it to the client.</p>
    `
    },
    {
        id: "5",
        slug: "hidden-job-market",
        title: "Cracking the Hidden Job Market",
        subtitle: "80% of jobs are never posted online. Here is how to find them.",
        author: {
            name: "Jessica Pearson",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
            bio: "Career Coach & Recruiter.",
        },
        publishedAt: "Dec 14, 2025",
        readTime: "5 min read",
        tags: ["Career Advice", "Networking", "Jobs"],
        image: "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&q=80&w=1000",
        claps: 560,
        comments: 23,
        content: `
      <p>The best jobs rarely make it to the job boards. They are filled through referrals, internal promotions, and networking.</p>
      
      <p>If you're only applying via "Easy Apply" buttons, you are fighting an uphill battle. Let's talk about the strategy of informational interviews and how to build a network that works for you while you sleep.</p>
    `
    }
];
