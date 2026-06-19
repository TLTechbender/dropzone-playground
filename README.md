# dropzone-playground

I've had to combine `react-dropzone` and `react-hook-form` in projects before and it's always been a pain. Both libraries want full control of the `<input>` element, so getting them to coexist usually meant ref merging, manually writing drag-and-drop logic, or other workarounds that never felt clean. Sometimes I'd get memory leaks from object URLs I forgot to revoke, sometimes Zod validation just wouldn't fire, and the component code always ended up messier than it should be.

I spun up this project to sit down and figure out a proper working method once and for all.

## My Approach

Instead of fighting over the input, I let `react-dropzone` own it completely for file selection and drag-and-drop, then sync the result into `react-hook-form` manually using `setValue`. Each library stays in its lane:

- `react-dropzone` handles drag-and-drop, file picking, and preview URL lifecycle
- `react-hook-form` handles validation, form state, and submission

The sync happens inside the `onDrop` callback — when a file lands, I pass it straight to `setValue` with `shouldValidate: true` so Zod picks it up immediately, no extra wiring needed.

> **Note:** This covers single file inputs only. Multiple file inputs are a different state management challenge and not what I'm tackling here.

## Tech Stack

| Tool | Purpose |
|---|---|
| React 19 | UI |
| TypeScript | Type safety |
| Vite | Dev server and bundler |
| Tailwind CSS v4 | Styling |
| react-hook-form | Form state and validation |
| Zod | Schema validation |
| @hookform/resolvers | Connects Zod to react-hook-form |
| react-dropzone | Drag-and-drop file input |
| react-icons | Icons |

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# Clone the repo
git clone https://github.com/TLTechbender/dropzone-playground.git
cd dropzone-playground

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser and play around with the plus button at the top right of the card that shows in the UI.

## Other Scripts

```bash
npm run build    # Type-check and build for production
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Key Files

```
src/
├── components/
│   ├── profileForm.tsx        # Main form component with edit/view toggle
│   └── profileFormInput.tsx   # Reusable input — handles text, textarea, and file
├── assets/utils/
│   └── useProfileFormInput.ts # Form hook: schema, register, submit logic
```