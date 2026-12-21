<h1 align="center">WayWise</h1>

<p align="center">
  Compare nightly rates, explore stays and start a WanderWise itinerary from any listing.
</p>

<p align="center">
  <a href="https://waywise.onrender.com/listings"><img src="https://img.shields.io/badge/Explore_stays-10574F?style=for-the-badge" alt="Explore stays on WayWise"></a>
  <a href="https://wanderwise-ai-chatbot.onrender.com/?destination=Calangute%2C%20Goa%2C%20India"><img src="https://img.shields.io/badge/Plan_a_Goa_trip-FFBD65?style=for-the-badge" alt="Open an editable Goa itinerary prompt in WanderWise"></a>
</p>

[![Illustration of a lakeside cabin at sunset, from the WayWise homepage](public/images/alpine-lake.webp)](https://waywise.onrender.com/listings)

<p align="center">
  <a href="#try-it-in-goa">Try it in Goa</a> ·
  <a href="#tech-stack">Tech stack</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#code-guide">Code guide</a> ·
  <a href="#load-testing">Load testing</a>
</p>

## Try it in Goa

1. [Search for Goa](https://waywise.onrender.com/listings?q=Goa). Turn on **Include 18% GST** to see a ₹4,500 nightly rate change to ₹5,310.
2. Open [Beachfront Paradise in Goa](https://waywise.onrender.com/listings/690838fae2adfd0293150e16) to see the property, map and guest reviews.
3. Choose **Plan with AI**. [WanderWise](https://github.com/AnupPandey04/WanderWise-AI---chatbot) opens in a new tab with **3 days** selected and an editable draft.

> Plan a trip to Calangute, Goa, India. Include nearby attractions, local food and estimated costs.

Change the duration, travelers or budget, then choose **Plan trip** to send the request. For a blank plan, use **AI Trip Planner** in the WayWise navigation bar.

### How the two apps connect

WayWise passes the listing’s location and country in a single `destination` query parameter. WanderWise reads it in the browser and fills in its form. Opening the link makes no AI request. The apps run independently, and WayWise needs no Gemini API key.

## What you can do

- **Browse stays** by title, location or country. Combine a search with any of 11 categories, including Mountains, Farms and Amazing Pools.
- **List a property** with a photo, description, location and nightly price in rupees. Only the owner can edit or delete it.
- **Review a stay** after signing in. Leave a comment, rate it from 1 to 5 stars or delete a review you wrote.

The app does not process reservations or payments.

## Tech stack

| Area | Tools |
| --- | --- |
| Interface | ![EJS](https://img.shields.io/badge/EJS-6B8E23?style=flat-square&logo=ejs&logoColor=white) ![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=flat-square&logo=bootstrap&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-313131?style=flat-square&logo=javascript) |
| Server | ![Node.js](https://img.shields.io/badge/Node.js-357A38?style=flat-square&logo=nodedotjs&logoColor=white) ![Express 5](https://img.shields.io/badge/Express_5-222222?style=flat-square&logo=express&logoColor=white) ![Joi](https://img.shields.io/badge/Joi-205783?style=flat-square) |
| Data | ![MongoDB Atlas](https://img.shields.io/badge/MongoDB_Atlas-00684A?style=flat-square&logo=mongodb&logoColor=white) ![Mongoose](https://img.shields.io/badge/Mongoose-880000?style=flat-square&logo=mongoose&logoColor=white) |
| Authentication | ![Passport.js](https://img.shields.io/badge/Passport.js-202124?style=flat-square&logo=passport&logoColor=34E27A) ![express-session](https://img.shields.io/badge/express--session-444444?style=flat-square) ![connect-mongo](https://img.shields.io/badge/connect--mongo-00684A?style=flat-square) |
| Images and maps | ![Cloudinary](https://img.shields.io/badge/Cloudinary-3448C5?style=flat-square&logo=cloudinary&logoColor=white) ![Multer](https://img.shields.io/badge/Multer-343A40?style=flat-square) ![MapTiler](https://img.shields.io/badge/MapTiler-007C91?style=flat-square) |
| Hosting and testing | ![Render](https://img.shields.io/badge/Render-161E27?style=flat-square&logo=render&logoColor=white) ![k6](https://img.shields.io/badge/k6-6746C3?style=flat-square&logo=k6&logoColor=white) |

## Run locally

Use Node.js **22.12.0** as specified in [package.json](package.json), npm and a running MongoDB instance. Cloudinary handles photo uploads. MapTiler converts place names to coordinates and displays the map.

### 1. Install dependencies

```bash
git clone https://github.com/AnupPandey04/WayWise.git
cd WayWise
npm ci
```

### 2. Configure the environment

Create a file named `.env` next to [app.js](app.js). Replace the placeholder values with your own credentials. For MongoDB Atlas, replace the local connection string with your Atlas URI.

```dotenv
ATLASDB_URL=mongodb://127.0.0.1:27017/waywise
SECRET=your_random_session_secret
CLOUD_NAME=your_cloudinary_cloud_name
CLOUD_API_KEY=your_cloudinary_api_key
CLOUD_API_SECRET=your_cloudinary_api_secret
MAPTILER_API_KEY=your_maptiler_key
```

Keep `.env` out of Git. The browser uses the MapTiler key to display maps, so use a key intended for your web app.

### 3. Start WayWise

```bash
node app.js
```

Open [localhost:3000/listings](http://localhost:3000/listings). A new database starts empty. Sign up, choose **List your stay**, upload a JPG or PNG and enter a location such as `Calangute, Goa`. After publishing, search for `Goa` and open your listing to check the map and planner link.

### Deploy on Render

Use `npm ci` as the build command and `node app.js` as the start command. Set `NODE_ENV=production` and supply the variables above in the service environment. Use a database reachable from Render, such as MongoDB Atlas.

## Code guide

Follow a search for `Goa` through the code.

1. The [listings router](routes/listing.js) receives `GET /listings?q=Goa` and calls the [controller](controllers/listings.js). It matches the title, location or country, ignoring case.
2. The [EJS template](views/listings/index.ejs) renders the matching stays. It requests 840 × 480 thumbnails from Cloudinary so the grid can load smaller images while the detail page keeps the original photo.
3. [filter.js](public/js/filter.js) recalculates the displayed prices in the browser when the GST switch changes. The stored price stays the same.

| To explore | Start here |
| --- | --- |
| Listing fields and categories | [Mongoose model](models/listing.js) · [Shared create and edit form](views/listings/fields.ejs) |
| Login, ownership and review permissions | [User routes](routes/user.js) · [Middleware](middleware.js) |
| Property photos and map markers | [Cloudinary storage](cloudConfig.js) · [Map script](public/js/map.js) |
| Ratings and comments | [Review routes](routes/review.js) · [Review controller](controllers/reviews.js) |
| Trip planning | [Property link](views/listings/show.ejs) · [WanderWise draft logic](https://github.com/AnupPandey04/WanderWise-AI---chatbot/blob/main/public/js/script.js) |

## Load testing

With WayWise running locally and k6 installed, run the [load test](tests/loadtest.js) in another terminal.

```bash
k6 run tests/loadtest.js
```

The script runs 100 virtual users for 30 seconds. Each user requests `GET /listings` and waits one second before repeating.

| Metric | Previously recorded local run |
| --- | ---: |
| HTTP requests | 1,676 |
| Failed requests | 0 |
| Average response time | 843.41 ms |
| Median response time | 763.40 ms |
| 95th percentile response time | 1.68 s |
| Throughput | 53.18 requests/s |

These figures predate the UI redesign and cover the listings HTML response only. The test excludes browser rendering, photo downloads, map tiles and AI requests.

---

Built by **Anup Pandey** · [GitHub](https://github.com/AnupPandey04) · [LinkedIn](https://www.linkedin.com/in/anup-pandey-/) · [MIT License](LICENSE)
