# Volcano Tandoori – Bakery Ovens Website

A bilingual-ready company website for showcasing bakery ovens and managing website content through a dedicated admin dashboard.

The website is designed for product presentation and customer inquiries. It does not include online purchasing or e-commerce functionality.

## Technology Stack

### Frontend
- React
- Vite
- Material UI (MUI)
- Right-to-Left (RTL) Arabic interface

### Backend
- ASP.NET Core 8 Web API
- C#
- Entity Framework Core
- JWT Authentication

### Database
- Microsoft SQL Server

## Project Structure

```text
volcano-tandoori-web/
│
├── frontend/              # React application
│
├── backend/               # ASP.NET Core Web API
│
├── .gitignore
└── README.md
```

## Database Design

The application uses the following main database tables:

| Table | Description |
|---|---|
| Products | Bakery ovens, descriptions, production capacity, fuel type, dimensions, images, visibility, featured status, and display order |
| Admins | Admin accounts with BCrypt-hashed passwords |
| SiteContents | Website content, including About Us, Contact Us, and company information |
| ContactMessages | Customer inquiries submitted through the contact form, optionally linked to a product |

## Main Features

### Public Website
- Display bakery oven products.
- View detailed product information.
- Showcase product images and specifications.
- Display About Us and Contact Us pages.
- Submit customer inquiries through a contact form.
- Arabic RTL user interface.

### Admin Dashboard
Access the dashboard at:

`/admin`

The dashboard provides:

- Add, edit, and delete products.
- Upload and manage product images.
- Manage product visibility and featured products.
- Edit About Us and Contact Us content.
- View and manage customer inquiries.
- Contact customers through phone or WhatsApp.
- Manage administrator accounts.
- Change administrator passwords.

## Getting Started

### Prerequisites

Make sure you have the following installed:

- .NET 8 SDK
- Node.js and npm
- Microsoft SQL Server
- Visual Studio or Visual Studio Code

### 1. Clone the Repository

```bash
git clone <YOUR-SSH-REPOSITORY-URL>
cd volcano-tandoori-web
```

### 2. Configure the Database

Open:

`backend/appsettings.json`

Update the `ConnectionStrings:Default` setting with your SQL Server connection string.

Example:

```json
{
  "ConnectionStrings": {
    "Default": "Server=.;Database=BakeryOvensDb;Trusted_Connection=True;TrustServerCertificate=True"
  }
}
```

The application is configured to create the database tables through Entity Framework Core migrations when the API starts, along with initial seed data.

### 3. Run the Backend

```bash
cd backend
dotnet restore
dotnet run --launch-profile http
```

Backend URL:

`http://localhost:5032`

Swagger API documentation:

`http://localhost:5032/swagger`

### 4. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend URL:

`http://localhost:5173`

Vite is configured to proxy `/api` and `/uploads` requests to the backend at:

`http://localhost:5032`

For production builds, configure the API address using the `VITE_API_URL` environment variable.

## Default Admin Account

The initial administrator credentials are:

- **Username:** `admin`
- **Password:** `Admin@123`

**Security Notice:**
Change the default administrator password and update the `Jwt:Key` setting before deploying the application to a production environment.

## API Endpoints

| Method | Endpoint | Authorization |
|---|---|---|
| GET | `/api/products` | Public |
| GET | `/api/products/{id}` | Public |
| GET | `/api/products/all` | Admin |
| POST | `/api/products` | Admin |
| PUT | `/api/products/{id}` | Admin |
| DELETE | `/api/products/{id}` | Admin |
| GET | `/api/site-content` | Public |
| PUT | `/api/site-content` | Admin |
| POST | `/api/messages` | Public |
| GET | `/api/messages` | Admin |
| PUT | `/api/messages/{id}/read` | Admin |
| DELETE | `/api/messages/{id}` | Admin |
| POST | `/api/auth/login` | Public |
| GET | `/api/admins` | Admin |
| POST | `/api/admins` | Admin |
| DELETE | `/api/admins/{id}` | Admin |
| PUT | `/api/admins/me/password` | Admin |
| POST | `/api/uploads` | Admin |

## Development Notes

- The frontend and backend are maintained as separate applications.
- Entity Framework Core handles database access and migrations.
- JWT authentication protects administrative API endpoints.
- Product images are uploaded through the backend.
- The website focuses on product presentation and customer communication rather than online sales.

## License

All rights reserved. Contact the project owner for licensing and usage permissions.
