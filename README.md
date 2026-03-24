# 🧠 Unrestricted AI Interface (LM Studio)

This project is a React-based interface connected to a local LLM model running via LM Studio.

It allows users to interact with an **uncensored AI model** capable of generating unrestricted responses.

⚠️ This project is intended strictly for **educational and research purposes only**.

---

## 🚀 Features

* 🔗 Connects to local LLM via LM Studio
* 💬 Chat interface for AI interaction
* ⚡ Fast local inference (no API needed)
* 🧠 Supports uncensored/open models

---

## 🛠️ Tech Stack

* React (Frontend)
* JavaScript
* LM Studio (Local LLM runtime)

---

## 📂 Project Structure

```bash
Aeris_With_Video_Full/
│── public/
│── src/
│── server/        # Backend (if used)
│── package.json
│── README.md
```

---

## ⚙️ Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

---

### 2. Start React App

```bash
npm start
```

---

### 3. Setup LM Studio

* Download LM Studio
* Load any supported model (uncensored model optional)
* Start local server (usually runs on port 1234)

---

### 4. Connect App to LLM

Make sure your frontend or backend is calling:

```bash
http://localhost:1234/v1/chat/completions
```

---

## ⚠️ Disclaimer

This project uses uncensored AI models which may generate unrestricted content.

* This is for **educational purposes only**
* Do NOT use for illegal or harmful activities
* The developer is not responsible for misuse

---

## 🎯 Future Improvements

* Better UI/UX
* Chat history
* Model selection
* Deployment

---

## 📜 License

Open-source for learning and experimentation.
