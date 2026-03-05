# Quick Reference Guide - AI Resume Builder Build Track

## 🎯 Project Overview
**Project Name**: AI Resume Builder — Build Track  
**Project Number**: 3  
**System**: KodNest Premium Build System  

## 📍 Navigation

### All Routes
```
/rb/01-problem       → Problem Statement
/rb/02-market        → Market Analysis
/rb/03-architecture  → System Architecture
/rb/04-hld           → High-Level Design
/rb/05-lld           → Low-Level Design
/rb/06-build         → Build Phase
/rb/07-test          → Testing Phase
/rb/08-ship          → Ship Phase
/rb/proof            → Final Submission
```

## 🔒 Gating Rules

✅ **Step Completion Requirements:**
1. Cannot skip steps - must complete in order (1 → 8)
2. Must upload artifact to enable "Next" button
3. Artifact stored as: `rb_step_X_artifact`
4. Previous step must be complete to access current step

## 📦 Artifact Structure

Each artifact contains:
```javascript
{
  prompt: "The AI prompt used in Lovable",
  screenshot: "base64 encoded image (optional)",
  timestamp: "ISO 8601 date string"
}
```

## 🎨 Premium Layout Components

### 1. Top Bar
- **Left**: "AI Resume Builder" title
- **Center**: "Project 3 — Step X of 8" badge
- **Right**: Status badge (Complete/In Progress)

### 2. Context Header
- Breadcrumb: Project 3 → Current Step ID
- Page title
- Description text

### 3. Main Workspace (70% width)
- Step-specific content and instructions
- Feature descriptions
- Task prompts

### 4. Secondary Panel (30% width)
- Textarea for Lovable prompt
- Copy button
- "Build in Lovable" button
- Feedback buttons (It Worked/Error)
- Screenshot upload
- Next step button

### 5. Proof Footer
- 8 step status badges
- Project links display
- Visual completion indicator

## 🔄 User Flow

```
1. Land on /rb/01-problem (auto-redirect from /)
   ↓
2. Read instructions in main workspace
   ↓
3. Copy prompt from build panel
   ↓
4. Click "Build in Lovable" (opens in new tab)
   ↓
5. Paste prompt and build in Lovable
   ↓
6. Return to app, paste prompt in textarea
   ↓
7. (Optional) Upload screenshot
   ↓
8. Click "It Worked" to save artifact
   ↓
9. "Next Step" button becomes enabled
   ↓
10. Navigate to next step
   ↓
11. Repeat for all 8 steps
   ↓
12. Go to /rb/proof
   ↓
13. Add Lovable, GitHub, Deploy links
   ↓
14. Click "Copy Final Submission"
```

## 💾 LocalStorage Keys

```javascript
localStorage.setItem('rb_artifacts', {
  rb_step_1_artifact: {...},
  rb_step_2_artifact: {...},
  // ... up to step 8
});

localStorage.setItem('rb_proof_data', {
  lovableLink: 'https://...',
  githubLink: 'https://...',
  deployLink: 'https://...'
});
```

## 🎯 Step Content Summary

| Step | Topic | Key Deliverables |
|------|-------|------------------|
| 01 | Problem | Problem statement, user personas, pain points |
| 02 | Market | Competitor analysis, market size, advantages |
| 03 | Architecture | System design, tech stack, integrations |
| 04 | HLD | Modules, data flow, API overview |
| 05 | LLD | Database schema, API specs, components |
| 06 | Build | Development process, features, timeline |
| 07 | Test | Test cases, bug reports, QA checklist |
| 08 | Ship | Deployment plan, launch strategy, monitoring |

## 🎨 Design Tokens

### Colors
```css
Background: #0f172a
Cards: #1e293b
Border: #334155
Text Primary: #f1f5f9
Text Secondary: #94a3b8
Primary Gradient: #667eea → #764ba2
Success: #10b981
Warning: #f59e
Error: #ef4444
```

### Spacing
- Base padding: 1rem (16px)
- Section gap: 1.5rem (24px)
- Card radius: 0.5rem (8px)

## 🛠️ Development Commands

```bash
npm install          # Install dependencies
npm run dev          # Start dev server (localhost:5173)
npm run build        # Build for production
npm run preview      # Preview production build
```

## 📱 Responsive Breakpoints

- Desktop: > 1024px (70/30 split)
- Mobile: < 1024px (stacked layout)
  - Main workspace: 60vh
  - Secondary panel: 40vh

## ✅ Validation Rules

### Step Access
```javascript
canAccessStep(stepNumber) {
  if (stepNumber === 1) return true;
  for (let i = 1; i < stepNumber; i++) {
    if (!artifact[`rb_step_${i}_artifact`]) return false;
  }
  return true;
}
```

### Next Button Enabled
```javascript
const canProceed = !!currentArtifact; // Must have artifact
const hasNextStep = currentStepIndex < 7; // Not last step
```

## 🎁 Bonus Features

- Auto-save to localStorage
- Screenshot support (base64 encoding)
- Copy final submission to clipboard
- Visual step progress indicators
- Hover effects and transitions
- Responsive mobile design
- Custom scrollbars

## 🔗 External Links

- Lovable: https://lovable.dev
- Vite: https://vitejs.dev
- React Router: https://reactrouter.com

---

**Ready to Build? Start at `/rb/01-problem`** 🚀
