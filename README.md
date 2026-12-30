# InvoiceApp

This project was generated using [Vite](https://vite.dev/) version 7.3.8 with React.

## Development server

To start a local development server, run:

```bash
npm run dev
```

Once the server is running, open your browser and navigate to `http://localhost:5173/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Vite does not include a built-in component generator. To create a new component, add a folder and files under `src/`. For example, to generate a component named `component-name`:

```bash
mkdir src/component-name
```

Then create `src/component-name/ComponentName.tsx`:

```tsx
function ComponentName() {
  return <div>ComponentName works!</div>;
}

export default ComponentName;
```

Import and use the component in another file, such as `src/App.tsx`:

```tsx
import ComponentName from './component-name/ComponentName';
```

You can also add a matching stylesheet, such as `ComponentName.css`, and import it from the component file.

## Building

To build the project run:

```bash
npm run build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

To preview the production build locally, run:

```bash
npm run preview
```

## Running unit tests

This project does not include a unit test runner by default. You can add [Vitest](https://vitest.dev/) and run tests with:

```bash
npm test
```

## Running end-to-end tests

For end-to-end (e2e) testing, you can add a framework such as [Playwright](https://playwright.dev/) or [Cypress](https://www.cypress.io/) and run its test command.

Vite does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using Vite, including detailed command references, visit the [Vite Guide](https://vite.dev/guide/) page.

For more information on React, visit the [React documentation](https://react.dev/) page.
