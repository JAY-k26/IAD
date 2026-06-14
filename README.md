# Insider Threat Detection & Data Access Audit System

## Problem Statement

Detect abnormal data access behavior and insider threats from enterprise access logs before sensitive information is misused or exfiltrated.

## Team Approach

We implemented **Option B: Statistical Anomaly Detection**.

The system learns normal user behavior patterns and identifies suspicious deviations based on:

* Access Time
* Resource Accessed
* User Actions
* Access Frequency
* Data Sensitivity

## Solution Architecture

Data Access Logs
↓
Baseline Builder
↓
Anomaly Detection
↓
Risk Scoring Engine
↓
Alert Generation
↓
Dashboard & Investigation Center

## Features

### Log Ingestion

* Processes enterprise access logs from CSV files.

### User Baseline Profiling

Builds normal behavior profiles for each user:

* Typical Action
* Typical Resource
* Typical Access Time
* Access Frequency

### Anomaly Detection

Detects:

* Unusual Actions
* Unusual Resource Access
* Unusual Access Timing

### Risk Scoring

Risk score is calculated using:

* High Sensitivity Data Access
* Data Export Operations
* Time Anomalies
* Resource Anomalies
* Action Anomalies

### Alert Generation

Creates alerts with:

* Risk Score
* Severity Level
* Investigation Reason

### Dashboard

Displays:

* Total Alerts
* Critical Alerts
* High Alerts
* Medium Alerts
* Severity Distribution

### Investigation Center

Provides:

* Alert Details
* Risk Visualization
* Recommended Actions
* Analyst Notes

### User Analytics

Shows:

* User ID
* Total Alerts
* Highest Risk Score
* Current Risk Level

### Trend Analysis

Visualizes:

* Daily Alert Trends
* Security Activity Monitoring

## Technology Stack

### Frontend

* React
* Vite
* Axios
* Recharts

### Backend

* Node.js
* Express.js

### Machine Learning / Analytics

* Python
* Pandas
* NumPy
* Scikit-Learn

## Project Structure

insider-threat-detector/

├── frontend/

├── backend/

├── ml-engine/

├── datasets/

├── README.md

└── .gitignore

## How to Run

### Backend

```bash
cd backend
npm install
node server.js
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### ML Engine

```bash
cd ml-engine

python load_data.py
python baseline_builder.py
python anomaly_detection.py
python risk_scoring.py
python generate_alerts.py
```

## Future Enhancements

* HR Context Enrichment
* Vacation & Job Change Awareness
* Real-Time Streaming Detection
* DLP Integration
* Advanced Machine Learning Models

## Outcome

The system automatically identifies suspicious access behavior, prioritizes threats through risk scoring, and provides investigation-ready insights through an interactive security dashboard.
