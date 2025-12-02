# Design Guidelines: Blockchain Document Signing Platform

## Design Approach
**Selected System:** Hybrid approach combining Linear's minimal dashboard aesthetics with Stripe's trust-building design principles and Material Design's data visualization patterns.

**Rationale:** This platform requires professional credibility (blockchain/legal documents), clear data presentation (transaction details, status tracking), and efficient workflows (signing process). The design should inspire trust while maintaining simplicity.

## Core Design Elements

### A. Color Palette

**Primary Colors:**
- Brand Primary: 236 93% 64% (vibrant blue - trust, technology, blockchain)
- Primary Dark: 236 90% 45% (darker blue for dark mode)
- Success: 142 76% 45% (blockchain confirmed)
- Warning: 38 92% 50% (pending signatures)
- Error: 0 84% 60% (failed transactions)

**Neutral Scale:**
- Background Light: 0 0% 98%
- Background Dark: 222 47% 11%
- Surface Light: 0 0% 100%
- Surface Dark: 217 33% 17%
- Text Primary Light: 222 47% 11%
- Text Primary Dark: 210 40% 98%
- Text Secondary: 220 9% 46%
- Border: 220 13% 91% (light) / 217 33% 23% (dark)

### B. Typography

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - headings, UI elements
- Secondary: 'JetBrains Mono' (Google Fonts) - blockchain hashes, transaction IDs

**Hierarchy:**
- H1: 2.5rem, 700 weight, -0.02em tracking
- H2: 2rem, 600 weight, -0.01em tracking
- H3: 1.5rem, 600 weight
- Body: 1rem, 400 weight, 1.6 line-height
- Small: 0.875rem, 500 weight
- Code/Hash: 0.875rem, 400 weight, monospace

### C. Layout System

**Spacing Units:** Consistent use of Tailwind units: 2, 4, 6, 8, 12, 16, 24 (px multipliers)
- Component padding: p-4 to p-6
- Section spacing: py-12 to py-16
- Card gaps: gap-4 to gap-6
- Button padding: px-6 py-3

**Grid System:**
- Dashboard: 2-column layout (sidebar + main content)
- Document cards: 1-3 columns responsive (grid-cols-1 md:grid-cols-2 lg:grid-cols-3)
- Max content width: max-w-7xl

### D. Component Library

**Navigation:**
- Fixed sidebar (250px) with logo, main nav, wallet status
- Collapsed mobile hamburger menu
- Top bar with user avatar and notifications

**Document Cards:**
- White cards with subtle shadow and border
- Status badge (top-right): colored pills with icons
- Document preview thumbnail
- File name, upload date, signer info
- Action buttons: View, Sign, Blockchain Details

**Wallet Connection:**
- Prominent "Connect Wallet" button in header when disconnected
- Connected state: wallet address (truncated) with identicon
- Network indicator badge
- Disconnect option in dropdown

**Signing Interface:**
- Large document preview (left 60%)
- Signing panel (right 40%)
- Tabs for signature methods: Type, Draw, Upload
- Canvas for drawn signatures with clear/redo tools
- Preview of signature before confirmation
- Two-step confirmation: "Create Signature" → "Confirm on Blockchain"

**Dashboard Views:**
- Status overview cards: Total Documents, Signed, Pending, On Blockchain
- Recent activity timeline
- Quick actions panel
- Filter and search bar

**Blockchain Transaction Display:**
- Modal or dedicated page for transaction details
- Monospace font for hashes with copy button
- Transaction status stepper (Pending → Confirming → Confirmed)
- Block explorer link
- Timestamp in readable format + relative time

**Forms:**
- Floating labels on inputs
- Clear validation states (success/error borders and messages)
- Upload dropzone with drag-and-drop
- File type indicators

**Buttons:**
- Primary: filled with brand color
- Secondary: outline style
- Danger: red for delete/cancel
- Sizes: sm, md, lg
- Loading states with spinner

### E. Micro-interactions

**Use Sparingly:**
- Document card hover: subtle lift (transform: translateY(-2px))
- Button hover: slight brightness increase
- Signature canvas: smooth stroke rendering
- Status transitions: fade between states (300ms)
- Loading spinners: on async actions only

## Page-Specific Guidelines

**Landing/Marketing Page:**
- Hero: Full-width with gradient background (blue tones), headline emphasizing security and blockchain verification
- 3-column feature grid: Security, Speed, Transparency
- How It Works: 3-step visual process
- Trust indicators: Blockchain security badge, encryption mention
- CTA: "Start Signing Securely"

**Dashboard:**
- Left sidebar navigation
- Top stats cards (4 columns on desktop)
- Document grid below
- Empty states with illustrations and CTAs

**Upload/Sign Flow:**
- Step indicator at top
- Large dropzone or document viewer
- Clear next/back navigation
- Progress preservation

**Blockchain Confirmation:**
- Full-screen modal with dimmed backdrop
- Transaction visualization (animated pending state)
- Clear success state with confetti or checkmark animation
- Transaction details in expandable section

## Images

**Hero Section:**
- Large hero image: Abstract visualization of digital documents flowing into blockchain nodes, modern 3D illustration style
- Placement: Right side of hero, 50% width on desktop

**Feature Icons:**
- Use Heroicons throughout (shield, document, wallet, clock)

**Document Thumbnails:**
- Auto-generated previews or file type icons

**Empty States:**
- Custom illustrations for: No documents yet, No wallet connected, Transaction pending

This design creates a professional, trustworthy platform that clearly communicates blockchain integration while maintaining an accessible, user-friendly interface.