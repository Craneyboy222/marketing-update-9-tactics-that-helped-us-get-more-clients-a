# API Endpoints Documentation

## Authentication

### POST /register
- **Description**: Register a new user.
- **Responses**:
  - `201`: User registered successfully.
  - `400`: Invalid input.

### POST /login
- **Description**: Login a user.
- **Responses**:
  - `200`: User logged in successfully.
  - `401`: Unauthorized.

## User Profile

### GET /profile/{id}
- **Description**: Get user profile by ID.
- **Path Parameters**:
  - `id`: ID of the profile to retrieve.
- **Responses**:
  - `200`: Profile retrieved successfully.
  - `404`: Profile not found.

### POST /profile/{id}/update
- **Description**: Update user profile by ID.
- **Path Parameters**:
  - `id`: ID of the profile to update.
- **Responses**:
  - `200`: Profile updated successfully.
  - `400`: Invalid input.

## Posts

### GET /posts
- **Description**: Get all posts.
- **Responses**:
  - `200`: Posts retrieved successfully.

### POST /posts/create
- **Description**: Create a new post.
- **Responses**:
  - `201`: Post created successfully.
  - `400`: Invalid input.

## Connections

### GET /connections
- **Description**: Get user connections.
- **Responses**:
  - `200`: Connections retrieved successfully.

### POST /connections/add
- **Description**: Add a new connection.
- **Responses**:
  - `201`: Connection added successfully.
  - `400`: Invalid input.

## Messages

### GET /messages
- **Description**: Get all messages.
- **Responses**:
  - `200`: Messages retrieved successfully.

### POST /messages/send
- **Description**: Send a new message.
- **Responses**:
  - `201`: Message sent successfully.
  - `400`: Invalid input.

## Analytics

### GET /analytics
- **Description**: Get engagement analytics.
- **Responses**:
  - `200`: Analytics data retrieved successfully.

## Hashtags

### GET /hashtags
- **Description**: Get all hashtags.
- **Responses**:
  - `200`: Hashtags retrieved successfully.

### POST /hashtags/create
- **Description**: Create a new hashtag.
- **Responses**:
  - `201`: Hashtag created successfully.
  - `400`: Invalid input.

## Feedback

### GET /feedback
- **Description**: Get all feedback.
- **Responses**:
  - `200`: Feedback retrieved successfully.

### POST /feedback/submit
- **Description**: Submit feedback.
- **Responses**:
  - `201`: Feedback submitted successfully.
  - `400`: Invalid input.
