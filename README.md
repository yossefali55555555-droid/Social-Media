# Social Media API

A REST API for a social media app, built with TypeScript, Express 5, MongoDB and Redis.

## Features

- Access and refresh JWTs, with sessions stored in Redis so a login can be revoked
- Email confirmation and password reset with hashed OTPs and temporary lockouts
- Google login
- Friend requests
- Posts with attachments, tags and visibility: public, friends or only me
- Comments on posts
- File uploads to ImageKit
- argon2 password hashing and AES-encrypted phone numbers

## Getting started

You need Node.js, MongoDB and Redis.

1. Install the packages: `npm install`
2. Create `config/dev.env`:

```env
PORT=3000
mongo_uri=
redis_uri=
access=
refresh=
client_id=
IMAGEKIT_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
IMAGEKIT_URL_ENDPOINT=
```

`access` and `refresh` are the JWT secrets, and `client_id` is the Google OAuth client ID.

3. Compile and run:

```bash
npx -p typescript tsc
npm run start:dev
```

## Endpoints

Protected routes need the header `authorization: Bearer <access token>`.

### Users: `/users`

| Method | Path | Description |
| --- | --- | --- |
| POST | `/signup` | Create an account and email an OTP |
| POST | `/confirm` | Confirm the email with the OTP |
| POST | `/resendotp` | Send a new OTP |
| POST | `/login` | Log in with email or username |
| POST | `/google-login` | Log in with Google |
| GET | `/refresh` | Get a new access token |
| GET | `/me` | Current user |
| POST | `/forget-pass`, `/reset-pass` | Reset the password with an OTP |
| POST | `/logout1`, `/logoutall` | Log out of one session or all |
| POST | `/upload`, `/upload/files` | Upload a profile image or files |
| POST | `/friend-request` | Send a friend request |
| GET | `/getFR` | List friend requests |
| PATCH | `/aORrFriends` | Approve or reject a request |

### Posts: `/posts`

| Method | Path | Description |
| --- | --- | --- |
| POST | `/create` | Create a post with up to 5 attachments |
| GET | `/my-posts` | List my posts |
| GET | `/:postId` | Get a post |
| PATCH | `/:postId` | Update my post |
| DELETE | `/:postId` | Soft-delete my post |

### Comments: `/comments`

| Method | Path | Description |
| --- | --- | --- |
| POST | `/post/:postId` | Add a comment |
| GET | `/post/:postId` | List a post's comments |
| GET | `/:commentId` | Get a comment |
| PATCH | `/:commentId` | Update a comment |
| DELETE | `/:commentId` | Delete a comment |

## Project structure

```
src/
├── config/       environment variables
├── DB/           connections and Mongoose models
├── middleware/   authentication
├── modules/      users, posts, comments
└── utils/        email, uploads, security, errors
```
