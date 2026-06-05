# HSK Pain Points Bubble Chart Dashboard

An interactive, responsive single-page visual analytics dashboard exploring the core qualitative challenges and pain points of Thai students preparing for the HSK Chinese language exams.

Designed with **glassmorphism**, dynamic glowing transitions, a D3.js-based force simulation, and mobile-responsive layout adapters.

## Core Features

- **D3.js Force Simulation**: Bubbles float dynamically on the screen. Users can grab, toss, and move bubbles around. They auto-align and resolve collisions smoothly.
- **Mathematical Area-Based Scaling**: Bubble sizes are scaled according to the mathematical **area** ($\text{Area} \propto \text{Severity}$), rather than mapping directly to the radius or diameter (which visually distorts differences).
- **Interactive Details Panel**: Clicking a bubble expands it and populates the sidebar with:
  - Severity index indicator gauge.
  - Bulleted list of key student challenges.
  - A responsive quote carousel ("Student Voice") enabling easy navigation between qualitative interviews.
  - Expert solutions and recommendations cards.
- **Sleek Dark Theme**: Implemented via custom CSS variables with radial indigo/blue background glows, translucent backdrop-filters, custom scrollbars, and vibrant neon accents matching the emojis.
- **Interactive Legend**: Bottom dashboard panel lists all 6 categories. Clicking any item highlights and selects the corresponding bubble instantly.

---

## Best Practices Met

1. **Scale by Area**: Map radius $r$ dynamically using `d3.scaleSqrt()`:
   $$r = c \cdot \sqrt{\text{severity}}$$
   This prevents the visual bias where a bubble twice as large in value looks four times larger.
2. **Use Transparency**: Bubbles use semi-transparent radial gradients (`opacity: 0.15` to `0.35` for inner fill, `1.0` for solid border) so overlapping elements are clearly visible.
3. **Limit the Data**: Visualizes exactly 6 pain points, keeping the dashboard clean, readable, and highly focused.
4. **Include a Legend**: Dedicated interactive footer legends translate bubble size scale and categorize color coding.
5. **Avoid Negative Values**: Severity ranges strictly between `11` and `18`.

---

## File Structure

- [index.html](file:///Users/aphchat/selfproject/AI-preneur/index.html): Semantic HTML structure, SEO metadata, CDN inclusions (D3.js).
- [styles.css](file:///Users/aphchat/selfproject/AI-preneur/styles.css): CSS variables, glassmorphic styling, animations, media queries for responsiveness.
- [script.js](file:///Users/aphchat/selfproject/AI-preneur/script.js): Qualitative interview dataset, D3 force layout rendering, dragging behavior, and UI states.

---

## How to Run Locally

You can run the project using a simple static web server (such as Python's HTTP server or Node.js `live-server` or `serve`).

### Option 1: Python Simple HTTP Server

Open your terminal inside this directory and run:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your web browser.

### Option 2: Node.js npx serve

Or run via npm package runner:

```bash
npx serve
```

Then open the displayed local URL in your browser.
