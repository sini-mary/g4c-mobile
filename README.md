G4C Mobile – Smart Farming & IoT Monitoring Platform

An IoT-powered smart farming platform connecting environmental sensors, backend services and a mobile application.

"GitHub Repository" (https://github.com/sini-mary/g4c-mobile)

About the Project

G4C (Growth4Change) is a smart farming initiative focused on using technology to improve agricultural monitoring and farm management.

G4C Mobile is the software component of the project. It connects physical environmental sensors to a mobile application, allowing users to monitor greenhouse conditions and access recorded sensor readings.

The platform is being developed with an architecture that can support multiple farms and connected monitoring devices.

Project status: Active development / Prototype.

The Problem

Farmers need access to reliable environmental information to understand changing conditions within their growing environments.

Manual monitoring can make it difficult to maintain consistent records and review environmental changes over time.

G4C aims to bridge this gap through connected sensors, automated data collection and accessible mobile monitoring.

The Solution

The platform combines hardware, a Python-based gateway, backend services and a React Native mobile application.

Environmental readings collected by Arduino-connected sensors are transmitted through the gateway to a Django backend, where they can be stored and retrieved by the mobile application.

System Architecture

flowchart TD
    A[Arduino Uno] --> B[DHT22 Sensors]
    B --> C[Python Gateway]
    C --> D[Django REST API]
    D --> E[Database]
    E --> F[React Native Mobile App]
    F --> G[Farmer Dashboard]

Key Features

- Environmental temperature monitoring.
- Relative humidity monitoring.
- Sensor data transmission through a Python gateway.
- Backend API integration.
- Current sensor readings.
- Historical sensor data retrieval.
- Mobile dashboard for presenting environmental information.
- Support for identifying connected monitoring devices.

Only consider features complete where they are actually implemented and tested.

Technology Stack

Component| Technology
Mobile application| React Native
Mobile framework| Expo
Backend| Python, Django
API| Django REST Framework
Hardware| Arduino Uno
Environmental sensors| DHT22
Gateway| Python
Database| [Insert actual database]
Version control| Git, GitHub

My Role & Contributions

I work on the development and integration of the G4C software platform, with a focus on mobile application development.

My contributions include:

- Developing the React Native mobile application.
- Building and integrating Django backend functionality.
- Developing the Python gateway for communication with Arduino hardware.
- Integrating sensor readings into the backend.
- Connecting mobile application screens to REST API endpoints.
- Working on current and historical sensor data presentation.
- Troubleshooting communication and data integration challenges.

Engineering Challenges

1. Hardware-to-software communication

Connecting physical sensors to a software application required a communication layer between Arduino hardware and the backend.

A Python gateway was used to read serial data from the Arduino and transmit the readings to the backend.

2. Sensor data integration

The platform needs to collect, store and retrieve environmental readings consistently.

This involves coordinating data transmission, backend processing and mobile API requests.

3. Sensor calibration

Different measuring instruments can report measurements using different scales and levels of precision.

Calibration and validation are ongoing activities to establish reliable relationships between sensor readings and reference measurements.

Development Status

G4C Mobile is currently under active development.

The prototype includes work on hardware communication, backend integration and mobile monitoring.

Further development includes:

- Sensor calibration and validation.
- Expanding multi-device and multi-farm support.
- Improving data visualization.
- Strengthening system reliability.
- Expanding farm management functionality.

Getting Started

Prerequisites

Check the project configuration for the exact versions and requirements.

Expected development tools include:

- Node.js
- Python
- Git
- Expo development tools
- Arduino IDE (for hardware development)

Installation

Clone the repository:

git clone https://github.com/sini-mary/g4c-mobile.git
cd g4c-mobile

Install dependencies according to the mobile application's package configuration.

Set up the Python backend and gateway using their respective requirements and configuration files.

Configure the backend connection details and hardware serial port for your environment.

Important: Refer to the individual application, backend and gateway setup instructions for exact commands.

Repository Structure

This repository contains the mobile application and related system components.

Refer to the actual directory structure for the mobile application, backend and gateway locations.

Future Improvements

- Multi-farm management.
- Expanded sensor integrations.
- Improved historical data visualization.
- More comprehensive farm management tools.
- Enhanced device management.
- Improved monitoring and reporting.

Project Links

- GitHub: https://github.com/sini-mary/g4c-mobile
- Portfolio: https://updated-portfolio-mauve-ten.vercel.app/

Author

Mary Snaida

Software Engineer | Mobile Development | Backend Integration | IoT

Nairobi, Kenya

"LinkedIn" (YOUR_LINKEDIN_URL)

"Portfolio" (https://updated-portfolio-mauve-ten.vercel.app/)

---

G4C – Growth4Change. Building technology for smarter and more accessible agricultural monitoring.
