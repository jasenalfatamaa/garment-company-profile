# Nusantara Garment - Company Profile & CMS

Nusantara Garment is a premium company profile and Content Management System (CMS) designed for a garment factory. It features a modern, responsive frontend with a built-in admin dashboard for content management.

## 🚀 Features

- **Responsive Landing Page**: High-performance landing page with smooth animations using Framer Motion.
- **Admin Dashboard**: Secure-ready management interface to update site content.
- **Service & Portfolio Management**: Easily showcase factory capabilities and past projects.
- **Interactive UI**: Modern components built with React and Lucide icons.

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, TypeScript, Tailwind CSS.
- **Animations**: Framer Motion.
- **Testing**: Vitest, React Testing Library.
- **Containerization**: Docker, Docker Compose.
- **CI/CD**: GitHub Actions.

## 📦 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Docker & Docker Compose (optional, for containerization)

### Local Development

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd garment-company-profile
   ```

2. **Install dependencies**:
   ```bash
   cd frontend
   npm install
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Running with Docker

You can run the application using Docker Compose:

```bash
docker-compose up --build
```

The application will be available at [http://localhost:3000](http://localhost:3000).

## 🧪 Testing

To run the automated tests:

```bash
cd frontend
npm run test
```

## 🚢 CI/CD

This project uses GitHub Actions for continuous integration. Every push to the `main` branch or a pull request will trigger automated tests and build checks.

## 📄 License

This project is private.
