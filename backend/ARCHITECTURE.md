# Backend Architecture Overview

## MVC Structure

### Models (src/models/)
MongoDB schemas and data structures:
- **User.js** - User account with profile, followers/following
- **Post.js** - Social media posts with likes and comments
- **Comment.js** - Comments on posts with nested replies and likes

### Controllers (src/controllers/)
Business logic for handling requests:
- **userController.js** - User CRUD, profile management, follow/unfollow
- **postController.js** - Post CRUD, likes, feed functionality
- **commentController.js** - Comment CRUD, replies, likes

### Routes (src/routes/)
API endpoint definitions:
- **userRoutes.js** - User endpoints
- **postRoutes.js** - Post endpoints
- **commentRoutes.js** - Comment endpoints

### Middleware (src/middleware/)
Request processing:
- **auth.js** - Clerk authentication middleware

### Config (src/config/)
Application configuration:
- **database.js** - MongoDB connection

### Utils (src/utils/)
Utility functions:
- **responseHandler.js** - Response formatting and validation

## Key Features Implemented

✅ **User Management**
- Create/update user from Clerk
- User profiles with bio and images
- Follow/unfollow system
- User authentication with Clerk

✅ **Post Management**
- Create, read, update, delete posts
- Post visibility settings (public, private, friends)
- Like functionality
- Comments integration
- Pagination support

✅ **Comment System**
- Comment on posts
- Nested replies to comments
- Comment likes
- Edit and delete comments

✅ **Social Features**
- Follow/unfollow users
- Like posts and comments
- User feed with pagination
- User profiles with follower stats

## API Response Format

All endpoints return consistent JSON responses:

### Success Response
```json
{
  "success": true,
  "message": "Optional message",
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

## Database Relationships

```
User
├── followers (array of User references)
├── following (array of User references)
└── posts (array of Post references - implicit)

Post
├── author (User reference)
├── likes (array of User references)
└── comments (array of Comment references)

Comment
├── author (User reference)
├── post (Post reference)
├── likes (array of User references)
├── replies (array of Comment references - self-referential)
└── parentComment (Comment reference - self-referential)
```

## Authentication Flow

1. User signs up/logs in via Clerk on frontend
2. Frontend sends Clerk ID and user data to `/api/users/create-or-update`
3. Backend creates/updates user in MongoDB
4. User can now create posts, comments, and interact with other users
5. (Optional) Add Clerk middleware to protect routes

## Environment Setup

Required environment variables:
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment type
- `CLERK_PUBLISHABLE_KEY` - Clerk public key
- `CLERK_SECRET_KEY` - Clerk secret key
- `JWT_SECRET` - JWT signing secret
- `CLIENT_URL` - Frontend URL for CORS

## Ready to Run

All files are configured and ready. Next steps:
1. Run `npm install` to install dependencies
2. Create `.env` file with your keys
3. Run `npm run dev` to start development server
4. Test API endpoints with Postman using POSTMAN_COLLECTION.json
