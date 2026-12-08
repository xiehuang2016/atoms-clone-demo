# Phase 3.2 Web Interface Audit

## src/app/App.tsx

src/app/App.tsx:34 - Skip to content present
src/app/App.tsx:38 - single main landmark with focus target

## src/styles/globals.css

src/styles/globals.css:27 - global focus-visible fallback present

## src/components/ui/app-header.tsx

src/components/ui/app-header.tsx:106 - Escape and focus return present
src/components/ui/app-header.tsx:121 - outside pointer close present
src/components/ui/app-header.tsx:163 - dropdown aria-controls present
src/components/ui/app-header.tsx:222 - mobile aria-controls present

## src/features/builder/components/builder-form.tsx

src/features/builder/components/builder-form.tsx:44 - first invalid field focus present
src/features/builder/components/builder-form.tsx:67 - name error relationship present
src/features/builder/components/builder-form.tsx:90 - prompt error relationship present
src/features/builder/components/builder-form.tsx:141 - agents error relationship present
src/features/builder/components/builder-form.tsx:178 - loading ellipsis compliant

## src/features/builder/components/builder-runtime.tsx

src/features/builder/components/builder-runtime.tsx:71 - async error announcement present
src/features/builder/components/builder-runtime.tsx:122 - saved status announcement present

## src/components/ui/pricing-section.tsx

src/components/ui/pricing-section.tsx:21 - sticky-header scroll margin present

## index.html

index.html:6 - theme-color present
index.html:11 - font preconnect present

## Residual

src/features/landing/components/success-stories-section.tsx:14 - active story not URL-backed
src/components/ui/pricing-section.tsx:18 - billing period not URL-backed
src/features/builder/use-builder.ts - unsaved form navigation warning not implemented
