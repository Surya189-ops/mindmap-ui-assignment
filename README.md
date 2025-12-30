# Interactive Mindmap Application

An interactive mindmap built with React that visualizes hierarchical data. Click nodes to explore, edit content, and export your work.

## Features

- Interactive node-based visualization with expand/collapse
- Edit node summaries directly in the UI
- Add new nodes dynamically
- Download your mindmap as JSON
- Data-driven - just update the JSON file to change content

## Tech Stack

- **React** with Vite for fast development
- **ReactFlow** for the graph visualization
- **Tailwind CSS** for styling
- **Lucide React** for icons

## Why These Technologies?

I chose ReactFlow because it handles complex graph layouts well and provides built-in zoom/pan controls. Tailwind made styling faster, and the whole thing runs smoothly even with lots of nodes.

## Project Structure
```
src/
├── components/
│   ├── MindMap.jsx           # Main component
│   ├── ControlPanel.jsx      # Top buttons
│   ├── SidePanel.jsx         # Details panel
│   ├── hooks/
│   │   └── useMindmapData.js # State logic
│   └── utils/
│       └── nodeCalculations.js # Layout math
└── data/
    └── mindmapData.json      # Your data here
```

The code is split into smaller pieces - layout calculations in utils, state management in a custom hook, and UI in components. This makes it easier to maintain and test.

## How It Works

The app reads from `mindmapData.json` and calculates where each node should be positioned. When you click a node, it either expands/collapses its children or shows details in the side panel. Everything updates based on the data, so changing the JSON file automatically updates the visualization.

## Setup
```bash
npm install
npm run dev
```

Open `http://localhost:5173` and you're good to go.

## Using the App

- **Click nodes** to expand/collapse or view details
- **Edit button** in the side panel lets you change summaries
- **Add Node** creates a child of the selected node
- **Download** exports your current mindmap as JSON
- **Fit View** centers everything nicely

## Changing the Data

Edit `src/data/mindmapData.json` following this structure:
```json
{
  "id": "unique-id",
  "label": "Node Title",
  "summary": "Details about this topic",
  "color": "#86EFAC",
  "children": []
}
```

## Screenshots & Demo

See the `screenshots/` folder for images of different features. Demo video link: [add your link here]

## What I Learned

This project helped me understand graph algorithms better, especially calculating hierarchical layouts. I also got more comfortable with React hooks and separating business logic from UI components.

---

Built for the Frontend Development Internship assignment.