# Website Clone & Design Notes: Outbuildings Dorset → Kanditheemu Inn

**Source URL:** `https://www.outbuildingsdorset.com`  
**Inspection Date:** November 27, 2026  
**Target Brand:** Kanditheemu Inn (Sh. Kanditheemu, Shaviyani Atoll, Maldives)

---

## 1. Typography System

Outbuildings Dorset pairs a clean geometric grotesque uppercase display font with an editorial literary serif for body copy, italics, and navigation drawer items.

| Role | Source Font | Local Equivalent | Size / Line-Height | Styling |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Headline** | `TC Volume Sans Regular` | `Jost` (400/500) | `40px` / `1.3em` | Uppercase, centered, `#F7F6EF` |
| **Section H2 / H3** | `TC Volume Sans Regular` | `Jost` (400/500) | `40px` / `1.4em` | Uppercase, `0em` letter-spacing, `#423D2B` |
| **Pillar Card H6** | `TC Volume Sans Regular` | `Jost` (600) | `24px` / `1.3em` | Uppercase, bold, centered, `#423D2B` |
| **Footer Column H1** | `TC Volume Sans Regular` | `Jost` (500) | `28px` / `1.4em` | Uppercase, `#F7F6EF` |
| **Editorial Body** | `TC Volume Regular` | `Cormorant Garamond` (400/500, italic) | `18px–20px` / `1.6em–1.8em` | Serif with editorial italics (`exceptional`, `The Cart Shed`), `#423D2B` |
| **Experience Drop-Cap** | `TC Volume Regular` | `Cormorant Garamond` | `42px` float-left | First letter of Experience tab paragraphs |
| **Nav & Rectangular CTAs** | `TC Volume Sans Regular` | `Jost` (500) | `14px–16px` | Uppercase, `0.08em` tracking, `0px` radius |
| **Drawer Nav Links** | `TC Volume Regular` | `Cormorant Garamond` | `26px–32px` | Mixed-case serif with chevron accordions |

---

## 2. Color Palette & Surfaces

- **Warm Parchment / Cream (`#F7F6EF`)**: Light hero typography, wordmark, newsletter card, and promo modal surface.
- **Warm Stone / Putty (`#CAC8BE`)**: Primary editorial section canvas (`A PLACE TO BE`, `A PLACE TO RESET...`, `A PLACE TO EXPERIENCE`, `A PLACE TO...`, `EXCURSIONS`, and full-screen Navigation Drawer).
- **Muted Sage / Khaki (`#9D9A8D`)**: Inactive tab headers (`Drink`, `Fun`) and secondary muted band surfaces.
- **Olive / Warm Taupe (`#6A695C`)**: Top header bar (becomes translucent `rgba(106, 105, 92, 0.92)` on upward scroll), seasonal promo band, footer canvas, and `Sign Up` button.
- **Deep Espresso / Olive Charcoal (`#423D2B`)**: Primary dark ink for headings, serif body copy, drawer links, and subtle `1px` dividers.
- **Warm Ochre / Brass (`#C2944F`)**: Primary hero CTA buttons (`BOOK YOUR STAY`, `GETTING HERE`).
- **Pale Sand / Champagne (`#CCB991`)**: Footer CTA buttons (`Book Now`, `Contact Us`).

---

## 3. Motions & Interactions

1. **Scroll-Aware Header**: Scrolls away on downward scroll past `161px`; reveals as a sticky translucent olive bar (`backdrop-filter: blur(8px)`) when scrolling upward.
2. **Hero Slideshow**: Auto-cycles every ~5.5 seconds with smooth crossfade (`opacity` + subtle scale settle) and dark scrim for legibility.
3. **Full-Screen Navigation Drawer**: Opens smoothly from the hamburger button into a 2-column `#CAC8BE` overlay with an illustrated brand emblem on the left and expandable serif accordions on the right.
4. **Horizontal Carousels**: `A PLACE TO RESET...` (rooms) and `EXCURSIONS & EXPERIENCES` slide horizontally via `Previous` / `Next` arrow controls with smooth spring/ease-out transitions.
5. **In-Place Tabbed Showcase (`A PLACE TO EXPERIENCE`)**: Clicking `Food`, `Drink`, or `Fun` swaps the active tab background (`#CAC8BE` active vs `#9D9A8D` inactive) and transitions the drop-cap copy, underlined CTA, and `4:5` portrait photo.
6. **Scroll-Triggered Section Reveals**: Subtle `fadeIn` + `translateY` reveals using `cubic-bezier(0.22, 1, 0.36, 1)` on section entry.
7. **Responsive Mobile Fix**: Unlike the source Wix site (which clips/zooms at `390px`), our implementation uses responsive Tailwind grids and fluid typography so `390x844` stacks cleanly with zero horizontal overflow.

---

## 4. How Images Are Shown

- **Sharp Architectural Corners**: `border-radius: 0px` across every image, card, and button; zero drop shadows.
- **Framing & Aspect Ratios**:
  - **Hero**: Full-bleed landscape (`100vw`, `778px` desktop height), `object-cover` with subtle dark scrim.
  - **Editorial Split (`A PLACE TO BE`)**: 50/50 flush-right photo (`~1:1` ratio, `707px` height) with zero outer padding on the right edge.
  - **Room Slider Cards**: Vertical `3:4` portrait cards with subtle bottom gradient scrim for white room title + single-line `|`-delimited amenity metadata.
  - **Experience Tab Photo**: Vertical `4:5` portrait frame (`431x500` proportion) paired with drop-cap serif copy.
  - **Full-Bleed Lifestyle Break**: Wide `1470x549` horizontal crop window.
  - **3-Column Pillar Cards**: Equal split cards (`image` left + `#CAC8BE` label/link panel right, matching `GATHER / CELEBRATE / EXPLORE`).
  - **Carousel Cards**: Square `1:1` thumbnails in a 4-column desktop grid/slider.

---

## 5. Sitemap Mapping (Outbuildings Dorset → Kanditheemu Inn)

| Outbuildings Route | Kanditheemu Inn Route | Purpose |
| :--- | :--- | :--- |
| `/` | `/` | 8-section editorial homepage + newsletter footer |
| `/our-rooms` | `/our-rooms` | All rooms & shared living spaces overview |
| `/the-byre`, `/the-sty`, etc. | `/rooms/twin`, `/rooms/double`, `/rooms/living-lounge` | Individual room & lounge detail pages |
| `/cartshedbar`, `/the-cart-shed` | `/dining` | Complimentary breakfast, daily meals, free coffee & tea |
| `/onsite-experiences` | `/experiences` | Snorkeling, night fishing, dolphin cruise, diving, watersports |
| `/packages`, `/group-bookings` | `/packages` | Holiday packages, family & group stays |
| `/things-to-do`, `/walking` | `/things-to-do` | Bolikattafulhi surf, Thela Park mangroves, beaches |
| `/getting-here`, `/taxis` | `/getting-here` | MLE → Funadhoo/Kulhudhuffushi flight + speedboat guide & map |
| `/about-us` | `/about-us` | Crow Investment (SP), 2024 story, 4.9★ Google reviews |
| `/book-online` | `/book-online` | Direct booking inquiry & transparent tax breakdown |
| `/contact-us` | `/contact-us` | Verified phone, email, WhatsApp, and location pin |
| `/copy-of-faq-s`, `/cancellation-policy` | `/house-rules` | Local island customs, Bikini Beach, check-in/out & policies |
