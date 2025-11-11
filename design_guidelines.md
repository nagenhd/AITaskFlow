# AI Task Management Landing Page - Design Guidelines

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Notion and Linear's landing pages - sleek, modern design with effective presentation of productivity tools. Focus on clean layouts, generous whitespace, and subtle sophisticated animations.

## Core Design Elements

### Typography
- **Primary Font**: Inter for body text and UI elements
- **Display Font**: Poppins for headlines and feature titles
- **Hierarchy**:
  - Hero headline: Poppins Bold, 56px (desktop) / 36px (mobile)
  - Section headlines: Poppins SemiBold, 36px (desktop) / 28px (mobile)
  - Feature titles: Inter SemiBold, 20px
  - Body text: Inter Regular, 16px
  - Small text/captions: Inter Regular, 14px

### Color System
- **Primary**: #6366F1 (modern purple) - CTA buttons, links, accents
- **Secondary**: #8B5CF6 (lighter purple) - hover states, secondary elements
- **Accent**: #10B981 (success green) - success indicators, highlights
- **Background**: #FAFAFA (off-white) - page background
- **Text**: #1F2937 (charcoal) - primary text
- **Hero Gradient**: Linear gradient from #667EEA to #764BA2

### Layout System
**Spacing Scale**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24 for consistent rhythm
- Section padding: py-20 (desktop) / py-12 (mobile)
- Container max-width: max-w-7xl
- Content sections: max-w-6xl
- Generous inter-section spacing: mb-24 to mb-32

## Page Structure

### Navigation
- Sticky header with blur backdrop
- Logo (left), navigation links (center), "Get Started" CTA button (right)
- Shadow on scroll for depth

### Hero Section (80vh)
**Large Hero Image**: Full-width background showcasing AI dashboard interface with gradient overlay
- Centered content with compelling headline and subheadline
- Two-button CTA: Primary "Start Free Trial" + Secondary "Watch Demo"
- Buttons on hero image must have blurred backgrounds (backdrop-blur-md)
- Include trust indicator below CTAs: "Trusted by 10,000+ teams worldwide"

### Feature Showcase Section
**Three-column grid** (lg:grid-cols-3 md:grid-cols-2 grid-cols-1)
- Each feature card includes:
  - Icon from Heroicons (use Clock, Sparkles, Bell icons)
  - Feature title (Smart Scheduling, Intelligent Prioritization, Automated Reminders)
  - Description paragraph
  - Subtle hover lift effect (hover:translate-y-[-4px])
- Cards have subtle shadows and rounded corners (rounded-xl)

### Testimonials Section
**Two-column grid** for testimonials
- Each testimonial card:
  - Quote text
  - User avatar (circular)
  - Name, title, company
- Include company logos below: "Trusted by leading teams" with 5-6 logo placeholders

### Footer
**Four-column layout** (Product, Company, Resources, Connect)
- Newsletter signup form with email input and submit button
- Social media icons (Twitter, LinkedIn, GitHub)
- Copyright and legal links at bottom

## Component Library

### Buttons
- **Primary**: bg-[#6366F1] with hover:bg-[#8B5CF6], rounded-lg, px-8 py-3
- **Secondary**: border-2 border-[#6366F1] with hover fill
- All buttons: font-semibold, smooth transitions

### Cards
- Background: white with subtle shadow (shadow-lg)
- Rounded corners: rounded-xl
- Padding: p-8
- Hover: subtle elevation increase

### Forms
- Input fields: border rounded-lg, px-4 py-3
- Focus states: ring-2 ring-[#6366F1]

## Images
1. **Hero Background**: AI-powered dashboard interface showing task lists, smart suggestions, and modern UI (full-width, with gradient overlay)
2. **Feature Icons**: Use Heroicons via CDN - no custom SVGs
3. **Testimonial Avatars**: Circular profile photos
4. **Company Logos**: Grayscale logos in testimonial section

## Animations
Use sparingly and purposefully:
- Smooth scroll behavior
- Fade-in on scroll for sections (subtle)
- Hover lift effects on cards (translate-y)
- Button hover state transitions
- NO complex scroll-driven animations

## Accessibility
- Proper heading hierarchy (h1 → h2 → h3)
- ARIA labels for icon buttons
- Focus visible states for keyboard navigation
- Sufficient color contrast ratios