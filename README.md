# Ntlemo Durksie | Portfolio & Technical Showcase

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white)
![AI/ML](https://img.shields.io/badge/AI%20%26%20ML-FF6F00?style=for-the-badge&logo=google-cloud&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)

> **Role:** Junior Software Developer & Aspiring AI/ML Engineer  
> **Location:** Tembisa, Gauteng  
> **Focus:** Scalable Backend Systems, Enterprise Java, & Intelligent AI Integrations.

---

## 🚀 Getting Started (Local Setup)

Follow these instructions to run the portfolio locally on your machine.

### 1. Prerequisites
Ensure you have the following installed:
*   **Node.js** (v18.0.0 or higher recommended)
*   **npm** (Node Package Manager)
*   **Git**

### 2. Installation
Clone the repository and install the dependencies:

```bash
# Clone the repository
git clone https://github.com/durksie/portfolio.git

# Navigate into the project directory
cd portfolio

# Install dependencies
npm install
```

### 3. 🔑 Environment Configuration (Crucial Step)
This portfolio uses a custom **AI Chatbot** powered by the **Google Gemini API**. To make it work, you must configure your API key.

1.  **Get an API Key:**
    *   Visit [Google AI Studio](https://aistudio.google.com/).
    *   Click "Get API Key" and create a new key.

2.  **Create the Environment File:**
    *   In the **root** of your project folder, create a new file named `.env`.

3.  **Add your Key:**
    *   Open `.env` and add the following line (replace `YOUR_KEY` with the actual key):

```env
API_KEY=AIzaSyD_YOUR_ACTUAL_API_KEY_HERE
```

> **Note:** The application uses `process.env.API_KEY` to authenticate requests. Ensure your bundler (Vite/Webpack) is configured to expose this variable, or the chatbot will not function.

### 4. Running the App
Start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the port shown in your terminal).

---

## 🛠️ Tech Stack

*   **Frontend:** React 19, TypeScript, Tailwind CSS
*   **AI Integration:** Google Gemini API (via `@google/genai` SDK)
*   **Icons:** Lucide React
*   **Animations:** Custom CSS & Intersection Observer

---

## 📚 Portfolio Documentation & Strategy

Below are the strategic documents and presentation notes used for career showcasing.

<details>
<summary><strong>🎤 Click to expand: 10-Minute Showcase Presentation Script</strong></summary>

### ⏱️ Section 1: Personal Introduction & Technical Background (0:00 - 2:00)
**Speaker Notes:**
"Good morning/afternoon. My name is **Ntlemo Durksie**, and I am a Junior Software Developer with a passion for bridging the gap between robust enterprise software and emerging Artificial Intelligence."

"I am currently accelerating my career through the **CAPACITI x FNB** program, where I am honing my skills in enterprise Java development. My technical foundation is built on a strong academic record, holding a **Postgraduate Diploma, Advanced Diploma, and National Diploma in IT**, all achieved **Cum Laude** from the Vaal University of Technology."

### ⏱️ Section 2: Project Highlights (2:00 - 6:00)
#### Project A: Modern Fintech Dashboard
**Context:** "First, on the enterprise side, I built a Modern Fintech Dashboard to solve code duplication in banking portals."
**Architecture:** "Implemented a **Monorepo architecture** and a strict **Service-Repository pattern** in Node.js to decouple business logic."

#### Project B: SentimentSphere (AI)
**Context:** "On the AI side, I developed SentimentSphere, a real-time sentiment analysis tool."
**Solution:** "I deployed a fine-tuned **DistilBERT transformer model** via a Python Flask API, building a custom preprocessing pipeline to handle South African slang."

### ⏱️ Section 3: Capstone Demonstration (6:00 - 9:00)
**Context:** "My Capstone, **Mzansi Market AI**, helps local artisans reach global markets."
**Key Features:**
1.  **Vision AI:** Auto-generates titles/tags from photos.
2.  **RAG Chatbot:** Uses Redis vector DB for cultural context.

### ⏱️ Section 4: Future Plans (9:00 - 10:00)
"My roadmap: Deepening expertise in **Spring Boot Microservices**, obtaining **Cloud Certifications (AWS/Azure)**, and aiming for **MLOps** specialization."
</details>

<details>
<summary><strong>📄 Click to expand: Job Application Strategy</strong></summary>

### 1. Career Target Roles
*   **Primary:** Junior Java Developer / Backend Software Engineer.
*   **Niche:** "AI-Enabled Full-Stack Developer".

### 2. Personal Value Proposition
*   **The "Hybrid" Advantage:** Bridging Data Science (Python) and Engineering (Java/Spring).
*   **Differentiation:** Cum Laude academic rigor + Modern Tech Stack (RAG, Vector DBs).

### 3. 90-Day Action Plan
*   **Phase 1:** Polish Portfolio & Apply to 5 roles/week.
*   **Phase 2:** Complete Spring Boot Microservices project & attend meetups.
*   **Phase 3:** Mock interviews & Cloud Certification.
</details>

---

## 📫 Contact

*   **Email:** durksie1@gmail.com
*   **LinkedIn:** [Ntlemo Durksie](https://www.linkedin.com/in/durksie-ntlemo-29782426b/)
*   **GitHub:** [durksie](https://github.com/durksie)
