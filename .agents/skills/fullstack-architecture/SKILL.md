---
name: Full Stack Architecture Guidelines
description: Best practices and standardized architecture guidelines for full stack development (Next.js, React, Supabase).
---

# Full Stack Development & Architecture Guidelines

When tasked with full-stack development within this project (which uses Next.js and Supabase), adhere to the following architectural best practices and patterns.

## 1. Directory Structure & Organization

In an App Router Next.js project, keep the `app` directory primarily for routing and page-level assembly. Delegate heavy business logic and reusable components to other directories.

*   `app/`: Routing, page definitions (`page.js/tsx`), layouts (`layout.js/tsx`), and route handlers (`route.js/tsx`). Keep these thin.
*   `components/`: Reusable UI components.
    *   `components/ui/`: Dumb/Presentation components (e.g., Buttons, Inputs, Cards).
    *   `components/features/`: Smart/Domain-specific components (e.g., `VaccineScheduler`, `PetProfile`).
*   `lib/`: Core utilities and integrations.
    *   `lib/supabase.js`: Supabase client initialization.
    *   `lib/utils.js`: Shared utility/helper functions.
*   `services/` or `actions/`: Business logic, database interactions, and server actions.
    *   Use this for complex data mutations or multi-step fetching.
*   `types/` or `models/`: If using TypeScript or JSDoc, store global definitions here.

## 2. Separation of Concerns & Data Fetching

Keep your UI separate from your business logic.

*   **Server Components vs. Client Components**: Default to Server Components (`React Server Components`) for data fetching and passing static data down. Use `"use client"` ONLY when necessary (e.g., user interactivity, hooks like `useState` or `useEffect`, browser APIs).
*   **Data Fetching**: Fetch data in Server Components and pass it as props to Client Components.
*   **Server Actions**: Use Next.js Server Actions for form submissions and data mutations instead of building API routes (`route.js`) where possible. Keep server actions in dedicated files (e.g., `actions/vaccines.js`) with `"use server"` at the top.

## 3. Supabase & Database Architecture

*   **Client Initialization**: Always use the provided Supabase client from `lib/supabase.js` or standard `@supabase/ssr` methods if configuring SSR.
*   **Row Level Security (RLS)**: Assume RLS is enabled on all tables. Code fetching data on the client or server must be authenticated appropriately.
*   **Query Patterns**: Avoid deeply nested `.select()` statements if they lead to slow joins. Consider database views or RPCs (stored procedures) for heavy aggregation.

## 4. Component Architecture

*   **Container/Presentational Pattern**: If a component has complex state or data fetching, split it into a "Container" (handles logic/data) and a "Presentational" component (receives props and renders UI).
*   **Prop Drilling**: Avoid excessive prop drilling. For shared global state (like current user profile or active theme), use React Context or a lightweight state manager like Zustand.
*   **Composability**: Use `children` and render props to make components flexible rather than passing dozens of configuration props.

## 5. Security & Environment Variables

*   **Secrets**: Never leak secrets to the client. Keep sensitive keys in `.env.local` and ensure they do NOT have the `NEXT_PUBLIC_` prefix unless explicitly meant for client-side use.
*   **Input Validation**: Always validate user input on the server side (in Server Actions or Route Handlers) before saving to Supabase. Consider using libraries like Zod for validation schemas.

## 6. Styling & Aesthetics

*   Follow the predefined design system. Use standard class names or modular CSS.
*   Maintain a premium appearance: use appropriate spacing, typography scaling, consistent colors, and subtle interactions (hover states, transitions).

## Example Pattern: Server Action + Client Component

**actions/user-actions.js**
```javascript
"use server"
import { createClient } from '@/lib/supabase/server' // or your custom db client

export async function updateProfile(userId, data) {
  const supabase = createClient()
  const { error } = await supabase.from('profiles').update(data).eq('id', userId)
  if (error) throw new Error(error.message)
  return { success: true }
}
```

**components/features/ProfileForm.jsx**
```javascript
"use client"
import { useState } from 'react'
import { updateProfile } from '@/actions/user-actions'

export function ProfileForm({ initialData }) {
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setLoading(true)
    const formData = new FormData(e.target)
    await updateProfile(initialData.id, Object.fromEntries(formData))
    setLoading(false)
  }

  return (
    <form onSubmit={handleSubmit}>
       {/* form fields */}
    </form>
  )
}
```
