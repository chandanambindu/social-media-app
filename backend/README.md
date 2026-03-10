# Media Platform Backend

A Node.js and Express.js backend for a social media web application with MongoDB, TypeScript, and Clerk authentication.

## Features

- **TypeScript**: Fully typed codebase for better development experience
- **User Management**: Create, read, update, and delete user profiles
- **Authentication**: Secure authentication using Clerk
- **Posts**: Create, read, update, and delete posts
- **Comments**: Create, read, update, and delete comments with nested replies
- **Social Features**: Like posts and comments, follow/unfollow users
- **Pagination**: Built-in pagination for posts and comments
- **MVC Architecture**: Organized folder structure with Models, Views (Controllers), and Routes

## Tech Stack

- **Node.js** - JavaScript runtime
- **TypeScript** - Type-safe JavaScript
- **Express.js** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **Clerk** - Authentication service
- **Cors** - Cross-origin resource sharing

## Project Structure

```
backend/
├── src/
│   ├── config/              # Configuration files (database connection)
│   │   └── database.ts
│   ├── controllers/         # Business logic for routes
│   │   ├── userController.ts
│   │   ├── postController.ts
│   │   └── commentController.ts
│   ├── models/              # TypeScript interfaces and MongoDB schemas
│   │   ├── User.ts
│   │   ├── Post.ts
│   │   └── Comment.ts
│   ├── routes/              # API endpoints
│   │   ├── userRoutes.ts
│   │   ├── postRoutes.ts
│   │   └── commentRoutes.ts
│   ├── middleware/          # Authentication and custom middleware
│   │   └── auth.ts
│   ├── utils/               # Utility functions
│   │   └── responseHandler.ts
│   └── server.ts            # Main server file
├── dist/                    # Compiled JavaScript output
├── .env                     # Environment variables
├── .env.example             # Environment variables template
├── .gitignore               # Git ignore file
├── package.json             # Project dependencies
├── tsconfig.json            # TypeScript configuration
├── jest.config.js           # Jest testing configuration
└── README.md                # Project documentation
```

## Installation

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment variables**
   - The `.env` file is already configured with Clerk API keys:
     ```
     NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_dXByaWdodC1tYWNrZXJlbC0zMy5jbGVyay5hY2NvdW50cy5kZXYk
     CLERK_SECRET_KEY=sk_test_s351nhLgIYKnyqvfmZxOAQSyUMkR6stwcS0zmQVSWG
     ```
   - Update other variables as needed:
     ```
     MONGODB_URI=mongodb://localhost:27017/media_platform
     PORT=5000
     NODE_ENV=development
     CLIENT_URL=http://localhost:3000
     JWT_SECRET=your_jwt_secret_key
     ```

4. **Start MongoDB**
   - Make sure MongoDB is running on your machine
   - Or use MongoDB Atlas for cloud hosting

## Running the Server

### Development Mode (with hot reload)
```bash
npm run dev
```
This uses `ts-node` to run TypeScript files directly without compilation.

### Development Mode (with file watching)
```bash
npm run dev:watch
```
Uses `nodemon` to automatically restart on file changes.

### Build TypeScript
```bash
npm run build
```
Compiles TypeScript to JavaScript in the `dist` folder.

### Production Mode
```bash
npm start
```
Runs the compiled JavaScript from `dist/server.js`.

The server will start on `http://localhost:5000`

## API Endpoints

### Users
- `POST /api/users/create-or-update` - Create or update user from Clerk
- `GET /api/users/:userId` - Get user profile
- `GET /api/users/clerk/:clerkId` - Get user by Clerk ID
- `GET /api/users` - Get all users
- `PUT /api/users/:userId` - Update user profile
- `DELETE /api/users/:userId` - Delete user
- `POST /api/users/:userId/follow` - Follow a user
- `POST /api/users/:userId/unfollow` - Unfollow a user

### Posts
- `POST /api/posts/:authorId` - Create a new post
- `GET /api/posts` - Get all posts (paginated)
- `GET /api/posts/user/:userId` - Get posts by specific user
- `GET /api/posts/:postId` - Get single post
- `PUT /api/posts/:postId` - Update post
- `DELETE /api/posts/:postId` - Delete post
- `POST /api/posts/:postId/like` - Like a post
- `POST /api/posts/:postId/unlike` - Unlike a post

### Comments
- `POST /api/comments/:postId` - Create comment on a post
- `GET /api/comments/post/:postId` - Get all comments for a post (paginated)
- `GET /api/comments/:commentId` - Get single comment
- `PUT /api/comments/:commentId` - Update comment
- `DELETE /api/comments/:commentId` - Delete comment
- `POST /api/comments/:commentId/like` - Like a comment
- `POST /api/comments/:commentId/unlike` - Unlike a comment
- `POST /api/comments/:commentId/reply` - Reply to a comment

## Database Models

### User Schema
```typescript
interface IUser {
  clerkId: string (unique)
  email: string (unique)
  firstName: string
  lastName?: string
  username?: string (unique)
  bio?: string
  profileImage?: string | null
  coverImage?: string | null
  followers: Array<{ userId: ObjectId }>
  following: Array<{ userId: ObjectId }>
  createdAt: Date
  updatedAt: Date
}
```

### Post Schema
```typescript
interface IPost {
  content: string
  author: ObjectId (User reference)
  image?: string | null
  video?: string | null
  likes: Array<{ userId: ObjectId, createdAt: Date }>
  comments: Array<ObjectId> (Comment references)
  shares: number
  visibility: 'public' | 'private' | 'friends'
  createdAt: Date
  updatedAt: Date
}
```

### Comment Schema
```typescript
interface IComment {
  content: string
  author: ObjectId (User reference)
  post: ObjectId (Post reference)
  likes: Array<{ userId: ObjectId, createdAt: Date }>
  replies: Array<ObjectId> (Comment references)
  parentComment?: ObjectId | null (Comment reference)
  createdAt: Date
  updatedAt: Date
}
```

## Testing with Postman

1. Use the `POSTMAN_COLLECTION.json` file to import all endpoints
2. Test each endpoint with appropriate request methods
3. Use JSON request body format for POST and PUT requests

### Example Request: Create User
```json
POST /api/users/create-or-update
{
  "clerkId": "user_123",
  "email": "user@example.com",
  "firstName": "John",
  "lastName": "Doe"
}
```

### Example Request: Create Post
```json
POST /api/posts/:authorId
{
  "content": "This is my first post!",
  "image": "https://example.com/image.jpg",
  "visibility": "public"
}
```

## TypeScript Benefits

- ✅ Strong type safety for request/response objects
- ✅ Intellisense and better IDE support
- ✅ Catch errors at compile time
- ✅ Self-documenting code with interfaces
- ✅ Better refactoring capabilities
- ✅ Easier maintenance and scalability

## Environment Variables

Required in `.env`:
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` - Clerk public key
- `CLERK_SECRET_KEY` - Clerk secret key
- `JWT_SECRET` - JWT signing secret
- `CLIENT_URL` - Frontend URL for CORS
- `JWT_EXPIRE` - JWT expiration time

## Features Implemented

✅ **User Management**
- Clerk authentication integration
- Create/update user profiles
- Follow/unfollow system
- User profile fetching by ID or Clerk ID

✅ **Post Management**
- Create, read, update, delete posts
- Post visibility settings (public, private, friends)
- Post liking functionality
- Comment integration
- Pagination support

✅ **Comment System**
- Comment on posts
- Nested replies to comments
- Comment likes
- Edit and delete comments
- Proper parent/child relationships

✅ **API Response Format**
- Consistent JSON response structure
- Success/error status indicators
- Proper HTTP status codes
- Error messages for debugging

## Build and Deployment

### Build for Production
```bash
npm run build
```

This compiles TypeScript to JavaScript in the `dist` folder.

### Deploy Compiled Files
Only deploy the `dist`, `node_modules`, and `.env` files.

## API Response Format

All responses follow this format:

### Success Response
```json
{
  "success": true,
  "message": "Operation successful",
  "data": { /* response data */ }
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description"
}
```

## Pagination

Endpoints that support pagination accept these query parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)

## Next Steps

1. ✅ Backend structure created with TypeScript
2. ✅ Clerk API keys configured
3. ✅ MongoDB models defined
4. ✅ All API routes implemented
5. Next: Set up frontend with React and TypeScript
6. Then: Integrate Clerk authentication on frontend
7. Finally: Connect frontend to backend API

## Notes

- All timestamps are in UTC
- Pagination defaults: page=1, limit=10
- Error responses include a `success: false` flag
- Success responses include a `success: true` flag
- All code is fully typed with TypeScript

## License

ISC

