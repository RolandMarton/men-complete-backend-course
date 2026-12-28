# Subscription tracker API 📬

The backend of an app that remembers your subscriptions and when each one renews. A REST API, made along a backend course. It is a study project and it is not finished: see "Good to know".

**Made with** the MEN stack: MongoDB (with Mongoose), Express and Node.js. Around it: JWT and bcrypt for signing in, Upstash Workflow for the reminders, Arcjet for security

## Run it

```bash
git clone https://github.com/RolandMarton/men-complete-backend-course.git
cd men-complete-backend-course
npm ci
npm run dev
```

It needs a MongoDB that supports transactions (Atlas does) and a file named `.env.development.local` in the root, with values of your own:

`PORT`, `NODE_ENV`, `DB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `ARCJET_KEY`, `QSTASH_URL`, `QSTASH_TOKEN`

## What it can do

| Request | What happens |
| --- | --- |
| `POST /api/v1/auth/sign-up` and `/sign-in` | makes a user or signs one in, and gives a token |
| `GET /api/v1/users` and `/users/:id` | lists the users, or one of them, with a token and never with a password |
| `POST /api/v1/subscriptions` | saves a subscription and works out its renewal date |
| `GET /api/v1/subscriptions/user/:id` | your own subscriptions, with your token |

The other routes are there but only answer with their own name.

## Good to know

- **No reminder goes out yet.** The steps are written (`controllers/workflow.controller.js`), but nothing starts them, and `utils/send-email.js` only writes a line to the log, because no mail provider is wired in.
- Use the token from `sign-in`. The one from `sign-up` spells the user id another way, and the API does not know it.
- Arcjet is set up in `config/arcjet.js`, but its line in `app.js` is commented out.
- Do not put it on the internet like this: anybody can sign up, and everybody who is signed in sees the name and the address of everybody else.
