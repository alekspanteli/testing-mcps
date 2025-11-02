export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  content: string;
  author: string;
  date: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "getting-started-with-nextjs",
    title: "Getting Started with Next.js",
    description: "Learn the basics of Next.js and how to build modern web applications with React.",
    content: `
      <h2>Introduction</h2>
      <p>Next.js is a powerful React framework that enables you to build full-stack web applications with ease. It provides server-side rendering, static site generation, and API routes out of the box.</p>
      
      <h2>Key Features</h2>
      <ul>
        <li>Server-side rendering for improved performance</li>
        <li>Static site generation for blazing-fast pages</li>
        <li>Automatic code splitting</li>
        <li>Built-in CSS support</li>
        <li>API routes for backend functionality</li>
      </ul>
      
      <h2>Getting Started</h2>
      <p>To create a new Next.js project, run:</p>
      <pre><code>npx create-next-app@latest my-app</code></pre>
      
      <p>This will set up everything you need to start building your application. Next.js uses the App Router by default in newer versions, which provides a file-system based routing system.</p>
      
      <h2>Conclusion</h2>
      <p>Next.js simplifies React development by providing a structured framework with excellent developer experience and production-ready optimizations.</p>
    `,
    author: "John Doe",
    date: "2024-01-15",
  },
  {
    slug: "mastering-typescript",
    title: "Mastering TypeScript for Modern Development",
    description: "A comprehensive guide to TypeScript features that will make you a better developer.",
    content: `
      <h2>Why TypeScript?</h2>
      <p>TypeScript is a statically typed superset of JavaScript that compiles to plain JavaScript. It adds type safety, better tooling, and improved developer experience.</p>
      
      <h2>Core Concepts</h2>
      <ul>
        <li><strong>Type Annotations:</strong> Explicitly define types for variables, functions, and more</li>
        <li><strong>Interfaces:</strong> Define the shape of objects</li>
        <li><strong>Generics:</strong> Create reusable components that work with multiple types</li>
        <li><strong>Union Types:</strong> Allow a value to be one of several types</li>
      </ul>
      
      <h2>Advanced Features</h2>
      <p>TypeScript offers advanced features like:</p>
      <ul>
        <li>Decorators for metadata and metaprogramming</li>
        <li>Conditional types for complex type manipulations</li>
        <li>Template literal types for string manipulation</li>
      </ul>
      
      <h2>Best Practices</h2>
      <p>Always enable strict mode in your tsconfig.json for maximum type safety. Use interfaces for object shapes and types for unions and primitives. Leverage TypeScript's inference capabilities where possible.</p>
    `,
    author: "Jane Smith",
    date: "2024-02-10",
  },
  {
    slug: "tailwind-css-tips",
    title: "Tailwind CSS Tips and Tricks",
    description: "Discover powerful techniques to get the most out of Tailwind CSS in your projects.",
    content: `
      <h2>Utility-First CSS</h2>
      <p>Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs without leaving your HTML.</p>
      
      <h2>Responsive Design</h2>
      <p>Tailwind makes responsive design incredibly easy with its breakpoint prefixes:</p>
      <ul>
        <li><code>sm:</code> 640px and up</li>
        <li><code>md:</code> 768px and up</li>
        <li><code>lg:</code> 1024px and up</li>
        <li><code>xl:</code> 1280px and up</li>
        <li><code>2xl:</code> 1536px and up</li>
      </ul>
      
      <h2>Dark Mode</h2>
      <p>Enable dark mode easily with the <code>dark:</code> prefix. Tailwind automatically detects your theme preference when configured properly.</p>
      
      <h2>Customization</h2>
      <p>You can customize Tailwind by editing your <code>tailwind.config.js</code> file. Add custom colors, fonts, spacing, and more to match your design system.</p>
      
      <h2>Component Patterns</h2>
      <p>While Tailwind encourages utility classes, you can still create reusable component patterns using <code>@apply</code> or by composing classes in your components.</p>
      
      <h2>Performance</h2>
      <p>Tailwind's JIT (Just-In-Time) mode generates only the CSS you actually use, resulting in smaller bundle sizes and better performance.</p>
    `,
    author: "Mike Johnson",
    date: "2024-03-05",
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getAllBlogPosts(): BlogPost[] {
  return blogPosts;
}
