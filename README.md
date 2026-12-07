# RGU Robotics Lab: equipment status and booking

CM3130 Interdisciplinary Team Project (team RobCo), for James Philp, Robert Gordon University.

A website to see which robots in the lab are free, book them, check them out and return them, and report faults.
This is a prototype: it uses demo data and runs on your own computer.

![The equipment page](docs/screenshot.jpg)

---

# How to run the website

You do not need a GitHub account, and you do not need to know any programming.
It takes about 5 minutes the first time. You need an internet connection.

## Step 1: Install Node.js (once only)

Node.js is a free program the website needs.

1. Go to **https://nodejs.org**
2. Download the version marked **LTS**.
3. Open the downloaded file and click **Next** until it finishes.

Already have Node.js? Version 22.12 or newer is fine.

## Step 2: Download this project

1. **[Click here to download the project](https://github.com/tibi-05/CM3130---Interdisciplinary-Team-Project---RobCO/archive/refs/heads/master.zip)**
   (or, on this GitHub page, click the green **Code** button, then **Download ZIP**).
2. Find the downloaded file, usually in your **Downloads** folder.
3. **Unzip it.** On Windows: right-click the file, choose **Extract All**, then **Extract**. On a Mac: double-click it.

## Step 3: Start the website

### On Windows

Open the unzipped folder and **double-click `start.bat`** (it may show as just `start`).
If you only see another folder with the same name, open that one first.

> If a blue box says **"Windows protected your PC"**, click **More info**, then **Run anyway**.
> This appears for any program downloaded from the internet.

### On a Mac or Linux

1. Open the **Terminal** app.
2. Type `cd ` (with a space after it), drag the unzipped folder into the Terminal window, and press **Enter**.
3. Type `node start.mjs` and press **Enter**.

### What happens next

A window with text appears. It works through 4 steps on its own. The first time takes a few minutes.
When it is ready, **the website opens in your browser**. If it doesn't, open the address shown in the window (usually http://localhost:3000).

**Keep that window open while you use the website. Close it to stop the website.**

To run it again later, just repeat Step 3. It is much faster the second time.

---

# Trying the website

There is no password. Use the **Student / Staff / Admin** buttons at the top right to switch between types of user.

| Choose | What to try |
| --- | --- |
| **Student** | Click a robot. Read its safety information, then **book a time** (a weekday between 09:00 and 17:00). See it under **My bookings**. |
| **Student** | On a robot's page, **report a fault**, or click **Need it for longer or several days?** to send a request. |
| **Staff** | Open **Requests** to approve or decline bookings. Open **Reports** to see how the equipment is used. |
| **Staff** | Open **My bookings** and **check in** the overdue robot, recording its condition and battery. |
| **Admin** | Open **Admin** to add or edit equipment, mark it out of service, or resolve faults. |
| Anyone | Open **Inbox** to see reminders and alerts. |

Good to know:

- **Demo data resets every time you start the website**, so you can't break anything.
- **"Take it now"** only works on weekdays between 09:00 and 17:00 (lab opening hours).
- Reminders appear in the website's **Inbox**. The prototype does not send real emails.

---

# If something goes wrong

| What you see | What to do |
| --- | --- |
| "Node.js is not installed" or "too old" | Do Step 1, restart your computer, then try again. |
| "Please unzip the download first" | You opened the file inside the ZIP. Do Step 2, point 3, then open the new folder. |
| It stops during step 1 or step 3 | Check your internet connection and start it again. |
| It stops during step 2 | The website is probably open in another window. Close that window and start again. |
| It still doesn't work | Delete the folder, download it again, and unzip it somewhere simple such as your Desktop (not inside OneDrive). |

---

# For developers

```bash
npm install
cp .env.example .env
npm run db:setup     # creates dev.db and demo data
npm run dev          # development server on http://localhost:3000
npm test             # booking, date, usage and inventory rules
npm run demo:reset   # fresh demo data relative to "now"
```

After pulling new changes, stop the server, then run:

```bash
git checkout -- package-lock.json
git pull
npm install
npm run db:update
```

Built with Next.js, React, Tailwind CSS, Prisma and SQLite.

## Where things live

| What | File |
| --- | --- |
| The lab's inventory and photos | `prisma/inventory.ts`, `public/equipment/` |
| Demo data | `prisma/seed.ts` |
| Lab rules (hours, slot size, booking length) | `src/lib/config.ts` |
| Booking rules, with tests | `src/lib/booking.ts`, `src/lib/booking.test.ts` |
| Usage reports | `src/lib/usage.ts` |
| Reminders and alerts (email would be added here) | `src/lib/notify.ts` |
| Who can do what | `src/lib/permissions.ts` |
| Pretend login (real sign-in would replace this) | `src/lib/session.ts` |
| Everything that saves data | `src/app/actions.ts` |
| RGU colours and styles | `src/app/tokens.css`, `src/app/globals.css` |

Times are stored in UTC and shown in UK time.

## Hosting later

The SQLite database file does not survive on hosts such as Vercel. For an online version, switch `prisma/schema.prisma` to PostgreSQL, point `DATABASE_URL` at a hosted database and create a fresh migration. Also add a database lock or constraint so two bookings made at the same moment cannot both succeed.
