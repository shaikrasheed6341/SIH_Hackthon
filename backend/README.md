# Aadhaar DBT Backend API

Backend API for the Aadhaar-linked vs DBT-enabled banking awareness platform.

## 🚀 Features

- **Express.js** with TypeScript
- **Prisma ORM** with PostgreSQL
- **JWT Authentication** with role-based access control
- **CORS** enabled for frontend integration
- **Input validation** with express-validator
- **Security middleware** with helmet
- **Request logging** with morgan
- **Environment variables** with dotenv

## 📋 Prerequisites

- Node.js (v16 or higher)
- PostgreSQL database
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   DATABASE_URL="postgresql://username:password@localhost:5432/aadhaar_dbt_db"

   # JWT Configuration
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   JWT_EXPIRES_IN=7d

   # CORS Configuration
   CORS_ORIGIN=http://localhost:3000

   # Prisma Configuration
   PRISMA_LOG_QUERIES=true

   # Security
   BCRYPT_ROUNDS=12
   ```

4. **Set up database**
   ```bash
   # Generate Prisma client
   npm run prisma:generate

   # Run database migrations
   npm run prisma:migrate

   # Seed the database with initial data
   npm run prisma:seed
   ```

## 🚀 Running the Application

### Development
```bash
npm run dev
```

### Production
```bash
npm run build
npm start
```

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Users (Admin only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `PATCH /api/users/:id/role` - Update user role

### FAQs
- `GET /api/faqs` - Get all FAQs
- `GET /api/faqs/:id` - Get FAQ by ID
- `POST /api/faqs` - Create FAQ (Moderator/Admin)
- `PUT /api/faqs/:id` - Update FAQ (Moderator/Admin)
- `DELETE /api/faqs/:id` - Delete FAQ (Admin)
- `GET /api/faqs/categories/list` - Get FAQ categories

### Queries
- `GET /api/queries` - Get all queries (with pagination)
- `GET /api/queries/:id` - Get query by ID
- `POST /api/queries` - Submit query (authenticated)
- `PUT /api/queries/:id/answer` - Answer query (Moderator/Admin)
- `PATCH /api/queries/:id/close` - Close query (Moderator/Admin)
- `GET /api/queries/my/queries` - Get user's own queries

### Banking Information
- `GET /api/banking` - Get all banking information
- `GET /api/banking/:id` - Get banking info by ID
- `POST /api/banking` - Create banking info (Moderator/Admin)
- `PUT /api/banking/:id` - Update banking info (Moderator/Admin)
- `GET /api/banking/type/:type` - Get banking info by type
- `GET /api/banking/comparison/aadhaar-vs-dbt` - Get comparison data

### Health Check
- `GET /health` - Server health check

## 🔐 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 👥 User Roles

- **STUDENT** - Can view FAQs, submit queries, view banking info
- **MODERATOR** - Can manage FAQs, answer queries, manage banking info
- **ADMIN** - Full access to all features

## 🗄️ Database Schema

### Users
- id, email, password, name, role, createdAt, updatedAt

### FAQs
- id, question, answer, category, isActive, createdAt, updatedAt

### Queries
- id, question, answer, userId, status, createdAt, updatedAt

### BankingInfo
- id, title, description, type, features, isActive, createdAt, updatedAt

## 🛠️ Development

### Database Management
```bash
# Open Prisma Studio
npm run prisma:studio

# Generate Prisma client
npm run prisma:generate

# Run migrations
npm run prisma:migrate

# Reset database (development only)
npx prisma migrate reset
```

### TypeScript
```bash
# Build TypeScript
npm run build

# Type checking
npx tsc --noEmit
```

## 🔧 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development |
| DATABASE_URL | PostgreSQL connection string | - |
| JWT_SECRET | JWT signing secret | - |
| JWT_EXPIRES_IN | JWT expiration time | 7d |
| CORS_ORIGIN | Allowed CORS origin | http://localhost:3000 |
| BCRYPT_ROUNDS | Password hashing rounds | 12 |

## 📝 Default Admin Account

After seeding the database, you can login with:
- Email: `admin@aadhaardbt.com`
- Password: `admin123`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the ISC License.
