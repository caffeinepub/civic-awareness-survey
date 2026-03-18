# Civic Awareness Survey

## Current State
Full-stack survey app with a public survey form, submission counter, and admin dashboard. Admin logs in with email only (civic.sense.your.opinion@gmail.com). The admin dashboard fetches responses via `getResponsesWithEmail`. Users report a blank page when trying to view responses.

## Requested Changes (Diff)

### Add
- Error state display in the admin dashboard so failures are visible instead of blank

### Modify
- Fix duplicate `QueryClientProvider` wrapping (defined in both `main.tsx` and `App.tsx`) which can cause query cache inconsistency
- Add error boundary / error display to the admin dashboard query
- Ensure admin dashboard shows a helpful message if the backend call fails

### Remove
- Duplicate `QueryClientProvider` from `App.tsx` (it is already provided in `main.tsx`)

## Implementation Plan
1. Remove `QueryClientProvider` from `App.tsx` (keep it only in `main.tsx`)
2. Add `isError` / `error` handling in `AdminDashboardPage` so users see an error message rather than a blank screen
3. Validate and rebuild
