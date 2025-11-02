# Design Guidelines: Discord Bot Landing Page

## Design Approach
**Reference-Based Approach**: Gaming/Tech product pages with cyberpunk aesthetic, drawing inspiration from Discord's dark interface, gaming dashboards, and tech product launches. The design emphasizes energy, power, and technical sophistication.

## Core Design Principles
- **Cyberpunk Energy**: High-contrast, neon-inspired gradients with animated effects
- **Interactive Motion**: Particle systems and hover animations create engagement
- **Dark Foundation**: Pure black base (#000000) for maximum contrast
- **Glowing Accents**: Liberal use of shadow/glow effects for depth

## Color Palette

### Dark Mode (Primary)
- **Background**: Pure black (#000000)
- **Primary Gradients**: 
  - Purple: 270 91% 50% → 280 89% 65%
  - Pink: 330 84% 60% → 340 82% 52%
  - Cyan: 190 91% 55% → 200 89% 60%
  - Red: 0 84% 60% → 350 82% 65%
- **Particle/Accent**: Orange 30 100% 50% at 60% opacity
- **Text Primary**: White
- **Text Secondary**: Gray 300-400 range
- **Overlay Tints**: Purple/Cyan/Green at 20-30% opacity with blur

### Semantic Colors
- **Raid Bot**: Red-to-pink gradient
- **Protector Bot**: Cyan-to-blue gradient
- **Premium**: Purple-to-indigo gradient
- **Success/Active**: Green accents
- **Borders**: Primary colors at 30-50% opacity

## Typography

### Font Stack
- **Primary**: System font stack (default sans-serif)
- **Display Title**: Extra bold (font-black), oversized for impact
- **Hierarchy**:
  - Hero: text-7xl to text-9xl (responsive)
  - Section Headers: text-4xl to text-5xl
  - Card Titles: text-2xl
  - Body: text-xl to text-base
  - Small Text: text-sm to text-xs

### Text Treatments
- Gradient text for major headings using `bg-gradient-to-r` + `bg-clip-text text-transparent`
- Gray scale (300-400) for secondary text
- White for primary content

## Layout System

### Spacing Primitives
**Consistent spacing using Tailwind units**: 2, 4, 6, 8, 12, 16, 20
- **Section Padding**: py-20 (vertical), px-6 (horizontal)
- **Card Padding**: p-8 to p-12
- **Button Padding**: px-8 py-6
- **Gap Spacing**: gap-4, gap-6, gap-8
- **Margin Bottom**: mb-4, mb-6, mb-8, mb-16

### Container Strategy
- **Max Width**: max-w-6xl for content sections
- **Centering**: mx-auto for horizontal centering
- **Hero**: Full viewport height (min-h-screen) with flexbox centering
- **Sections**: Standard vertical padding (py-20)

### Grid Patterns
- **Feature Grids**: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
- **Two-Column**: grid-cols-1 md:grid-cols-2
- **Responsive Flex**: flex-col md:flex-row

## Component Library

### Buttons
**Three distinct button styles with gradients:**
1. **Purple** (Discord): from-purple-600 to-purple-700, border-purple-400
2. **Red** (Raid): from-red-600 to-pink-700, border-red-400
3. **Cyan** (Protector): from-cyan-600 to-blue-700, border-cyan-400

**Effects:**
- Large shadows: shadow-lg shadow-{color}-500/50
- Hover shadows: shadow-{color}-500/70
- Scale on hover: hover:scale-105
- Icon rotation: group-hover:rotate-12
- Border: border-2 for emphasis
- Size: px-8 py-6 text-lg for CTAs

### Cards
**Layered glass-morphism style:**
- Background: Gradient from primary color/20 (e.g., from-red-900/20 to-pink-900/20)
- Border: Primary color at 30% opacity
- Backdrop: backdrop-blur-xl
- Shadow: shadow-2xl with color tint at 20% opacity
- Hover shadow: Increase opacity to 40%
- Animated shine: Gradient overlay that translates on hover (1000ms duration)

### Badges
- Background: Color/20 opacity
- Border: Solid color border
- Text: Lighter shade (300)
- Padding: px-6 py-3
- Icons: Lucide icons at w-5 h-5

### Particles & Background Effects
**Layered background system:**
1. Fixed gradient overlay (purple-cyan)
2. Animated blur orbs (w-96 h-96, filter blur-3xl)
3. Grid pattern overlay (100px squares)
4. Particle canvas (orange particles, mouse-interactive)

**Particle Specifications:**
- Color: rgba(255, 165, 0, 0.6)
- Count: ~100 particles
- Size: 1-3px radius
- Movement: Slow random drift
- Mouse connection: 150px radius, fading lines
- Mouse glow: 5px orange circle

## Images
**No images required** - this design uses particle effects, gradients, and icon systems instead of photography.

## Animations

### Keyframe Animations
- **Glow pulse**: For title and icons
- **Slow pulse**: For background orbs (staggered timing)
- **Fade in**: For hero content
- **Shine sweep**: Horizontal gradient translate on card hover

### Hover States
- **Buttons**: Scale (1.05), shadow intensity, gradient shift
- **Cards**: Shadow increase, shine animation trigger
- **Icons**: Rotate (12deg), translate
- **Badges**: Background opacity increase

### Transitions
- Standard: duration-300
- Card effects: duration-500
- Shine animation: duration-1000
- Use `transition-all` for multi-property changes

## Responsive Behavior

### Breakpoints
- Mobile: Base styles
- Tablet: md: prefix
- Desktop: lg: prefix

### Key Responsive Changes
- **Typography**: Smaller on mobile (text-7xl → text-9xl)
- **Buttons**: Stack vertically on mobile (flex-col md:flex-row)
- **Grids**: Single column on mobile, expand on larger screens
- **Icon sizes**: Maintain proportions across breakpoints
- **Padding**: Reduce on mobile (p-8 → p-12)

## Accessibility
- High contrast maintained (white/light text on pure black)
- Interactive elements have clear hover states
- Icons paired with text labels
- External links have proper rel attributes
- Focus states inherit from Tailwind defaults

## Special Features
- **Particle System**: Orange particles with mouse-tracking connections create interactive depth
- **Premium Badge**: Positioned absolutely, purple glow behind it
- **Version Comparison**: Side-by-side free vs premium cards with visual hierarchy
- **Icon Integration**: Lucide icons for all UI elements
- **External Links**: All buttons link to Discord/OAuth with proper security attributes