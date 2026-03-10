# JoySeeker

JoySeeker is a cross-platform mobile application for discovering live events and meetups. The application allows users to search for events, view event details, and explore activities happening around them.

The app is built using **React Native and Expo**, enabling deployment across **iOS, Android, and web platforms** from a single codebase.

This project was developed as the **final project for the MSc in Software Development at the University of Glasgow**.

---

## Features

* Search for live events and meetups
* View detailed event information including description, location, and time
* Cross-platform support (iOS, Android, Web)
* Responsive mobile user interface
* Integration with external event data APIs
* Location-aware event discovery

---

## Tech Stack

**Frontend**

* JavaScript
* React Native
* Expo

**State Management**

* Redux Toolkit

**Navigation**

* React Navigation

**APIs**

* Data Thistle API (event data)

**Other Libraries**

* Apisauce / Axios
* Expo Location
* React Native Maps
* Firebase

---

## Architecture Overview

JoySeeker follows a modular React Native architecture with separate layers for:

* **API services** – communication with the Data Thistle API
* **Redux state management** – application state and data flow
* **Navigation structure** – screen routing and UI flow
* **UI components** – reusable mobile interface elements

The application consumes event data from the Data Thistle API and presents it through a mobile-friendly interface designed for quick event discovery.

---

## Installation

Clone the repository:

```bash
git clone https://github.com/modonnell96/joyseeker.git
cd joyseeker
```

Install dependencies:

```bash
npm install
```

---

## Environment Variables

Create a `.env` file in the root directory and add your API key:

```env
EXPO_PUBLIC_API_KEY=your_datathistle_api_key
```

Environment variables are not committed to the repository.

---

## Running the Application

Start the Expo development server:

```bash
npm start
```

Run on Android:

```bash
npm run android
```

Run on iOS:

```bash
npm run ios
```

Run on web:

```bash
npm run web
```

---

## Project Motivation

The goal of this project was to explore the design and development of a cross-platform mobile application that enables users to easily discover local events and meetups.

The project focuses on:

* mobile user experience
* API integration
* cross-platform development
* scalable application structure using modern React Native tools

---

## Author

Mhairi O'Donnell

MSc Software Development
University of Glasgow

---

## License

This project is provided for **academic and portfolio purposes**.
