---
name: brand-guidelines
description: Applies the Neo-Bauhaus identity (glassmorphism, vibrant blue/red accents, grid-based hairlines, and Acumin Pro typography) to web applications and designs.
license: Complete terms in LICENSE.txt
---

# Neo-Bauhaus & Tech-Minimalism Branding

## Overview

This skill enforces a modern "Neo-Bauhaus" aesthetic characterized by high-contrast primary colors (Blue/Red), strict geometric grid systems, and a professional "Tech-Minimalist" interface style using glassmorphism and flowing gradients.

**Keywords**: neo-bauhaus, glassmorphism, grid hairlines, functional graphics, geometric composition, Acumin Pro, tech-minimalism

## Brand Guidelines

### Colors & Textures

**Primary Palette:**
- **Primary Blue**: `#0057FF` - Key interactive elements and focus states.
- **Accent Red**: `#D00D00` - Critical actions and high-impact emphasis.
- **Background**: `#F9F9F9` (Light) or Deep Charcoals/Blacks for dark modules.
- **Text Primary**: `#191919` (on light) or White (on dark).

**Textures:**
- **Glassmorphism**: Use `backdrop-filter: blur(20px)` and semi-transparent backgrounds (`rgba(255, 255, 255, 0.05)` for dark, `rgba(0, 0, 0, 0.05)` for light).
- **Gradients**: Smooth, flowing gradients (e.g., deep blue-to-black or subtle glow effects) to add depth to dark blocks.
- **Grain**: Subtle noise texture (`opacity: 0.02`) on dark background blocks to provide a premium feel.

### Typography & Graphic Language

- **Primary & Headings**: Acumin Pro (fallback: Inter, system Helvetica/Arial)
- **Graphic Language**:
    - **Header Prefixes**: Use `/` or `[` `]` for dramatic headers (e.g., `/ AI Automation`).
    - **Functional Labels**: Use `STEP 01` (Small-Caps, Bold, tracking: 0.1em) for process flows.
    - **Visual Sizing**:
        - **H1**: 12px (Functional labels/caps focus) or 48px+ for dramatic hero text.
        - **Body**: 14px (Clean, standard).

## Design Principles

### 1. Compositional Hairlines
Strict modular alignment defined by `1px` hairlines. Borders should be low-opacity:
- Dark Mode: `rgba(255, 255, 255, 0.1)`
- Light Mode: `rgba(0, 0, 0, 0.1)`

### 2. Modular Grids
Components must align to a strict mathematical grid. Use "Hairline Grids" as background elements in specific sections to reinforce the Bauhaus structure.

### 3. Balanced Contrast
Balance large blocks of soft, glowing gradients with sharp, functional elements and plenty of whitespace. Avoid rounded corners (maintain 0-2px border-radius) for most containers, except for high-interactive buttons where a 4px-8px radius might be used for modern "pill" feel.

## Technical Details

### Implementation
- **Layout**: CSS Grid is mandatory for primary structures.
- **Effects**: `box-shadow` should be subtle or used as a "glow" against dark backgrounds.
- **Hairlines**: Use `border: 1px solid rgba(...)` consistently across elements.
