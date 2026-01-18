# 🌟 Project: Staybnb

## 1. Technology Used

### **Frontend**

* **HTML & CSS:** Build page layout and design
* **JavaScript:** Add interactivity (clicks, forms, dynamic features)
* **Bootstrap:** Make the website responsive on all devices
* **EJS:** Render dynamic content on web pages

---

### **Backend**

* **Node.js:** Run server-side code
* **Express.js:** Handle routes, requests, and responses

---

### **Database**

* **MongoDB:** Store application data
* **Mongoose:** Make working with MongoDB easier

---

### **Tools & Services**

* **Passport.js:** Secure user login
* **Cloudinary:** Store images online
* **Multer:** Handle file/image uploads
* **Mapbox:** Show maps and property locations
* **Joi:** Validate user input

---

## 2. ✨ Features

### 🔐 **Authentication & Authorization**

* Users can **sign up and log in securely**
* Passwords are **encrypted**
* Only listing owners can **edit or delete** their listings

---

### 🏠 **Listings Management**

* Users can **create, view, update, and delete listings**
* Listings include **images, price, description, and location**

---

### ⭐ **Reviews & Ratings**

* Users can **add reviews and ratings**
* **Only the review creator can delete their review**

---

### 🗺️ **Maps & Geocoding**

* Property locations shown on **interactive maps**
* Place names **automatically converted to coordinates**

---

### 🔍 **Search & Filter**

* Users can **search listings using keywords**
* Fast search with **optimized database queries**

---

### ✅ **Validation**

* Users get **instant feedback** for login, listing creation, or errors
* Backend **checks data before saving**

---

### 🖼️ **Image Upload**

* Upload images **safely**
* Images stored securely on **Cloudinary**

---

## 3. 🛠️ Installation Guide

### ✅ Prerequisites

Make sure you have installed:

* **Node.js** (LTS version)
* **MongoDB** (Local or Atlas)
* **Git**
* **Cloudinary account**
* **Mapbox account**

---

### 📥 Clone Repository

```bash
git clone https://github.com/rajvilandge/<your-repo-name>.git
cd <your-repo-name>
```

---

### 📦 Install Dependencies

**Basic setup**

```bash
npm init -y
```

**Backend & Server**

```bash
npm install express
```

**Database**

```bash
npm install mongoose
```

**Templating & Views**

```bash
npm install ejs ejs-mate
```

**Authentication & Security**

```bash
npm install passport passport-local passport-local-mongoose express-session connect-flash
```

**File & Image Upload**

```bash
npm install multer cloudinary multer-storage-cloudinary
```

**Validation**

```bash
npm install joi
```

**Maps & Location**

```bash
npm install @mapbox/mapbox-sdk
```

**Utilities & Middleware**

```bash
npm install method-override dotenv cookie-parser
```

**Frontend Helpers (Optional)**

```bash
npm install express-ejs-layouts
```

**All-in-One Install Shortcut**

```bash
npm install express mongoose ejs ejs-mate passport passport-local passport-local-mongoose express-session connect-flash multer cloudinary multer-storage-cloudinary joi @mapbox/mapbox-sdk method-override dotenv cookie-parser
```

---

### 🔐 Environment Variables

Create a `.env` file in the root directory:

```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_KEY=your_api_key
CLOUDINARY_SECRET=your_api_secret

MAPBOX_TOKEN=your_mapbox_token
ATLASDB_URL=your_mongodb_connection_string
SECRET=your_session_secret
```

---

### ▶️ Run the Application

```bash
node app.js
```

or

```bash
nodemon app.js
```

---

### 🌐 Open in Browser

```
http://localhost:3000
```

---

### ✅ Project is Ready

You can now:

* Sign up / log in
* Create property listings
* Upload images
* Add reviews
* View maps and search listings

---

Made with ❤️ by Rajvi Landge
