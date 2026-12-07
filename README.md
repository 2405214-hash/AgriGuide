# 🌱 AgriGuide

**An AI-powered agriculture assistance prototype featuring four independent agents.**

AgriGuide is a prototype designed to provide farmers with accessible agriculture-related assistance through four independent agents. Each agent performs a separate task and can operate without depending on the others.

## 🚀 Features

### 1. PM-KISAN Eligibility Agent
- Accepts relevant eligibility-related information.
- Performs preliminary eligibility screening.
- Displays a screening result.
- Does not provide an official government eligibility decision.

### 2. Farming Advisory Agent
- Accepts crop, problem, and soil condition.
- Provides general farming guidance.
- Offers informational suggestions, not a definitive crop diagnosis.

### 3. Market Price Agent
- Accepts crop and market details.
- Displays sample market price information.
- Uses prototype data, not live mandi prices.

### 4. Crop Detection Agent
- Accepts an uploaded crop image.
- Connects the Spring Boot backend to a Python-based prediction service.
- Uses an experimental deep-learning model.
- Displays the predicted class and confidence score.

**Important:** Crop detection is experimental. Predictions are not verified agricultural diagnoses.

## 🛠️ Tech Stack

**Frontend**
- HTML
- CSS
- JavaScript
- Vite

**Backend**
- Java
- Spring Boot
- Maven

**Machine Learning Service**
- Python
- FastAPI
- TensorFlow / Keras
- Pillow

## 🏗️ Project Structure

AgriGuide/
│
├── src/
│   ├── main/
│   │   ├── java/com/agriguide/agriguide/
│   │   │   ├── controller/
│   │   │   │   ├── CropDetectionController.java
│   │   │   │   ├── FarmingAdvisoryController.java
│   │   │   │   ├── MarketPriceController.java
│   │   │   │   └── PmKisanController.java
│   │   │   └── AgriGuideApplication.java
│   │   └── resources/
│   │       └── application.properties
│   └── test/
│
├── crop-detection-python/
│   ├── main.py
│   └── models/
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── main.js
│       └── style.css
│
├── screenshots/
│   ├── dashboard.jpeg
│   └── agent-workspace.jpeg
│
├── pom.xml
├── mvnw
├── mvnw.cmd
└── README.md


## ⚙️ Setup and Run Locally

### Prerequisites
- Java JDK 25
- Python 3.12
- Node.js and npm
- Maven (or the included Maven wrapper)

### 1. Start the Python Crop Detection Service

Open a terminal in the project root:

cd crop-detection-python
.\venv\Scripts\Activate.ps1
pip install fastapi uvicorn tensorflow pillow python-multipart
uvicorn main:app --reload --port 8000


The model file is expected at:

`crop-detection-python/models/selected_improved_densenet201.keras`

### 2. Start the Spring Boot Backend

Open another terminal in the project root:

.\mvnw.cmd spring-boot:run


The backend runs on port **8086**.

### 3. Start the Frontend

Open another terminal:

cd frontend
npm install
npm run dev


Open the local URL displayed by Vite, usually:

`http://localhost:5173/`

## 🔗 API Endpoints

| Agent | Method | Endpoint |
|---|---|---|
| PM-KISAN Eligibility | POST | `/api/pm-kisan/check` |
| Farming Advisory | POST | `/api/farming-advisory` |
| Market Price | POST | `/api/market-prices` |
| Crop Detection | POST | `/api/crop-detection` |

## 📸 Screenshots

### Dashboard

![AgriGuide Dashboard](screenshots/dashboard.jpeg)

### Agent Workspace

![AgriGuide Agent Workspace](screenshots/agent-workspace.jpeg)

## ⚠️ Limitations

- This is an educational prototype, not a production-ready agricultural platform.
- Market prices are sample values and are not live market data.
- Farming advisory responses are general informational guidance.
- PM-KISAN screening is preliminary and does not replace official verification.
- Crop detection predictions are experimental and require further validation.
- The machine-learning model is not included in the Git repository.

## 🎯 Project Objective

The objective of AgriGuide is to demonstrate how independent software agents, a web interface, a backend API, and a machine-learning service can be combined into an agriculture assistance prototype.
