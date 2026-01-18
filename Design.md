# Nerik Restaurant Website Design

## Overview
- **Motion Style**: Cinematic Culinary Theatre
- **Animation Intensity**: Ultra-Dynamic
- **Technology Stack**: WebGL (Three.js), GSAP (ScrollTrigger, SplitText), Lenis Smooth Scroll
- **Core Experience**: Immersive, fluid, and sensory. The site feels like a slow-paced cinematic trailer, where every scroll reveals a new layer of the culinary story.

## Brand Foundation
- **Colors**: 
  - Primary: Black (#000000), White (#ffffff)
  - Backgrounds: Light Gray (#f4f4f4), Dark Gray (#333333)
  - Accents: Success Green (#4caf50), Error Red (#f44336), Overlay Dark (rgba(0,0,0,0.4))
- **Typography**: 
  - Display: "Playfair Display" (Serif)
  - Body: "Poppins" (Sans-serif)
  - Alternative: "Montserrat", "Lato", "Open Sans"
- **Font URLs**: 
  ```
  Google Fonts: 
  - Montserrat: 100-900
  - Lato: 100-900
  - Open Sans: 300-800
  - Poppins: regular, 500
  - Playfair Display: regular, 500
  ```

## Global Motion System

### Animation Timing
- **Easing Library**: 
  - *Luxury Ease*: `cubic-bezier(0.25, 1, 0.5, 1)` (Soft landing)
  - *Impact Ease*: `cubic-bezier(0.16, 1, 0.3, 1)` (Snappy entrance)
- **Duration Scale**: Base unit 0.6s, Long fades 1.2s
- **Stagger Patterns**: 0.05s per letter for text, 0.1s per item for grids

### Continuous Effects
- **Micro-Interactions**: Magnetic buttons that follow cursor within 20px radius.
- **Living Textures**: Subtle grain overlays on dark sections to prevent banding and add filmic quality.
- **Scroll Momentum**: Elements retain slight inertia (skew/stretch) based on scroll velocity.

### Scroll Engine
- **Physics**: Lenis smooth scrolling with 1.2 damping.
- **Parallax**: Multi-plane depth system (Images 0.8x speed, Text 1.0x speed, Background elements 0.5x speed).
- **Reveal**: Text reveals using "Masked Slide-Up" (text slides up from invisible bounding box).

## Section 1: Hero Experience

### Layout
**The Cinematic Window**
A full-screen immersive viewport that breaks the traditional "container" mentality. The layout uses a "split-depth" approach where the typography floats on a separate visual plane from the background image, creating a 3D diorama effect on mouse move.

#### Spatial Composition
- **Z-Index Strategy**: Background Image (-1) -> Dark Overlay (0) -> Typography (1) -> Navigation (100).
- **Title Placement**: Centered, but with "Nerik" split into two massive lines that slightly separate on scroll.
- **Interactive Layer**: A WebGL distortion plane sits *over* the background image but *under* the text, reacting to mouse movement like ripples in dark water.

### Content
- **Heading**: "Nerik"
- **Subtext**: "Restaurant & Bar"
- **CTA**: "Reserve Table" | "Order Online"
- **Info**: "123 Culinary Lane, New York" | "Open: 10:00 AM - 11:00 PM"

### Images
**Hero Background Image**
- **Resolution:** 1920x1080 (or higher)
- **Aspect Ratio:** 16:9
- **Transparent Background:** No
- **Visual Style:** Modern, high-end food photography
- **Subject:** Gourmet dish (e.g., salmon salad with microgreens)
- **Color Palette:** Earthy, warm, natural tones
- **Generation Prompt:** "A high-resolution, close-up photograph of a gourmet dish featuring a perfectly cooked salmon fillet on a bed of fresh salad greens, cherry tomatoes, and microgreens. The dish is artfully plated on a rustic ceramic plate, with a light drizzle of sauce and a few drops of balsamic reduction for presentation. The background is softly blurred, showing a warm, cozy restaurant interior with wooden tables and soft ambient lighting. The color palette is earthy and natural, with warm tones and a slight golden hue. The focus is sharp on the food, with a shallow depth of field and a soft, inviting atmosphere. The image is clean, appetizing, and professionally shot, with no distractions in the background."

### Motion Choreography

#### Entrance Sequence
| Element | Animation | Values | Duration | Delay | Easing |
|---------|-----------|--------|----------|-------|--------|
| Hero Image | Scale & Blur | Scale: 1.2→1, Blur: 10px→0 | 1.5s | 0s | Luxury Ease |
| "Nerik" | Split Reveal | Y: 100%→0% (masked) | 1.0s | 0.5s | Impact Ease |
| Subtext | Fade Up | Y: 20px→0, Opacity: 0→1 | 0.8s | 0.7s | Luxury Ease |
| Buttons | Elastic Pop | Scale: 0→1 | 0.6s | 0.9s | Elastic |

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Scroll | Hero Image | Parallax | Top | Bottom | Y: 0→200px |
| Scroll | "Nerik" Title | Split | Top | 50% | Letter-spacing: 0→20px |

#### Continuous Animations
- **Atmosphere**: Subtle, slow-moving "dust mote" particles in the foreground (canvas overlay) to simulate the ambience of a real restaurant.

#### Interaction Effects
- **Mouse Move**: The background image subtly shifts perspective (tilt effect) opposite to cursor movement.
- **Button Hover**: The button background liquid-fills from the cursor contact point.

### Advanced Effects

#### Shader Effects
**Liquid Reveal Shader**: A custom GLSL shader handles the transition between the loading screen and the hero image, creating a "milk pour" effect that reveals the dish.

---

## Section 2: Navigation (The Floating Command Center)

### Layout
**Glassmorphism Header**
Instead of a solid bar, the navigation is a floating capsule that expands and contracts based on scroll direction.
- **State A (Top)**: Full width transparent, logo large.
- **State B (Scrolled)**: Compact glass pill, centered, blurred backdrop (backdrop-filter: blur(10px)).

### Content
- **Logo**: Nerik (SVG)
- **Links**: Home, Menu, About, Contact
- **Actions**: Cart, Reservation

### Motion Choreography
- **Scroll Interaction**: On scroll down, the nav bar morphs into a compact "island" UI. On scroll up, it expands to full width.
- **Link Hover**: A "spotlight" gradient follows the cursor behind the active link item within the nav container.

---

## Section 3: About Story (The Narrative Reveal)

### Layout
**Asymmetric Overlap**
Breaking the 50/50 grid. The image is pinned on the right side, occupying 60% width. The text content scrolls *over* the image edge with a glass-morphism backdrop, creating a layered magazine feel.

#### Spatial Composition
- **Image**: Pinned, full height of viewport.
- **Text Card**: Floating on the left, overlapping the image by 100px.
- **Depth**: Text card has higher Z-index and subtle shadow, appearing to float above the image.

### Content
- **Heading**: "Our Story"
- **Body**: [Restaurant Philosophy Text]
- **CTA**: "Learn More"

### Images
**About Section Image**
- **Resolution:** ~1000x1333
- **Aspect Ratio:** 3:4 (Portrait)
- **Transparent Background:** No
- **Visual Style:** Clean, modern, minimalistic food photography
- **Subject:** Gourmet plated dish
- **Generation Prompt:** "A close-up, high-resolution photograph of a gourmet dish on a modern, minimalist plate. The plate is placed on a soft, textured grey fabric surface. The dish features a perfectly cooked, pink-hued protein (such as tuna or beef) sliced and fanned out, garnished with microgreens, sliced vegetables (like olives or capers), and a drizzle of sauce. The composition is elegant and balanced, with the plate centered and the food artfully arranged. The lighting is soft and natural, highlighting the textures and colors of the dish. The background is softly blurred, with a dark, neutral tone, creating a sophisticated and inviting atmosphere. The overall mood is refined, artistic, and appetizing, with a focus on culinary excellence and modern gastronomy."

### Motion Choreography

#### Scroll Effects
| Trigger | Element | Effect | Start | End | Values |
|---------|---------|--------|-------|-----|--------|
| Viewport | Image | Pin & Scale | Top | Bottom | Scale: 0.9→1.0 |
| Viewport | Text Card | Parallax Slide | Top | Bottom | Y: 100px→-100px |
| Viewport | Heading | Char Stagger | Enter | - | Opacity: 0→1, Y: 20→0 |

---

## Section 4: Menu Showcase (The Culinary Deck)

### Layout
**Horizontal Drag Slider**
Instead of a static grid, the menu items are presented as a horizontal "deck" of cards that users can drag or scroll through. The active card scales up and becomes fully opaque.

#### Spatial Composition
- **Container**: Full-width viewport, overflow hidden.
- **Cards**: Large, poster-like cards (aspect ratio 3:4) separated by significant whitespace.
- **Typography**: Dish names are massive, cropped by the card edge, fully revealed on hover.

### Content
- **Section Title**: "Signature Dishes"
- **Items**: [Dish Name, Price, Description]

### Images
**Menu Item Image**
- **Resolution:** ~800x1000
- **Aspect Ratio:** 4:5
- **Transparent Background:** No
- **Visual Style:** High-end, editorial food photography
- **Subject:** Plated dish (e.g., Braised Short Ribs)
- **Generation Prompt:** "A high-resolution, close-up photograph of a gourmet dish on a white plate. The dish features a perfectly cooked, golden-brown protein (such as chicken or fish) topped with a glossy, rich sauce, accompanied by roasted vegetables and a garnish of fresh microgreens. The plate is placed on a dark, textured stone surface, with a few scattered salt crystals and a linen napkin partially visible in the background. The lighting is soft and natural, with a warm, inviting tone. The composition is centered, with a shallow depth of field that blurs the background and highlights the details of the food. The overall mood is sophisticated, elegant, and appetizing, evoking a fine dining experience."

### Motion Choreography
- **Drag Interaction**: Physics-based inertia. When released, the slider snaps the nearest card to center.
- **Hover Effect**: The image inside the card zooms (scale 1.0 → 1.1) while the card border glows.
- **Cursor**: Custom cursor becomes a "Drag" indicator when hovering this section.

---

## Section 5: Testimonials (The Voice Stream)

### Layout
**Infinite Marquee**
Testimonials are not static cards but a continuous stream of text flowing horizontally. The layout is clean, monochrome, letting the words take center stage.

#### Spatial Composition
- **Track**: Full width, overflow hidden.
- **Items**: Large quote marks, serif typography, author names in small caps sans-serif.

### Content
- **Quote**: "..."
- **Author**: Name, Title

### Motion Choreography
- **Continuous Flow**: The track moves automatically at 50px/s.
- **Scroll Velocity**: Scrolling down accelerates the marquee movement; scrolling up reverses it.
- **Hover**: Hovering a testimonial pauses the stream and highlights the text (color: Black → Gold).

---

## Section 6: Gallery (The Mosaic Grid)

### Layout
**Masonry with Distortion**
A tight masonry grid where images are not perfectly aligned. They have varying "offset" values.

#### Spatial Composition
- **Grid**: 3-column masonry.
- **Gap**: 0px (seamless).
- **Z-Index**: Images overlap slightly (negative margins).

### Images
**Gallery Image Example**
- **Resolution:** ~1200x1500
- **Aspect Ratio:** 4:5
- **Transparent Background:** No
- **Visual Style:** Close-up, atmospheric food photography
- **Subject:** Hands holding food
- **Generation Prompt:** "A close-up, high-resolution photograph of a person holding a slice of pizza on a white plate. The focus is on the hands and the pizza, with a shallow depth of field blurring the background. The lighting is soft and warm, creating a cozy, inviting atmosphere. The person's hands are natural and relaxed, and the pizza is the main subject, with melted cheese, golden crust, and visible toppings. The background is a softly lit, out-of-focus restaurant or kitchen setting, with warm tones and a homely feel. The overall mood is appetizing, casual, and inviting, emphasizing the enjoyment of food."

### Motion Choreography
- **Scroll Effect**: As the user scrolls, the images in the center of the viewport bulge slightly (vertex shader distortion), creating a "fish-eye" lens effect that corrects itself as they move to the edges.
- **Hover**: Quick RGB-split glitch effect on the hovered image.

---

## Section 7: Contact & Footer (The Final Anchor)

### Layout
**Split Reveal**
The footer is revealed by the previous section "lifting up" (curtain effect). The contact form is minimalist, with only bottom borders for inputs.

### Content
- **Form**: Name, Email, Message
- **Info**: Address, Phone, Socials
- **Copyright**: Legal text

### Motion Choreography
- **Input Interaction**: Clicking an input field causes the label to float up and turn into a placeholder (floating label pattern).
- **Submit Button**: On click, the button morphs into a loading spinner, then a checkmark.
- **Footer Reveal**: The footer is `position: fixed; bottom: 0; z-index: -1`. The preceding section has `margin-bottom: [footer-height]`. As you scroll the last section, the footer is revealed underneath.

---

## Technical Implementation Notes

### Required Libraries
- **Three.js**: For the hero liquid reveal and gallery distortion.
- **GSAP (GreenSock)**: Core animation engine (ScrollTrigger, SplitText, Draggable).
- **Lenis**: For buttery smooth scroll interpolation.
- **Barba.js** (Optional): For fluid page transitions if multi-page.

### Critical Performance Rules
- ✅ **WebGL Canvas**: Use a single full-screen canvas with `pointer-events: none` for overlays to avoid multiple contexts.
- ✅ **Texture Management**: Dispose of textures when sections leave viewport to save VRAM.
- ✅ **Compositor Only**: Animate `transform` and `opacity` exclusively.
- ❌ **No Layout Thrashing**: Read layout metrics once, then write style updates.

### Browser Support
- **Mobile**: Disable WebGL distortion on mobile; fallback to CSS transforms.
- **Reduced Motion**: If `prefers-reduced-motion: reduce` is detected, disable parallax and smooth scroll; switch to simple fades.

---

## Enhancement Rules Verification
- **Hero Impact**: Preserved image, added shader layer for interactivity.
- **Typography**: Playfair Display titles treated with SplitText for dramatic reveals.
- **Layout**: Broken grids (Overlap, Masonry) to avoid boxiness.
- **Assets**: All image prompts and font families kept exactly as origin.
- **Innovation**: Added horizontal drag slider, marquee testimonials, and footer reveal.
