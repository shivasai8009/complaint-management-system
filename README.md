# 🛡️ Complaint Management System (CMS)

[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-brightgreen)](https://spring.io/projects/spring-boot)
[![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)](https://www.mysql.com/)
[![Java](https://img.shields.io/badge/Java-17-orange)](https://www.oracle.com/java/)

A modern, secure, and efficient web-based platform designed to streamline the process of raising, tracking, and resolving complaints. Built with a robust Spring Boot backend and a dynamic frontend.

---

## ✨ Key Features

- **🔐 Secure Authentication:** Role-based access control for Customers, Solvers, and Admins.
- **📝 Complaint Lifecycle:** Easily raise complaints, attach details, and track status in real-time.
- **🎯 Task Assignment:** Admins can intelligently assign complaints to specialized solvers.
- **📊 Interactive Dashboard:** Visual overview of complaint statistics and resolution progress.
- **🚀 Responsive UI:** Optimized for both desktop and mobile experiences.

---

## 🛠️ Tech Stack

- **Backend:** Java 17+, Spring Boot, Spring Security, Spring Data JPA
- **Frontend:** HTML5, CSS3 (Modern Glassmorphism), JavaScript, Bootstrap 5
- **Database:** MySQL
- **Build Tool:** Maven

---

## 🚀 Getting Started

### Prerequisites
- JDK 17 or higher
- MySQL Server
- Maven (or use the included wrapper)

### Installation & Setup

1. **Clone the Repository:**
   ```bash
   git clone https://github.com/shivasai8009/complaint-management-system.git
   cd complaint-management-system
   ```

2. **Database Setup:**
   - Create a database named `complaintmgnt` in your MySQL instance.

3. **Configure Environment:**
   - Copy the example properties file:
     ```bash
     cp src/main/resources/application.properties.example src/main/resources/application.properties
     ```
   - Edit `src/main/resources/application.properties` and update your database credentials:
     ```properties
     spring.datasource.username=your_username
     spring.datasource.password=your_password
     ```

4. **Run the Application:**
   ```bash
   ./mvnw spring-boot:run
   ```
   The app will be available at `http://localhost:8081`.

---

## 🛡️ Security Note

To protect sensitive information, the `application.properties` file containing database credentials is **ignored by Git**. Always use the `application.properties.example` as a template when setting up the project in a new environment.

---

## 📸 Screenshots

*(Add your screenshots to the `/screenshots` directory to display them here!)*

---

## 👨‍💻 Author

**Shivasai** - [GitHub Profile](https://github.com/shivasai8009)
