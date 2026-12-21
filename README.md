<h1 align="center">
  <img src="public/images/waywise.svg" width="40" alt=""> WayWise
</h1>

<p align="center">Search for stays, compare nightly rates and explore the area around a property.</p>

<p align="center">
  <a href="https://waywise.onrender.com/listings"><strong>Open live demo</strong></a> ·
  <a href="https://wanderwise-ai-chatbot.onrender.com/?destination=Calangute%2C%20Goa%2C%20India">Try the Goa planner</a> ·
  <a href="https://github.com/AnupPandey04/WanderWise-AI---chatbot">WanderWise AI on GitHub</a>
</p>

<p align="center">
  <a href="https://waywise.onrender.com/listings"><img src="public/images/alpine-lake.webp" alt="The lakeside cabin and mountain illustration from the WayWise homepage" width="860"></a>
</p>

<p align="center">
  <a href="#try-it-in-goa">Walkthrough</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#code-guide">Code guide</a> ·
  <a href="#load-testing">Load testing</a>
</p>

## Try it in Goa

1. [Search for Goa](https://waywise.onrender.com/listings?q=Goa). Switch on **Include 18% GST** to see the estimated nightly total. For example, ₹4,500 becomes ₹5,310.
2. Open [Beachfront Paradise in Goa](https://waywise.onrender.com/listings/690838fae2adfd0293150e16) to see the host, property details, map and guest reviews.
3. Choose **Plan with AI**. [WanderWise AI](https://wanderwise-ai-chatbot.onrender.com/?destination=Calangute%2C%20Goa%2C%20India) opens in a new tab with **3 days** selected and an editable request.

> Plan a trip to Calangute, Goa, India. Include nearby attractions, local food and estimated costs.

WayWise passes only the destination. Edit the duration, travelers and budget, and add the nightly rate if you want to include it. WanderWise sends the request to Gemini only when you choose **Plan trip** or press **Enter**. To start with a blank form, choose **AI Trip Planner** in the WayWise navigation bar.

## Features

- **Find a stay** by title, location or country and filter by any of 11 categories. You can browse without an account.
- **List a property** after signing in. Add a photo, description and nightly price in rupees. Only the owner can edit or remove the listing.
- **Review a stay** after signing in. Leave a comment, rate the stay from 1 to 5 stars or delete a review you wrote.

WayWise does not take reservations or process payments.

## Tech stack

| Area | Tools |
| --- | --- |
| **Interface** | ![EJS](https://img.shields.io/badge/EJS-647923?style=flat-square&logo=ejs&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-313131?style=flat-square&logo=javascript) |
| **Server** | ![Node.js](https://img.shields.io/badge/Node.js-357A38?style=flat-square&logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express_5-222222?style=flat-square&logo=express&logoColor=white) ![Joi](https://img.shields.io/badge/Joi-205783?style=flat-square) |
| **Database** | ![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-00684A?style=flat-square&logo=mongodb&logoColor=white) ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) |
| **Authentication** | ![Passport.js](https://img.shields.io/badge/Passport.js-10574F?style=flat-square&logo=passport&logoColor=white) ![express-session](https://img.shields.io/badge/express--session-444444?style=flat-square) ![connect-mongo](https://img.shields.io/badge/connect--mongo-00684A?style=flat-square) |
| **Photos and maps** | ![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white) ![Multer](https://img.shields.io/badge/Multer-343A40?style=flat-square) ![MapTiler](https://img.shields.io/badge/MapTiler-007C91?style=flat-square) |
| **Hosting and tests** | ![Render](https://img.shields.io/badge/Render-161E27?style=flat-square&logo=render&logoColor=white) ![k6](https://img.shields.io/badge/k6-6746C3?style=flat-square&logo=k6&logoColor=white) |

## Run locally

Use Git, npm and Node.js **22.12.0**, the version pinned in [package.json](package.json). Start MongoDB locally or use a MongoDB Atlas connection string.

### 1. Install dependencies

```bash
git clone https://github.com/AnupPandey04/WayWise.git
cd WayWise
npm ci
```

### 2. Configure the environment

Create `.env` beside [app.js](app.js). Replace the placeholders with your own values. Use the local URI below or replace it with your Atlas URI.

```dotenv
ATLASDB_URL=mongodb://127.0.0.1:27017/waywise
SECRET=your_random_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAPTILER_API_KEY=your_maptiler_key
```

MongoDB stores listings, accounts, reviews and sessions. Cloudinary stores uploaded photos. MapTiler converts place names to coordinates and displays the map. The browser receives the MapTiler key, so use a key intended for browser access. Keep `.env` out of Git.

### 3. Start the app

```bash
node app.js
```

Open [localhost:3000/listings](http://localhost:3000/listings). An empty results page is expected with a new database. Sign up, choose **List your stay**, add a JPG or PNG and enter a location such as `Calangute, Goa`. Publish the stay, then search for `Goa` to find it.

### Connect a local planner

By default, even a local WayWise instance opens the hosted WanderWise app. You can use that link without a Gemini key in WayWise.

To work on both apps locally, leave WayWise on port 3000. [Run WanderWise in Docker on port 3001](https://github.com/AnupPandey04/WanderWise-AI---chatbot#run-both-apps-locally), temporarily change `app.locals.wanderWiseUrl` in [app.js](app.js) to `http://localhost:3001/` and restart WayWise.

### Deploy on Render

Use `npm ci` to build and `node app.js` to start. Set `NODE_ENV=production` and add the variables above to the service environment. Use a MongoDB URI reachable from Render.

## Code guide

| Feature | Where to follow the code |
| --- | --- |
| Search and filters | The [router](routes/listing.js) sends searches and category requests to the same [controller](controllers/listings.js). It matches text without regard to case. |
| Property cards | The [listings template](views/listings/index.ejs) requests 840 × 480 thumbnails from Cloudinary. The detail page keeps the original photo. |
| Price display | [filter.js](public/js/filter.js) calculates the optional 18% estimate in the browser. The stored base price stays the same. |
| Listing forms | The [create and edit forms](views/listings/fields.ejs) share fields and use categories from the [listing model](models/listing.js). |
| Access and reviews | [Middleware](middleware.js) checks sign-in, ownership and review authorship. The [review controller](controllers/reviews.js) saves and removes comments. |
| Photos and maps | [Cloudinary storage](cloudConfig.js) handles uploads. The [map script](public/js/map.js) places a marker at the saved coordinates. |
| Trip planning | The [property page](views/listings/show.ejs) encodes the location and country in `destination`. The [planner script](https://github.com/AnupPandey04/WanderWise-AI---chatbot/blob/main/public/js/script.js) reads it into the draft. |

## Load testing

With WayWise running locally and k6 installed, run the [test script](tests/loadtest.js) in a second terminal.

```bash
k6 run tests/loadtest.js
```

The script runs 100 virtual users for 30 seconds. Each requests `GET /listings` and waits one second before repeating.

| Metric | Earlier local run |
| --- | ---: |
| HTTP requests | 1,676 |
| Failed requests | 0 |
| Average response time | 843.41 ms |
| Median response time | 763.40 ms |
| 95th percentile response time | 1.68 s |
| Throughput | 53.18 requests/s |

These results predate the redesign. The test measures the listings HTML response and excludes browser rendering, photos, map tiles and AI requests.

---

Built by **Anup Pandey** · [GitHub](https://github.com/AnupPandey04) · [LinkedIn](https://www.linkedin.com/in/anup-pandey-/) · [License](LICENSE)
