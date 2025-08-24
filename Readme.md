# Second Brain Application

A full-stack application for managing personal knowledge and content with Node.js backend and React frontend.

## 🏗️ Architecture

- **Frontend**: React + Vite (Port 80/5173)
- **Backend**: Node.js + Express + TypeScript (Port 3000)
- **Database**: MongoDB (Port 27017)

## 🐳 Docker Setup

### Prerequisites
- Docker Desktop installed and running
- Git

### Quick Start

#### 1. Clone and Navigate
```bash
cd "/Users/zoha/Downloads/Second-Brain-main 3"
```

#### 2. Run the Application

**Option A: Using the run script (Recommended)**
```bash
# Development mode (with hot-reload)
./run.sh dev

# Production mode
./run.sh prod

# Stop all containers
./run.sh stop

# Clean everything
./run.sh clean
```

**Option B: Direct Docker Compose commands**
```bash
# Development
docker-compose -f docker-compose.dev.yml up --build

# Production
docker-compose up --build

# Stop
docker-compose down
```

## 🌐 Access Points

### Development Mode
- **Frontend**: http://localhost:5173
- **Backend API**: http://localhost:3000
- **MongoDB**: localhost:27017

### Production Mode
- **Frontend**: http://localhost
- **Backend API**: http://localhost:3000
- **MongoDB**: localhost:27017

## 🔧 Configuration

### Environment Variables
The application uses these environment variables:

**Backend (Server/)**
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 3000)
- `SECRET_KEY`: JWT secret key
- `FRONTEND_ORIGIN`: Allowed CORS origin

**Frontend (App/)**
- API calls are automatically proxied to the backend

### MongoDB Connection
- **Local**: `mongodb://localhost:27017/mydatabase`
- **Docker**: `mongodb://mongodb:27017/mydatabase`

## 📁 Project Structure

```
Second-Brain-main 3/
├── App/                          # React Frontend
│   ├── src/                     # Source code
│   ├── Dockerfile               # Production build
│   ├── Dockerfile.dev           # Development build
│   └── nginx.conf               # Nginx configuration
├── Server/                      # Node.js Backend
│   ├── src/                     # TypeScript source
│   ├── Dockerfile               # Production build
│   └── Dockerfile.dev           # Development build
├── docker-compose.yml           # Production stack
├── docker-compose.dev.yml       # Development stack
├── run.sh                       # Easy run script
└── README.md                    # This file
```

## 🚀 Development Workflow

1. **Start development environment**:
   ```bash
   ./run.sh dev
   ```

2. **Make changes** to your code - they'll automatically reload

3. **Access the app** at http://localhost:5173

4. **Stop when done**:
   ```bash
   ./run.sh stop
   ```

## 🐛 Troubleshooting

### Common Issues

**Port already in use**
```bash
# Check what's using the port
lsof -i :3000
lsof -i :5173
lsof -i :80

# Kill the process or use different ports
```

**MongoDB connection issues**
```bash
# Check if MongoDB container is running
docker ps | grep mongodb

# Check MongoDB logs
docker logs secondbrain-mongodb
```

**Container build issues**
```bash
# Clean and rebuild
./run.sh clean
./run.sh dev
```

### Useful Commands

```bash
# View running containers
docker ps

# View logs
docker logs secondbrain-backend
docker logs secondbrain-frontend
docker logs secondbrain-mongodb

# Access container shell
docker exec -it secondbrain-backend sh
docker exec -it secondbrain-frontend sh

# View resource usage
docker stats
```

## 🔒 Security Notes

- Change `SECRET_KEY` in production
- Use environment variables for sensitive data
- Consider using Docker secrets for production deployments

## 📝 API Endpoints

- `POST /api/v1/signup` - User registration
- `POST /api/v1/signin` - User login
- `GET /api/v1/content` - Get user content
- `POST /api/v1/addcontent` - Add new content
- `DELETE /api/v1/delete/:title` - Delete content
- `GET /api/v1/share/:userId` - Get shared content

## 🤝 Contributing

1. Make changes in development mode
2. Test thoroughly
3. Commit and push changes
4. Create a pull request

## 📄 License

This project is licensed under the MIT License.

# brainlysecondappzoha
# brainlysecondappzoha
# brainlysecondappzoha
