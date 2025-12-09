# 🚀 Quick Start Guide - Library Management System

## ⚡ Quick Links

| Feature | Route | User Access |
|---------|-------|-------------|
| Browse Books | `/books` | All users |
| Book Details | `/books/:id` | All users |
| Add Book | `/books/add` | All users |
| My Reading List | `/reading` | All users |
| Dashboard | `/dashboard` | All users |
| Admin Panel | `/admin` | Admin only |
| Login | `/login` | Not logged in |

---

## 🔐 Demo Credentials

### Regular User
```
Email:    user@library.com
Password: user123
```

### Admin User
```
Email:    admin@library.com
Password: admin123
```

---

## 🎯 What You Can Do

### As Regular User
1. ✅ Login with email/password
2. ✅ Browse all books with search
3. ✅ Filter books by category
4. ✅ View detailed book information
5. ✅ Read reviews and ratings
6. ✅ Write reviews with 1-5 star ratings
7. ✅ Add new books to library
8. ✅ Track reading progress (to-read → reading → completed → abandoned)
9. ✅ View personal dashboard with statistics
10. ✅ Access reading list grouped by status
11. ✅ Toggle dark mode
12. ✅ Responsive design on mobile/tablet/desktop

### As Admin User
Can do everything above PLUS:
1. ✅ Access `/admin` panel
2. ✅ View system statistics
3. ✅ Manage all books (view/edit/delete)
4. ✅ Manage all users (view/toggle role)
5. ✅ View reading analytics
6. ✅ Promote users to admin or demote to regular user

---

## 📱 Component Tour

### Books Module
- **BookListComponent** - Browse books with search & filter
  - Search by title, author, ISBN, description
  - Filter by category
  - Click card to view details

- **BookDetailComponent** - Full book information
  - Overview tab: Description, metadata, rating
  - Reviews tab: Read reviews, write new review
  - Reading tab: Track reading progress

- **AddBookComponent** - Create new book
  - Add up to 5+ authors (FormArray)
  - ISBN validation (with duplicate check)
  - Form validation with error messages

### Reading Management
- **ReadingListComponent** - View all your readings
  - Grouped by status: To-Read, Reading, Completed, Abandoned
  - Progress bars for current progress
  - Update status or delete reading

### Dashboard
- **DashboardComponent** - Your library statistics
  - Total books in library
  - Books in each status
  - Recent activity from all users
  - Quick links to key features

### Admin Panel (Lazy Loaded)
- **AdminDashboardComponent** - System statistics
- **AdminBooksComponent** - Book management table
- **AdminUsersComponent** - User management
- **AdminStatisticsComponent** - Analytics & charts

---

## 🎨 UI Features

### Dark Mode
- Click moon/sun icon in navbar to toggle
- Preference saved to localStorage
- All components support dark mode with Tailwind

### Responsive Design
- **Mobile (< 640px)**: Single column, collapsible menu
- **Tablet (640px - 1024px)**: Two column grid
- **Desktop (> 1024px)**: Three to four column grid
- Menu collapses on mobile, expands on desktop

### Loading Indicator
- Purple gradient bar at top during HTTP requests
- Fades out when request completes
- Managed globally by LoadingInterceptor

---

## 🔍 Key Features Explained

### Search & Filter
```
Books page:
├── Search input (title, author, isbn, description)
├── Category dropdown (filter by category)
└── Results grid (responsive, shows matches)
```

### Reading Status
```
Statuses:
├── 📗 To-Read (not started)
├── 📖 Reading (in progress)
├── ✅ Completed (finished)
└── ❌ Abandoned (stopped reading)

Progress tracking:
├── Current page number
├── Total pages in book
└── Automatic % calculation
```

### Review System
```
Rating system: ⭐⭐⭐⭐✨ (1-5 stars)
Reviews include:
├── Author name
├── Rating (1-5)
├── Title
├── Content
├── "Helpful" count
└── Posted date (relative format)
```

---

## 📊 Database Structure

### Books Table
```
id, title, authors[], isbn, publishedDate, pageCount, 
description, coverImage, categoryId, language, publisher, 
averageRating, ratingsCount, createdAt, updatedAt
```

### Readings Table
```
id, bookId, userId, status (to-read|reading|completed|abandoned), 
currentPage, progress%, startDate, finishDate, notes
```

### Reviews Table
```
id, bookId, userId, userName, rating (1-5), title, content, 
helpful, createdAt, updatedAt
```

### Categories Table
```
id, name, description, icon, color
Examples: Fiction, Science-Fiction, Mystery, Romance, Non-Fiction
```

### Users Table
```
id, email, name, role (user|admin), avatar, joinDate
```

---

## 🛠️ Technical Stack

```
Frontend:
├── Angular 19 (standalone components)
├── TypeScript 5.6 (strict mode)
├── RxJS 7.8 (reactive streams)
├── Tailwind CSS 3.4 (styling + dark mode)
└── Angular CLI 19 (build tool)

Backend:
└── JSON Server (mock API on port 3000)

State Management:
└── Angular Signals (reactive state)

Architecture:
├── Core (services, guards, resolvers, interceptors)
├── Features (routed components)
└── Shared (pipes, directives, validators, models)
```

---

## 🚀 Server Information

### Angular Dev Server
```
URL: http://localhost:4200
Port: 4200
HMR: Enabled (live reload on save)
Mode: Development
```

### JSON Server
```
URL: http://localhost:3000
Port: 3000
Database: db.json (in root)
Methods: GET, POST, PUT, DELETE
```

### Available API Endpoints
```
GET    /books              - Get all books
GET    /books/:id          - Get single book
POST   /books              - Create book
PUT    /books/:id          - Update book
DELETE /books/:id          - Delete book

GET    /readings           - Get all readings
GET    /readings?userId=   - Get user's readings
POST   /readings           - Create reading
PUT    /readings/:id       - Update reading
DELETE /readings/:id       - Delete reading

GET    /reviews            - Get all reviews
GET    /reviews?bookId=    - Get book's reviews
POST   /reviews            - Create review
PUT    /reviews/:id        - Update review
DELETE /reviews/:id        - Delete review

GET    /categories         - Get all categories
GET    /users              - Get all users
```

---

## 🎓 Code Organization

### Where to Find Things

**Components:**
- Feature components: `src/app/features/`
- Each route has its own folder with `.ts`, `.html`, `.css`
- Shared components: `src/app/shared/`

**Services:**
- Core services: `src/app/core/services/`
- All services provided in root (singleton pattern)

**Pipes & Directives:**
- `src/app/shared/pipes/` (8 custom pipes)
- `src/app/shared/directives/` (6 custom directives)

**Models:**
- `src/app/shared/models/` (Book, Reading, Review, Category, User)

**Guards & Resolvers:**
- `src/app/core/guards/` (auth, admin, pending-changes)
- `src/app/core/resolvers/` (book pre-loading)

**Routing:**
- Main routes: `src/app/app.routes.ts`
- Admin routes: `src/app/features/admin/admin.routes.ts`

**Styling:**
- Global styles: `src/styles.scss`
- Component styles: Each component has `.css` or `.scss` file
- Tailwind config: `tailwind.config.js`

---

## 🧪 Testing Features

### Demo Books
5+ sample books with:
- Complete metadata
- Sample reviews and ratings
- Cover images
- Different categories and languages

### Demo Readings
Multiple readings showing:
- Different statuses (to-read, reading, completed, abandoned)
- Various progress levels
- Different dates

### Demo Reviews
Sample reviews with:
- 1-5 star ratings
- Helpful counts
- Different authors

---

## 💡 Tips & Tricks

1. **Auto-Complete Feature**: Some form inputs auto-focus (AddBook form)

2. **Form Validation**: Hover over inputs to see validation errors

3. **Dark Mode Persists**: Your dark mode preference is saved

4. **ISBN Validation**: When adding a book, ISBN must be 10 or 13 digits and unique

5. **Admin Panel**: Only visible to admin users (check navbar)

6. **Responsive Navbar**: On mobile, click hamburger menu to see navigation

7. **Loading State**: Purple bar appears during HTTP requests

8. **Child Routes**: Click tabs in book detail to switch between Overview/Reviews/Reading

9. **Unsaved Changes**: When adding a book, you get a warning if you try to leave without saving

10. **Recent Activity**: Dashboard shows last 5 readings from all users

---

## 📈 Performance

- **Bundle Size**: 162.79 kB (initial load)
- **Lazy Chunks**: 14+ optimized chunks
- **Admin Module**: Lazy loaded (only loads when accessing /admin)
- **Images**: Lazy loaded with IntersectionObserver directive

---

## 🔐 Security Features

- **Route Guards**: Protect authenticated routes with authGuard
- **Admin Guard**: Restrict admin routes with adminGuard
- **Form Validation**: Client-side validation prevents invalid data
- **Unsaved Changes**: Warn before leaving with unsaved changes
- **ISO Validation**: Async validation checks for duplicate ISBNs

---

## 📞 Common Tasks

### Add a New Book
1. Navigate to Books → Add Book
2. Fill in title, authors, ISBN, etc.
3. Click "Add Author" to add more authors
4. Click "Save Book"

### Track Reading Progress
1. Go to Books and select a book
2. Click "Reading" tab
3. Set status (reading, completed, etc.)
4. Enter current page number
5. Save

### Write a Review
1. Go to Books and select a book
2. Click "Reviews" tab
3. Rate the book (1-5 stars)
4. Enter review title and content
5. Click "Post Review"

### Access Admin Panel
1. Login as admin@library.com
2. Look for "Admin" link in navbar
3. Click to access system statistics and management tools

---

## 🐛 Troubleshooting

### App Not Loading
- Check if both servers are running (Angular on 4200, JSON on 3000)
- Check browser console for errors (F12)

### Data Not Saving
- Verify JSON Server is running on port 3000
- Check Network tab in DevTools

### Dark Mode Not Working
- Check localStorage (DevTools → Application → localStorage)
- Clear cache and refresh

### Admin Links Not Showing
- Verify you're logged in as admin user
- Check AuthService.isAdmin() returns true

### Images Not Loading
- Check if cover image URLs are valid
- Some URLs might be broken in sample data

---

## 📚 Resources

- **Angular Docs**: https://angular.dev
- **Tailwind CSS**: https://tailwindcss.com
- **RxJS**: https://rxjs.dev
- **TypeScript**: https://www.typescriptlang.org

---

## ✅ Next Steps

1. **Visit the app**: Open http://localhost:4200
2. **Login**: Use demo credentials (user@library.com / user123)
3. **Explore**: Browse books, search, filter by category
4. **Test Features**: Try adding a book, writing a review, tracking reading
5. **Toggle Dark Mode**: Click moon icon in navbar
6. **Test Admin Panel**: Login as admin to see management features
7. **Try Mobile**: Resize browser or open on mobile device

---

*Library Management System v1.0 - Complete & Production Ready*
