# AIUB Course Registration System

A 4-page Next.js (App Router) course registration system. A student can take a
course only if it passes four rules, checked in order: no duplicate, prerequisite
completed, a free seat (max 40), and total credits within 17.

## Run

```sh
npm install
npm run dev
```

Open `http://localhost:3000/registration` (the home page redirects there).

## Pages

| # | Page | URL | Type |
| - | ---- | --- | ---- |
| 1 | Home | `/registration` | Server |
| 2 | Offered courses | `/registration/courses` | Server |
| 3 | Course detail | `/registration/courses/[code]` | Server |
| 4 | Register | `/registration/register` | Client |

Course codes contain a space, so links use a dash: `CSC 2106` → `/registration/courses/CSC-2106`.
An unknown code shows the 404 page.

## The four rules (Register page)

| # | Rule | Message when it fails |
| - | ---- | --------------------- |
| 1 | No duplicate | `You have already taken <code>.` |
| 2 | Prerequisite | `Cannot take <code>. Prerequisite not completed: <prereq>.` |
| 3 | Seat limit | `<code> is FULL (40/40).` |
| 4 | Credit limit | `Cannot take <code>. Credit limit is 17 (you have <x> cr).` |

On success: `<code> registered successfully.` — the seat count goes up by 1 and
total credits update. Prerequisites are checked against the student's **passed**
courses, so registering a course does not satisfy it as a prerequisite.

## Where the code lives

```
src/app/
├── layout.tsx                       root layout
├── page.tsx                         redirects to /registration
└── registration/
    ├── data.ts                      student + courses + limits (single source)
    ├── layout.tsx                   shared nav bar
    ├── page.tsx                     1. Home
    ├── courses/page.tsx             2. Offered courses
    ├── courses/[code]/page.tsx      3. Course detail
    ├── register/page.tsx            4. Register ("use client")
    └── components/
        ├── CourseRow.tsx            a course row + Take button
        └── RegisteredList.tsx       registered courses + total credits
```
