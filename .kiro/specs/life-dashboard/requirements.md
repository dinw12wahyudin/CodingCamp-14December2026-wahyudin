# Requirements: To-Do List Life Dashboard

## Technical Constraints
- **TC-1: Technology Stack**
  - HTML for structure
  - CSS for styling
  - Vanilla JavaScript (no frameworks like React, Vue, etc.)
  - No backend server required
- **TC-2: Data Storage**
  - Use browser Local Storage API
  - All data stored client-side only
- **TC-3: Browser Compatibility**
  - Must work in modern browsers (Chrome, Firefox, Edge, Safari)
  - Can be used as standalone web app or browser extension

## Non-Functional Requirements
- **NFR-1: Simplicity**
  - Clean, minimal interface
  - Easy to understand and use
  - No complex setup or test setup required
- **NFR-2: Performance**
  - Fast load time and responsive UI interactions
  - No noticeable lag when updating data
- **NFR-3: Visual Design**
  - User-friendly aesthetic, clear visual hierarchy, and readable typography

## Required Features (MVP)
1. **Greeting:** Display real-time clock, current date, and time-based greeting.
2. **Focus Timer:** 25-minute countdown timer with Start, Stop, and Reset controls.
3. **To-Do List:** Add, edit, mark as done, delete tasks, and persist data in Local Storage.
4. **Quick Links:** Add and remove favorite website shortcuts saved in Local Storage.

## Selected Challenges (3 of 5)
1. **Light / Dark Mode:** Theme switcher persisted in Local Storage.
2. **Custom Name in Greeting:** Editable user name displayed alongside the greeting.
3. **Prevent Duplicate Tasks:** Case-insensitive validation to block duplicate task entries.
