# mui-code-connect-test

This is a throwaway test repo for validating the Figma Code Connect publish pipeline against a published Figma team library.

## Run

1. Install dependencies:
   - `npm install`
2. Replace the placeholder node URLs in `components/*.figma.tsx` with real published component URLs from your Figma library.
3. Set `FIGMA_ACCESS_TOKEN` in your environment.
4. Publish templates:
   - `npm run figma:publish`

Optional parse check:
- `npm run figma:parse`
