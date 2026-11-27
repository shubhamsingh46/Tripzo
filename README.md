README - Ride Backend (Auth Controller)

Project: Ride - Backend
File: src/controllers/user.controller.js

Quick overview:
- This controller handles user registration and login.
- Endpoints expected (implemented elsewhere in routes):
    - POST /api/auth/register  -> registerUser
    - POST /api/auth/login     -> loginUser

Environment / setup (project root):
1. Install dependencies: npm install
2. Configure .env with:
     - MONGO_URI (MongoDB connection string)
     - JWT_SECRET (secret for signing tokens)
     - PORT (optional)
3. Start server: npm run dev (or npm start)

Notes about this controller:
- Expects express-validator middleware to run before handlers to populate validationResult.
- Uses user model for hashing/comparing passwords and generating JWTs.
- registerUser expects req.body to include:
        { fullname: { firstname, lastname }, email, password }
- loginUser expects req.body to include:
        { email, password }

Additions / Troubleshooting:
- Ensure user.model exports hashPassword, findOne, and instance methods comparePassword and generateAuthToken.

API Responses (examples)

1) Register - POST /api/auth/register

Success (201):
{
        "success": true,
        "message": "User registered successfully",
        "data": {
                "user": {
                        "_id": "60f7c0b2a2e8f2b1d8a1c123",
                        "fullname": { "firstname": "Jane", "lastname": "Doe" },
                        "email": "jane.doe@example.com"
                },
                "token": "<jwt-token>"
        }
}

Validation error (400):
{
        "success": false,
        "errors": [
                { "param": "email", "msg": "Invalid email" },
                { "param": "password", "msg": "Password must be at least 6 characters" }
        ]
}

Auth failure / Duplicate (401 or 400 depending on implementation):
{
        "success": false,
        "message": "User with this email already exists"
}

2) Login - POST /api/auth/login

Success (200):
{
        "success": true,
        "message": "Login successful",
        "data": {
                "user": {
                        "_id": "60f7c0b2a2e8f2b1d8a1c123",
                        "fullname": { "firstname": "Jane", "lastname": "Doe" },
                        "email": "jane.doe@example.com"
                },
                "token": "<jwt-token>"
        }
}

Invalid credentials (401):
{
        "success": false,
        "message": "Invalid email or password"
}

Notes:
- Tokens should be returned as JWTs signed with JWT_SECRET.
- Do not return password hashes in any responses.
- Adjust response shape to your front-end conventions if needed.



