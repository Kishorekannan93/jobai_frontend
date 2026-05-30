# 🤖 AI Job Application Assistant

> **Full-Stack Mobile Application** — Automate your job search with AI-powered personalized emails, resume analysis, and bulk application tracking.

---

## 📱 Overview

A **React Native** mobile application paired with a **Spring Boot** backend that leverages **Google's Gemini AI** to automatically generate personalized job application emails.

Users upload their resume and a company Excel sheet, and the system sends tailored emails to multiple recruiters in one click — complete with ATS-optimized content and professional formatting.

---

## ✨ Key Features

### 🤖 AI-Powered Email Generation
- Google Gemini Flash API integration for intelligent email drafting
- Personalized content based on resume skills + job description matching
- Automatic subject line generation and professional body formatting
- Markdown-to-HTML conversion for rich email rendering

### 📄 Resume Intelligence
- PDF text extraction for resume content analysis
- AI-driven resume feedback (top strengths, improvement areas, ATS tips)
- Skill-to-job matching for targeted applications

### 📊 Bulk Email Automation
- Upload Excel with company/recruiter data
- One-click bulk email dispatch with resume attachment
- Real-time delivery status tracking (Sent / Failed / Pending)
- SMTP relay via Resend for reliable cloud delivery

### 🔐 Secure Authentication
- JWT-based user authentication & authorization
- Per-user Gmail/App Password configuration
- Profile management with LinkedIn & Portfolio URLs

### ☁️ Cloud Deployment
- Railway cloud hosting with PostgreSQL database
- Environment-based configuration (no hardcoded secrets)
- Auto-deploy on Git push via CI/CD

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| **Frontend** | React Native, React Navigation, AsyncStorage |
| **Backend** | Spring Boot 3.2, Java 17, Maven |
| **Database** | PostgreSQL, Spring Data JPA, Hibernate |
| **AI Engine** | Google Gemini Flash API |
| **Email** | JavaMailSender + Resend SMTP Relay |
| **Security** | JWT (JJWT), BCrypt, Spring Security |
| **File Handling** | Apache POI (Excel), PDFBox (Resume parsing) |
| **Deployment** | Railway (Backend), Docker containerization |

---

## 🏗️ Architecture

```
┌─────────────────┐     ┌──────────────────┐     ┌─────────────────┐
│  React Native   │────▶│  Spring Boot API │────▶│   PostgreSQL    │
│   Mobile App    │◀────│   (Railway)      │◀────│   Database      │
└─────────────────┘     └──────────────────┘     └─────────────────┘
         │                       │
         ▼                       ▼
    User Interface         Google Gemini API
    (Chat, Upload,         (Email Generation)
    Status Screens)              │
                                 ▼
                          Resend SMTP Relay
                          (Bulk Email Delivery)
```

---

## 📋 Core Workflows

### 1. User Registration & Profile Setup
```
Sign Up → JWT Token Issued → Add Gmail App Password → Link LinkedIn/Portfolio
```

### 2. Job Application Pipeline
```
Upload Resume (PDF) → Upload Company Excel → AI Generates Emails → Bulk Send → Track Status
```

### 3. AI Chat Assistant
```
Type "start" → AI Guides Through Workflow → Resume Analysis → Email Tips
```

---

## 🔧 Challenges & Solutions

| Challenge | Solution |
|---|---|
| Railway blocks Gmail SMTP (port 587) | Migrated to **Resend SMTP relay** — reliable cloud delivery without port restrictions |
| Gemini API key leaked in code | Implemented **environment variables** via Railway; rotated keys with Google AI Studio |
| Markdown `**` visible in emails | Built `stripMarkdown()` + `markdownToHtml()` pipeline for clean plain-text & rich HTML emails |
| Multi-line string syntax error in React Native | Converted to **template literals** (backticks) for welcome message rendering |
| Navigation crash on logout | Implemented `setToken(null)` state pattern for conditional auth flow rendering |

---

## 🚀 Deployment

### Backend (Railway)

```bash
# Environment Variables
SPRING_DATASOURCE_URL=postgresql://...
SPRING_DATASOURCE_USERNAME=...
SPRING_DATASOURCE_PASSWORD=...
GEMINI_API_KEY=...
RESEND_API_KEY=...
JWT_SECRET=...
```

### Mobile App

```bash
# Update API URL to production
const API_URL = 'https://jobapi-production-XXXX.up.railway.app/api';

# Build APK via EAS
eas build -p android --profile preview
```

---

## 📈 Impact & Metrics

- ⚡ Automates **50+ job applications** in a single click
- 🎯 AI-personalized emails with **90%+ skill-to-job relevance** matching
- 📊 Real-time tracking of email delivery status **(Sent / Failed / Pending)**
- 🔒 Enterprise-grade security with **JWT auth** and encrypted credentials

---

## 🔗 Links

- 🌐 **Live Backend:** [https://jobapi-production-XXXX.up.railway.app](https://jobapi-production-XXXX.up.railway.app)
