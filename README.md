# Pizza Shop

A small React + Vite pizza storefront built with TanStack Router, Tailwind CSS, and Ox tooling.

## Features

- File-based routing with `src/routes`
- Menu page with pizza cards, add-to-cart behavior, and a fixed cart summary
- Landing page with a call to action
- Contact page with form fields
- Tailwind CSS styling
- Vite development server and production build

## Getting Started

Install dependencies and start the dev server:

```bash
npm install
npm run start
```

Open `http://localhost:3000` in your browser.

## Available Scripts

```bash
npm run start
npm run build
npm run serve
npm run test
npm run format
npm run lint
npm run check
```

### Script details

- `npm run start` — Launches Vite dev server on port `3000`
- `npm run build` — Builds the app for production and runs TypeScript
- `npm run serve` — Serves the production build locally
- `npm run test` — Runs Vitest
- `npm run format` — Formats code with `oxfmt`
- `npm run lint` — Lints source files with `oxlint`
- `npm run check` — Runs lint and format checks

## Project Structure

- `src/main.tsx` — App entry, router provider, and root rendering
- `src/routeTree.gen.ts` — Generated route tree for file-based routing
- `src/routes` — Route definitions
  - `index.tsx` — Home page
  - `menu.tsx` — Menu page
  - `about.tsx` — About page
  - `contact.tsx` — Contact page
  - `__root.tsx` — Root layout and router devtools
- `src/components` — Page components and UI widgets
- `src/styles.css` — Global CSS

## Routing

This project uses [TanStack Router](https://tanstack.com/router) with file-based routes in `src/routes`.

Routes available in this app:

- `/` — Home page
- `/menu` — Pizza menu and cart
- `/about` — About page
- `/contact` — Contact page

### Add a route

Add a new file under `src/routes` and export `Route` using `createFileRoute`.

### Internal links

Use `<Link to="/path">...</Link>` from `@tanstack/react-router` for client-side navigation.

## Styling

This project uses Tailwind CSS for layout and styling.

## Testing

This project uses [Vitest](https://vitest.dev/):

```bash
npm run test
```

## Linting & Formatting

This project uses [Oxlint](https://oxc.rs/docs/guide/usage/lint.html) and [Oxfmt](https://oxc.rs/docs/guide/usage/formatting.html):

```bash
npm run lint
npm run format
npm run check
```

## Notes

- The app is bootstrapped with Vite and modern React.
- `src/routes/__root.tsx` contains the root layout and global route outlet.
- `src/components/MenuPage.tsx` manages local cart state and renders pizza items.


  return (
    <div>
      <ul>
        {data.map((person) => (
          <li key={person.name}>{person.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default App
```

You can find out everything you need to know on how to use React-Query in the [React-Query documentation](https://tanstack.com/query/latest/docs/framework/react/overview).

## State Management

Another common requirement for React applications is state management. There are many options for state management in React. TanStack Store provides a great starting point for your project.

First you need to add TanStack Store as a dependency:

```bash
bun install @tanstack/store
```

Now let's create a simple counter in the `src/App.tsx` file as a demonstration.

```tsx
import { useStore } from '@tanstack/react-store'
import { Store } from '@tanstack/store'
import './App.css'

const countStore = new Store(0)

function App() {
  const count = useStore(countStore)
  return (
    <div>
      <button onClick={() => countStore.setState((n) => n + 1)}>
        Increment - {count}
      </button>
    </div>
  )
}

export default App
```

One of the many nice features of TanStack Store is the ability to derive state from other state. That derived state will update when the base state updates.

Let's check this out by doubling the count using derived state.

```tsx
import { useStore } from '@tanstack/react-store'
import { Store, Derived } from '@tanstack/store'
import './App.css'

const countStore = new Store(0)

const doubledStore = new Derived({
  fn: () => countStore.state * 2,
  deps: [countStore]
})
doubledStore.mount()

function App() {
  const count = useStore(countStore)
  const doubledCount = useStore(doubledStore)

  return (
    <div>
      <button onClick={() => countStore.setState((n) => n + 1)}>
        Increment - {count}
      </button>
      <div>Doubled - {doubledCount}</div>
    </div>
  )
}

export default App
```

We use the `Derived` class to create a new store that is derived from another store. The `Derived` class has a `mount` method that will start the derived store updating.

Once we've created the derived store we can use it in the `App` component just like we would any other store using the `useStore` hook.

You can find out everything you need to know on how to use TanStack Store in the [TanStack Store documentation](https://tanstack.com/store/latest).

# Demo files

Files prefixed with `demo` can be safely deleted. They are there to provide a starting point for you to play around with the features you've installed.

# Learn More

You can learn more about all of the offerings from TanStack in the [TanStack documentation](https://tanstack.com).
