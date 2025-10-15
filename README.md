# Express.js CRUD API with Mongoose

A well-architected Express.js application with Mongoose for MongoDB operations, following clean architecture principles.

## Project Structure

```
├── config/
│   ├── config.js          # Application configuration
│   └── database.js        # Database connection setup
├── controllers/
│   └── userController.js  # Request handling logic
├── middleware/
│   ├── errorHandler.js    # Global error handling
│   └── validation.js      # Input validation
├── models/
│   └── User.js           # Mongoose schema and model
├── routes/
│   └── userRoutes.js     # API route definitions
├── services/
│   └── userService.js    # Business logic layer
├── app.js                # Express app configuration
├── server.js             # Server startup
└── package.json          # Dependencies and scripts
```

## Architecture Principles

### 1. **Separation of Concerns**
- **Controllers**: Handle HTTP requests/responses
- **Services**: Contain business logic
- **Models**: Define data structure and database operations
- **Routes**: Define API endpoints
- **Middleware**: Handle cross-cutting concerns

### 2. **Clean Architecture Layers**
- **Presentation Layer**: Controllers and Routes
- **Business Logic Layer**: Services
- **Data Access Layer**: Models and Database configuration
- **Infrastructure Layer**: Configuration and Middleware

### 3. **Dependency Injection**
- Services are imported and used in controllers
- Configuration is centralized and injected where needed

## Features

- ✅ **CRUD Operations** for User entity
- ✅ **Input Validation** with custom middleware
- ✅ **Error Handling** with global error handler
- ✅ **Pagination** for list endpoints
- ✅ **Search and Filtering** capabilities
- ✅ **Soft Delete** functionality
- ✅ **Data Sanitization** and validation
- ✅ **Environment Configuration**
- ✅ **Database Connection** with Mongoose
- ✅ **API Documentation** ready structure

## API Endpoints

### Users
- `GET /api/v1/users` - Get all users (with pagination, search, filtering)
- `GET /api/v1/users/stats` - Get user statistics
- `GET /api/v1/users/:id` - Get user by ID
- `POST /api/v1/users` - Create a new user
- `PUT /api/v1/users/:id` - Update user by ID
- `DELETE /api/v1/users/:id` - Delete user (hard delete)
- `PATCH /api/v1/users/:id/deactivate` - Deactivate user (soft delete)

### Health Check
- `GET /health` - Server health check

## Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install additional dependencies:**
   ```bash
   npm install dotenv nodemon
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/tradovate_db
   API_VERSION=v1
   ```

4. **Start MongoDB:**
   Make sure MongoDB is running on your system

5. **Run the application:**
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## Usage Examples

### Create a User
```bash
curl -X POST http://localhost:3000/api/v1/users \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "age": 30
  }'
```

### Get All Users
```bash
curl http://localhost:3000/api/v1/users?page=1&limit=10&search=john
```

### Update a User
```bash
curl -X PUT http://localhost:3000/api/v1/users/USER_ID \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Smith",
    "age": 31
  }'
```

### Get User Statistics
```bash
curl http://localhost:3000/api/v1/users/stats
```

## Development

### Adding New Features

1. **Create Model**: Define schema in `models/`
2. **Create Service**: Implement business logic in `services/`
3. **Create Controller**: Handle HTTP requests in `controllers/`
4. **Create Routes**: Define endpoints in `routes/`
5. **Add Validation**: Create validation middleware if needed
6. **Update App**: Register new routes in `app.js`

### Code Style

- Use ES6+ features
- Follow async/await pattern
- Implement proper error handling
- Add input validation
- Use meaningful variable names
- Add comments for complex logic

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment mode | development |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/tradovate_db |
| `API_VERSION` | API version | v1 |

## Error Handling

The application includes comprehensive error handling:

- **Validation Errors**: Input validation with detailed error messages
- **Database Errors**: Mongoose error handling (duplicate keys, validation, etc.)
- **Custom Errors**: Business logic errors
- **Global Handler**: Centralized error processing
- **Development Mode**: Stack traces in development
- **Production Mode**: Secure error messages in production

## Testing

To add tests to this project:

1. Install testing framework:
   ```bash
   npm install --save-dev jest supertest
   ```

2. Create test files in `tests/` directory
3. Add test script to `package.json`:
   ```json
   "scripts": {
     "test": "jest",
     "test:watch": "jest --watch"
   }
   ```

## Production Deployment

1. Set `NODE_ENV=production`
2. Use environment variables for sensitive data
3. Implement proper logging
4. Add rate limiting
5. Implement authentication/authorization
6. Add API documentation (Swagger)
7. Set up monitoring and health checks
