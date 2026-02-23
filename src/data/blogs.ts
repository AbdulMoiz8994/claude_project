import type { Blog } from "../types/blog";

export const blogs: Blog[] = [
  {
    id: 1,
    title: "Getting Started with React and TypeScript",
    slug: "getting-started-react-typescript",
    excerpt:
      "Learn how to set up a modern React project with TypeScript for type-safe development.",
    content: `
React and TypeScript are a powerful combination for building modern web applications. TypeScript adds static typing to JavaScript, helping you catch errors early and improving your development experience with better tooling support.

## Why TypeScript with React?

TypeScript provides several benefits when used with React:

- **Type Safety**: Catch bugs at compile time rather than runtime
- **Better IDE Support**: Get autocompletion, refactoring tools, and inline documentation
- **Self-Documenting Code**: Types serve as documentation for your components
- **Easier Refactoring**: The compiler helps you find all the places that need updating

## Setting Up Your Project

The easiest way to start a new React + TypeScript project is with Vite:

\`\`\`bash
npm create vite@latest my-app -- --template react-ts
\`\`\`

This gives you a fully configured project with TypeScript, React, and hot module replacement out of the box.

## Typing Components

Here's a simple example of a typed React component:

\`\`\`tsx
interface GreetingProps {
  name: string;
  age?: number;
}

function Greeting({ name, age }: GreetingProps) {
  return (
    <div>
      <h1>Hello, {name}!</h1>
      {age && <p>You are {age} years old.</p>}
    </div>
  );
}
\`\`\`

With TypeScript, you get full type checking for your props, making it impossible to pass wrong data types to your components.
    `.trim(),
    author: "Jane Smith",
    date: "2026-02-20",
    coverImage: "https://picsum.photos/seed/react-ts/800/400",
    tags: ["React", "TypeScript", "Tutorial"],
  },
  {
    id: 2,
    title: "Understanding React Hooks in Depth",
    slug: "understanding-react-hooks",
    excerpt:
      "A deep dive into React Hooks — useState, useEffect, useContext, and custom hooks.",
    content: `
React Hooks revolutionized the way we write React components. Introduced in React 16.8, hooks allow you to use state and other React features in functional components.

## useState

The most basic hook. It lets you add state to functional components:

\`\`\`tsx
const [count, setCount] = useState(0);
\`\`\`

## useEffect

Used for side effects like data fetching, subscriptions, and DOM manipulation:

\`\`\`tsx
useEffect(() => {
  document.title = \`You clicked \${count} times\`;
}, [count]);
\`\`\`

The dependency array is crucial — it tells React when to re-run the effect. An empty array means the effect runs only once on mount.

## useContext

Allows you to consume context without nesting:

\`\`\`tsx
const theme = useContext(ThemeContext);
\`\`\`

## Custom Hooks

The real power of hooks comes from composing them into custom hooks:

\`\`\`tsx
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : initialValue;
  });

  const setValue = (value: T) => {
    setStoredValue(value);
    window.localStorage.setItem(key, JSON.stringify(value));
  };

  return [storedValue, setValue] as const;
}
\`\`\`

Custom hooks let you extract and reuse stateful logic across components without changing the component hierarchy.
    `.trim(),
    author: "Alex Johnson",
    date: "2026-02-18",
    coverImage: "https://picsum.photos/seed/hooks/800/400",
    tags: ["React", "Hooks", "JavaScript"],
  },
  {
    id: 3,
    title: "Building Responsive Layouts with CSS Grid",
    slug: "responsive-layouts-css-grid",
    excerpt:
      "Master CSS Grid to create flexible, responsive page layouts without external libraries.",
    content: `
CSS Grid is a two-dimensional layout system that makes it easy to design complex responsive layouts. Unlike Flexbox which is one-dimensional, Grid handles both columns and rows simultaneously.

## Basic Grid Setup

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1rem;
}
\`\`\`

This creates a 3-column grid with equal-width columns and a 1rem gap between items.

## Responsive Grids with auto-fit

The real magic happens with \`auto-fit\` and \`minmax\`:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
}
\`\`\`

This automatically creates as many columns as will fit, with each column being at least 300px wide. No media queries needed!

## Grid Areas

For complex layouts, named grid areas are incredibly powerful:

\`\`\`css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
  grid-template-columns: 250px 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  min-height: 100vh;
}

.header  { grid-area: header; }
.sidebar { grid-area: sidebar; }
.main    { grid-area: main; }
.footer  { grid-area: footer; }
\`\`\`

## When to Use Grid vs Flexbox

- **Grid**: Two-dimensional layouts (rows AND columns)
- **Flexbox**: One-dimensional layouts (row OR column)
- Use them together! Grid for the overall page layout, Flexbox for component-level alignment.
    `.trim(),
    author: "Maria Garcia",
    date: "2026-02-15",
    coverImage: "https://picsum.photos/seed/cssgrid/800/400",
    tags: ["CSS", "Layout", "Responsive Design"],
  },
  {
    id: 4,
    title: "State Management in React: Context vs Redux vs Zustand",
    slug: "state-management-react",
    excerpt:
      "Comparing popular state management solutions in React and when to use each.",
    content: `
Choosing the right state management solution is one of the most important architectural decisions in a React app. Let's compare three popular options.

## React Context

Built into React — no extra dependencies needed.

**Best for:** Theme, locale, authentication state — things that don't change frequently.

\`\`\`tsx
const ThemeContext = createContext<'light' | 'dark'>('light');

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  return (
    <ThemeContext.Provider value={theme}>
      <Main />
    </ThemeContext.Provider>
  );
}
\`\`\`

**Downside:** Every consumer re-renders when the context value changes, which can be a performance issue for frequently changing state.

## Redux Toolkit

The official, opinionated way to use Redux.

**Best for:** Large apps with complex state logic, time-travel debugging needs.

\`\`\`tsx
const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: (state) => { state.value += 1 },
    decrement: (state) => { state.value -= 1 },
  },
});
\`\`\`

**Downside:** More boilerplate, steeper learning curve.

## Zustand

A lightweight alternative with a minimal API.

**Best for:** Small-to-medium apps that need global state without the overhead of Redux.

\`\`\`tsx
const useStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
}));
\`\`\`

**Downside:** Less ecosystem and middleware compared to Redux.

## Recommendation

Start with Context for simple needs. If you outgrow it, Zustand is a great next step. Reach for Redux Toolkit only when you need its advanced features like middleware or devtools integration.
    `.trim(),
    author: "David Kim",
    date: "2026-02-10",
    coverImage: "https://picsum.photos/seed/state/800/400",
    tags: ["React", "State Management", "Redux"],
  },
  {
    id: 5,
    title: "A Practical Guide to REST API Design",
    slug: "rest-api-design-guide",
    excerpt:
      "Best practices for designing clean, consistent, and developer-friendly REST APIs.",
    content: `
A well-designed REST API makes your application easier to use, maintain, and scale. Here are the key principles to follow.

## Use Nouns for Resources

Resources should be nouns, not verbs:

- **Good:** \`GET /articles\`, \`POST /users\`
- **Bad:** \`GET /getArticles\`, \`POST /createUser\`

The HTTP method already indicates the action.

## Use Proper HTTP Methods

| Method | Purpose | Example |
|--------|---------|---------|
| GET | Read | \`GET /posts/1\` |
| POST | Create | \`POST /posts\` |
| PUT | Full update | \`PUT /posts/1\` |
| PATCH | Partial update | \`PATCH /posts/1\` |
| DELETE | Remove | \`DELETE /posts/1\` |

## Use Meaningful Status Codes

- **200** OK — Successful GET/PUT/PATCH
- **201** Created — Successful POST
- **204** No Content — Successful DELETE
- **400** Bad Request — Invalid input
- **401** Unauthorized — Missing authentication
- **403** Forbidden — Insufficient permissions
- **404** Not Found — Resource doesn't exist
- **500** Internal Server Error — Something went wrong

## Pagination

Always paginate list endpoints:

\`\`\`
GET /posts?page=2&limit=20
\`\`\`

Return pagination metadata in the response:

\`\`\`json
{
  "data": [...],
  "meta": {
    "page": 2,
    "limit": 20,
    "total": 150,
    "totalPages": 8
  }
}
\`\`\`

## Versioning

Version your API from the start:

\`\`\`
GET /api/v1/posts
GET /api/v2/posts
\`\`\`

This allows you to make breaking changes without disrupting existing clients.
    `.trim(),
    author: "Sarah Chen",
    date: "2026-02-05",
    coverImage: "https://picsum.photos/seed/restapi/800/400",
    tags: ["API", "REST", "Backend"],
  },
  {
    id: 6,
    title: "Testing React Components with Vitest",
    slug: "testing-react-vitest",
    excerpt:
      "Write fast, reliable tests for your React components using Vitest and Testing Library.",
    content: `
Testing is essential for building reliable React applications. Vitest, paired with React Testing Library, provides a fast and modern testing experience.

## Why Vitest?

- **Fast**: Uses Vite's transform pipeline — no separate compilation step
- **Compatible**: Jest-compatible API, so migration is easy
- **TypeScript**: First-class TypeScript support out of the box

## Setup

\`\`\`bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom
\`\`\`

Add to your \`vite.config.ts\`:

\`\`\`ts
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
  },
});
\`\`\`

## Writing Your First Test

\`\`\`tsx
import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import Greeting from './Greeting';

test('renders greeting with name', () => {
  render(<Greeting name="Alice" />);
  expect(screen.getByText('Hello, Alice!')).toBeInTheDocument();
});
\`\`\`

## Testing User Interactions

\`\`\`tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Counter from './Counter';

test('increments count on button click', async () => {
  render(<Counter />);
  const button = screen.getByRole('button', { name: /increment/i });

  await userEvent.click(button);

  expect(screen.getByText('Count: 1')).toBeInTheDocument();
});
\`\`\`

## Best Practices

1. **Test behavior, not implementation** — Don't test internal state, test what users see
2. **Use accessible queries** — Prefer \`getByRole\`, \`getByLabelText\` over \`getByTestId\`
3. **Keep tests focused** — One assertion per behavior
4. **Avoid mocking too much** — Mock at the boundary (API calls), not internal modules
    `.trim(),
    author: "Tom Wilson",
    date: "2026-02-01",
    coverImage: "https://picsum.photos/seed/testing/800/400",
    tags: ["React", "Testing", "Vitest"],
  },
];
