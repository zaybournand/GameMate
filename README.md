# GameMate: A Full-Stack Gamer Matchmaking API

![GameMate Logo](https://placehold.co/600x150/0f172a/94a3b8?text=GameMate)

## 🎮 Project Overview

**GameMate** is a full-stack application designed to help gamers find compatible friends and teammates. Built with a robust **Java Spring Boot backend** and a modern **Next.js frontend**, it functions like a "Tinder for gaming," connecting users based on shared interests, playstyles, and availability.

This project showcases a deep understanding of full-stack architecture, including API design, secure authentication, and complex data modeling.

## ✨ Core Features

- **Secure User Authentication:** Users can register and log in via a secure system using **JWT (JSON Web Tokens)** for stateless authentication and **Bcrypt** for password encryption.
- **Weighted Matchmaking Algorithm:** The backend calculates a compatibility score between users by assigning points for criteria such as shared games, matching playstyles, and overlapping availability.
- **Swipe-Style Interaction:** Users can "like" or "dislike" potential matches. A mutual "like" results in a match.
- **Private Messaging System:** Matched users can engage in a private chat, with messages stored and retrieved from the database.
- **Dynamic Frontend:** A responsive user interface built with **React and Next.js** allows users to manage their profiles, browse matches, and chat in real time.

## ⚙️ Technical Stack

### Backend

- **Language:** Java
- **Framework:** Spring Boot
- **Database:** PostgreSQL
- **Security:** Spring Security, JWT, Bcrypt
- **Build Tool:** Maven

### Frontend

- **Framework:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API Client:** Axios

## 🚀 Getting Started

To run this project locally, you will need to set up both the backend and the frontend.

### Prerequisites

- Java Development Kit (JDK) 17+
- Node.js and npm
- PostgreSQL database
- Maven

### Backend Setup

1.  **Clone the repository:**
    `git clone https://github.com/your-username/game-mate.git`
2.  **Navigate to the backend directory:**
    `cd game-mate/matchmaking`
3.  **Configure `application.properties`:**
    Set up your database connection in `src/main/resources/application.properties`.
4.  **Run the application:**
    `mvn spring-boot:run`

### Frontend Setup

1.  **Navigate to the frontend directory:**
    `cd game-mate/gamemate-frontend`
2.  **Install dependencies:**
    `npm install`
3.  **Run the application:**
    `npm run dev`

Your application will be available at `http://localhost:3000` and will communicate with the backend at `http://localhost:8080`.
