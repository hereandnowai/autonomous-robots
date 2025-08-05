
# Autonomous Robots - Fleet Management Dashboard

<p align="center">
  <img src="https://raw.githubusercontent.com/hereandnowai/images/refs/heads/main/logos/HNAI%20Title%20-Teal%20%26%20Golden%20Logo%20-%20DESIGN%203%20-%20Raj-07.png" alt="HERE AND NOW AI Logo" width="400"/>
</p>

<p align="center">
  <em>"designed with passion for innovation"</em>
</p>

---

An advanced UI to deploy, monitor, and manage a fleet of autonomous mobile robots (AMRs) and robotic arms in a manufacturing environment. This application features AI-powered task generation and error diagnostics using the **Google Gemini API**.

## ✨ Key Features

- **Fleet Overview Dashboard**: A comprehensive view of all robots, their current status, and key performance metrics.
- **Real-time Status Monitoring**: Color-coded status indicators for `Active`, `Idle`, `Error`, and `Charging` states.
- **Detailed Robot View**: Click on any robot to open a modal with detailed information, including current task, location, battery level (for AMRs), and error logs.
- **AI-Powered Diagnostics**: If a robot encounters an error, use the integrated "Diagnose with AI" feature to get a clear, actionable diagnosis and recommended steps from the Gemini API.
- **AI-Assisted Task Creation**: Streamline operations by automatically generating concise task descriptions using AI. Simply provide a task name, and let Gemini do the rest.
- **Dynamic Task Assignment**: Create new tasks and assign them to any available robot directly through the UI.
- **Responsive Design**: A clean, modern interface that is fully responsive and accessible on desktops, tablets, and mobile devices.

## 🛠️ Technologies Used

- **Frontend**: [React](https://reactjs.org/), [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **AI**: [Google Gemini API](https://ai.google.dev/) (`@google/genai`)
- **Module Loading**: ES modules via `esm.sh` for a buildless development experience.

## 🚀 Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/autonomous-robot-fleet.git
    cd autonomous-robot-fleet
    ```

2.  **Set up your Environment Variables:**
    The application requires a Google Gemini API key. The application is configured to read this key from `process.env.API_KEY`. For local development, you can create a simple script or use a tool like `vite` or `parcel` that can inject environment variables.

    For a quick start without a build tool, you can temporarily replace `process.env.API_KEY` in `services/geminiService.ts` with your actual API key string.

    ```typescript
    // services/geminiService.ts

    // Replace this:
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

    // With this (for local testing only):
    const ai = new GoogleGenAI({ apiKey: "YOUR_GEMINI_API_KEY" });
    ```

3.  **Launch the application:**
    Since this project uses modern browser features (`importmap`), you don't need a complex build setup. You can use a simple local server to serve the `index.html` file. A popular choice is the `http-server` npm package.

    ```bash
    # Install http-server globally
    npm install -g http-server

    # Serve the project directory
    http-server .
    ```
    Now, open your browser and navigate to the local address provided by the server (e.g., `http://localhost:8080`).

## 🤖 AI Integration (Gemini)

This application leverages the `gemini-2.5-flash` model via the `@google/genai` SDK for two core intelligent features:

1.  **Error Diagnosis (`diagnoseError`)**: When a robot is in an `Error` state, the app sends the error log to the Gemini API with a specialized prompt asking it to act as a robotics engineer. It returns a concise diagnosis and a numbered list of recommended actions.

2.  **Task Description Generation (`generateTaskDescription`)**: In the task creation modal, the AI helps users by generating a clear, single-sentence operational description for a given task name, ensuring consistency and clarity in task logs.

The implementation for these features can be found in `services/geminiService.ts`.

## 📂 Project Structure

```
/
├── components/         # Reusable React components
│   ├── RobotCard.tsx
│   ├── RobotDetailsModal.tsx
│   ├── Spinner.tsx
│   ├── StatCard.tsx
│   ├── StatusBadge.tsx
│   └── TaskCreationModal.tsx
├── services/           # Services for external APIs
│   └── geminiService.ts
├── App.tsx             # Main application component
├── constants.tsx       # Initial data, icons, etc.
├── index.html          # Main HTML entry point
├── index.tsx           # React root renderer
├── metadata.json       # Application metadata
└── types.ts            # TypeScript type definitions
```

## ✒️ Author & Credits

This application was developed by **muni chandra** for **HERE AND NOW AI - Artificial Intelligence Research Institute**.

- **LinkedIn**: [hereandnowai](https://www.linkedin.com/company/hereandnowai/)
- **Website**: [hereandnowai.com](https://hereandnowai.com/)
- **GitHub**: [@hereandnowai](https://github.com/hereandnowai)

---
