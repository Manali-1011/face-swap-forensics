# TRACE X – AI-Based Face Swap Detection and Secure Blockchain Authentication

TRACE X is a digital forensics project designed to identify potential face-swapped and manipulated videos using deep-learning techniques and verify digital evidence integrity using SHA-256 hashing and blockchain technology.

The system aims to combine AI-based video analysis with secure evidence verification to help determine whether a digital file has been modified after its original registration.

## Project Overview

With the increasing availability of deepfake and face-swapping technologies, manipulated digital media has become a growing challenge in digital forensics.

TRACE X aims to address this problem through two major processes:

1. **Face Swap Detection:** Analyze uploaded videos using deep-learning techniques to identify potential facial manipulations.
2. **Evidence Authentication:** Generate a SHA-256 hash of a digital file and use blockchain-based records to verify whether the file has been altered.

The project provides a web-based interface for video analysis, evidence verification, and viewing analysis information.

## Key Features

### Currently Implemented

- **Dashboard:** A centralized interface for accessing the project's main features.
- **Video Analysis Interface:** Allows users to select and preview video files before analysis.
- **Evidence Verification:** Generates SHA-256 hashes of uploaded files using the browser's Web Crypto API.
- **Hash Comparison:** Compares a generated hash with a reference hash to identify whether the file matches the reference.
- **Responsive UI:** Provides a user-friendly interface across different screen sizes.
- **Navigation:** Separate sections for dashboard, video analysis, and evidence verification.

### Planned Features

- Deep-learning model integration for face-swap detection.
- Video frame extraction and preprocessing using OpenCV.
- Facial manipulation analysis and detection results.
- Backend API for processing uploaded videos.
- Blockchain integration for storing and verifying evidence hashes.
- Secure evidence registration and verification.
- Detailed analysis reports.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js | Frontend framework |
| React.js | UI development |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive design |
| shadcn/ui | Reusable UI components |
| Lucide React | Icons |
| Recharts | Data visualization |
| Web Crypto API | SHA-256 hash generation |
| OpenCV (Planned) | Video frame extraction and preprocessing |
| Deep Learning (Planned) | Face-swap detection |
| Blockchain (Planned) | Evidence hash registration and verification |

## System Workflow

The proposed system follows two main workflows.

### 1. Face Swap Detection

1. User uploads a video.
2. The backend receives the uploaded video.
3. OpenCV extracts frames from the video.
4. Extracted frames are processed by the deep-learning model.
5. The model analyzes facial features and potential manipulation.
6. Analysis results are presented to the user.

### 2. Evidence Authentication

1. User uploads a digital evidence file.
2. The system generates its SHA-256 hash.
3. The hash is registered on the blockchain.
4. During verification, the uploaded file is hashed again.
5. The newly generated hash is compared with the registered hash.
6. A matching hash indicates that the file matches the registered version; a mismatch indicates that the file has changed.

**Note:** Hash verification establishes file integrity relative to a previously registered record. It does not independently establish that the original file was authentic.

## Project Structure

```text
face-swap-forensics/
│
├── public/
│
├── src/
│   ├── app/
│   │   ├── analyze/
│   │   │   └── page.jsx
│   │   │
│   │   ├── verify/
│   │   │   └── page.jsx
│   │   │
│   │   ├── globals.css
│   │   ├── layout.js
│   │   └── page.js
│   │
│   ├── components/
│   │   ├── ui/
│   │   └── app-shell.jsx
│   │
│   └── lib/
│       └── utils.js
│
├── components.json
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Manali-1011/face-swap-forensics.git
```

### 2. Navigate to the Project Directory

```bash
cd face-swap-forensics
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Start the Development Server

```bash
npm run dev
```

### 5. Open in Browser

Visit:

```text
http://localhost:3000
```

## Current Development Status

| Module | Status |
|---|---|
| Frontend Dashboard | Implemented |
| Video Analysis UI | Implemented |
| Video Upload and Preview | Implemented |
| SHA-256 Hash Generation | Implemented |
| Reference Hash Comparison | Implemented |
| Backend Integration | Planned |
| OpenCV Video Processing | Planned |
| Deep-Learning Model | Planned |
| Blockchain Integration | Planned |

## Future Enhancements

- Train and integrate a deep-learning model for improved face-swap detection.
- Implement video preprocessing and frame extraction.
- Develop backend services for video analysis.
- Integrate smart contracts for secure evidence registration.
- Store and retrieve evidence verification records.
- Generate downloadable forensic analysis reports.
- Improve system security and performance.

## Project Objective

The primary objective of TRACE X is to develop a digital forensics system that combines face-swap detection and blockchain-based evidence authentication.

By integrating deep-learning techniques with cryptographic hashing and blockchain technology, the proposed system aims to support the identification of manipulated media and the verification of digital evidence integrity.

---

**Project:** TRACE X – AI-Based Face Swap Detection and Secure Blockchain Authentication System

**Domain:** Artificial Intelligence, Deep Learning, Blockchain Technology and Digital Forensics

**Repository:** [GitHub – face-swap-forensics](https://github.com/Manali-1011/face-swap-forensics)
