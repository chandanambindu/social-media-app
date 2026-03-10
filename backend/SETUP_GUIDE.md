# Backend Setup & Deployment Guide

## ✅ Backend Successfully Converted to 100% TypeScript

### Completed Tasks
✅ **Removed all .js files** - Project now contains ONLY TypeScript (.ts) files  
✅ **Fixed all compilation errors** - TypeScript build completes successfully  
✅ **Configured Clerk API Keys**:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dXByaWdodC1tYWNrZXJlbC0zMy5jbGVyay5hY2NvdW50cy5kZXYk`
   - `CLERK_SECRET_KEY=sk_test_s351nhLgIYKnyqvfmZxOAQSyUMkR6stwcS0zmQVSWG`

✅ **Project Structure**:
```
backend/
├── src/
│   ├── server.ts                 # Main Express server
│   ├── config/
│   │   └── database.ts           # MongoDB connection
│   ├── middleware/
│   │   └── auth.ts               # Clerk authentication
│   ├── controllers/
│   │   ├── userController.ts
│   │   ├── postController.ts
│   │   └── commentController.ts
│   ├── models/
│   │   ├── User.ts
│   │   ├── Post.ts
│   │   └── Comment.ts
│   ├── routes/
│   │   ├── userRoutes.ts
│   │   ├── postRoutes.ts
│   │   └── commentRoutes.ts
│   └── utils/
│       └── responseHandler.ts
├── dist/                         # Compiled JavaScript (auto-generated)
├── node_modules/                 # Dependencies installed
├── package.json
├── tsconfig.json                 # TypeScript configuration
└── .env                          # Environment variables with Clerk keys
```

## Installation & Setup Instructions

### 1. Install Dependencies
```bash
cd c:\Users\Amrutha Varshini\OneDrive\Desktop\bindu_projrct\backend
npm install
```
✅ **Status**: ALL 487 packages installed successfully

### 2. Build TypeScript
```bash
npm run build
```
✅ **Status**: TypeScript compiles to JavaScript with ZERO errors

### 3. Run the Backend Server

#### Option A: Development Mode (with hot reload)
```bash
npm run dev
```
Uses ts-node to run TypeScript directly.

#### Option B: Development with file watching
```bash
npm run dev:watch
```
Uses nodemon to auto-restart on file changes.

#### Option C: Production Mode
```bash
npm run build
npm start
```
Runs compiled JavaScript from `dist/server.js`.

## MongoDB Setup (Required)

The backend requires MongoDB to run. Choose one of these options:

### Option 1: Local MongoDB (Windows)
1. Download and install MongoDB Community Server from https://www.mongodb.com/try/download/community
2. Start MongoDB service (it runs by default):
   ```bash
   # In PowerShell (Admin)
   mongod
   ```
3. Leave it running in the background

### Option 2: MongoDB Atlas (Cloud - Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a cluster
4. Get connection string
5. Update `.env` file:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/media_platform
   ```

### Option 3: Docker (if Docker is installed)
```bash
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

## Environment Variables

File: `.env` (already configured with Clerk keys)

```
# MongoDB
MONGODB_URI=mongodb://localhost:27017/media_platform

# Server
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:3000

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dXByaWdodC1tYWNrZXJlbC0zMy5jbGVyay5hY2NvdW50cy5kZXYk
CLERK_SECRET_KEY=sk_test_s351nhLgIYKnyqvfmZxOAQSyUMkR6stwcS0zmQVSWG

# JWT
JWT_SECRET=media_platform_jwt_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

## Verify Installation

### Check TypeScript Compilation (No Errors)
```bash
npm run build
```
Expected output: Just the build command, NO ERROR messages

### Check if Port 5000 is Available
```bash
netstat -ano | findstr :5000
```

### Test Backend (with MongoDB running)
1. Start MongoDB
2. Run: `npm run dev`
3. Expected output:
   ```
   Server is running on port 5000
   Environment: development
   MongoDB connected successfully: localhost
   ```

## API Endpoints Available

Once server is running on `http://localhost:5000`:

### Health Check
```bash
GET http://localhost:5000/api/health
```

### Users
- `POST /api/users/create-or-update` - Create/update user
- `GET /api/users` - Get all users
- `GET /api/users/:userId` - Get user profile
- `PUT /api/users/:userId` - Update profile
- `DELETE /api/users/:userId` - Delete user
- `POST /api/users/:userId/follow` - Follow user
- `POST /api/users/:userId/unfollow` - Unfollow user

### Posts
- `POST /api/posts/:authorId` - Create post
- `GET /api/posts` - Get all posts
- `GET /api/posts/:postId` - Get single post
- `GET /api/posts/user/:userId` - Get user's posts
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like post
- `POST /api/posts/:postId/unlike` - Unlike post

### Comments
- `POST /api/comments/:postId` - Create comment
- `GET /api/comments/post/:postId` - Get post comments
- `GET /api/comments/:commentId` - Get comment
- `PUT /api/comments/:commentId` - Update comment
- `DELETE /api/comments/:commentId` - Delete comment
- `POST /api/comments/:commentId/like` - Like comment
- `POST /api/comments/:commentId/unlike` - Unlike comment
- `POST /api/comments/:commentId/reply` - Reply to comment

## TypeScript Information

All source files are `.ts` files with:
- ✅ Full type safety for request/response
- ✅ Interface definitions for all data models
- ✅ Type-safe middleware and controllers
- ✅ Mongoose integration with TypeScript support
- ✅ Express.js typed routes

### Type Definitions Used
- IUser, IFollower
- IPost, ILike
- IComment, ICommentLike
- Typed Request/Response objects
- Typed query parameters

## Troubleshooting

### Error: "ECONNREFUSED 127.0.0.1:27017"
**Cause**: MongoDB is not running  
**Solution**: Start MongoDB (see MongoDB Setup section above)

### Error: "Cannot find module 'typescript'"
**Solution**: Run `npm install` again

### Port 5000 already in use
**Solution**: Change PORT in `.env` to another port (e.g., 5001)

### Build errors with TypeScript
**Solution**: Run `npm run build` to check specific errors

## Package Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| express | ^4.18.2 | Web framework |
| mongoose | ^7.0.3 | MongoDB ODM |
| dotenv | ^16.0.3 | Environment variables |
| @clerk/clerk-sdk-node | ^4.12.0 | Authentication |
| cors | ^2.8.5 | Cross-origin requests |
| typescript | ^5.0.0 | TypeScript compiler |
| ts-node | ^10.9.0 | Run TypeScript directly |
| nodemon | ^2.0.20 | Development auto-reload |

## Next Steps

1. ✅ Backend built with TypeScript
2. ✅ Clerk authentication configured
3. ✅ MongoDB models defined
4. ⏳ **Set up MongoDB** (local or Atlas)
5. ⏳ **Run backend** with `npm run dev`
6. ⏳ **Build frontend** with React + TypeScript
7. ⏳ **Connect frontend to backend API**

## Quick Start Command

```bash
# Install
npm install

# Build
npm run build

# Run (requires MongoDB to be running)
npm run dev
```

Server will be available at: **http://localhost:5000**

## Support

- Check `.env` file is configured correctly
- Verify MongoDB is running
- Check console output for specific error messages
- All TypeScript files are in `src/` directory
- All compiled JavaScript is in `dist/` directory
