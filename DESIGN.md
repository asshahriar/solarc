# Solarc – Switch to Solar & Enjoy Energy Independence

## Mission
Create implementation-ready, token-driven UI guidance for Solarc – Switch to Solar & Enjoy Energy Independence that is optimized for consistency, accessibility, and fast delivery across marketing site.

## Brand
- Product/brand: Solarc – Switch to Solar & Enjoy Energy Independence
- URL: https://oma-solvance.framer.website/
- Audience: authenticated users and operators
- Product surface: marketing site

## Style Foundations
- Visual style: structured, tokenized, content-first
- Main font style: `font.family.primary=Onest`, `font.family.stack=Onest, Onest Placeholder, sans-serif`, `font.size.base=18px`, `font.weight.base=500`, `font.lineHeight.base=25.2px`
- Typography scale: `font.size.xs=12px`, `font.size.sm=14px`, `font.size.md=16px`, `font.size.lg=18px`, `font.size.xl=20px`, `font.size.2xl=24px`, `font.size.3xl=32px`, `font.size.4xl=40px`
- Color palette: `color.text.primary=#050505`, `color.text.secondary=#cacaca`, `color.text.tertiary=#787878`, `color.text.inverse=#0000ee`, `color.surface.base=#000000`, `color.surface.muted=#01f091`, `color.surface.raised=#ffffff`, `color.surface.strong=#fbfbfb`
- Spacing scale: `space.1=3px`, `space.2=5px`, `space.3=8px`, `space.4=10px`, `space.5=12px`, `space.6=16px`, `space.7=24px`
- Radius/shadow/motion tokens: `radius.xs=4px`, `radius.sm=8px`, `radius.md=12px`, `radius.lg=40px`, `radius.xl=100px`, `radius.2xl=200px` | `motion.duration.instant=400ms`

## Accessibility
- Target: WCAG 2.2 AA
- Keyboard-first interactions required.
- Focus-visible rules required.
- Contrast constraints required.

## Writing Tone
Concise, confident, implementation-focused.

## Rules: Do
- Use semantic tokens, not raw hex values, in component guidance.
- Every component must define states for default, hover, focus-visible, active, disabled, loading, and error.
- Component behavior should specify responsive and edge-case handling.
- Interactive components must document keyboard, pointer, and touch behavior.
- Accessibility acceptance criteria must be testable in implementation.

## Rules: Don't
- Do not allow low-contrast text or hidden focus indicators.
- Do not introduce one-off spacing or typography exceptions.
- Do not use ambiguous labels or non-descriptive actions.
- Do not ship component guidance without explicit state rules.

## Guideline Authoring Workflow
1. Restate design intent in one sentence.
2. Define foundations and semantic tokens.
3. Define component anatomy, variants, interactions, and state behavior.
4. Add accessibility acceptance criteria with pass/fail checks.
5. Add anti-patterns, migration notes, and edge-case handling.
6. End with a QA checklist.

## Required Output Structure
- Context and goals.
- Design tokens and foundations.
- Component-level rules (anatomy, variants, states, responsive behavior).
- Accessibility requirements and testable acceptance criteria.
- Content and tone standards with examples.
- Anti-patterns and prohibited implementations.
- QA checklist.

## Component Rule Expectations
- Include keyboard, pointer, and touch behavior.
- Include spacing and typography token requirements.
- Include long-content, overflow, and empty-state handling.
- Include known page component density: links (47), buttons (19), inputs (12), lists (5), navigation (2).

- Extraction diagnostics: Audience and product surface inference confidence is low; verify generated brand context.

## Quality Gates
- Every non-negotiable rule must use "must".
- Every recommendation should use "should".
- Every accessibility rule must be testable in implementation.
- Teams should prefer system consistency over local visual exceptions.
