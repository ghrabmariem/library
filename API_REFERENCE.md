# 📡 API Reference & Database Schema

## 🌐 Base URL
```
http://localhost:3000
```

---

## 📚 Books Endpoints

### Get All Books
```
GET /books
```
**Response:**
```json
[
  {
    "id": 1,
    "title": "The Great Gatsby",
    "authors": ["F. Scott Fitzgerald"],
    "isbn": "9780743273565",
    "publishedDate": "1925-04-10",
    "pageCount": 180,
    "description": "...",
    "coverImage": "https://...",
    "categoryId": 1,
    "language": "English",
    "publisher": "Scribner",
    "averageRating": 4.2,
    "ratingsCount": 15,
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### Get Single Book
```
GET /books/:id
```
**Example:** `GET /books/1`

### Create Book
```
POST /books
Content-Type: application/json

{
  "title": "New Book Title",
  "authors": ["Author Name"],
  "isbn": "9780123456789",
  "publishedDate": "2024-01-01",
  "pageCount": 300,
  "description": "Book description",
  "coverImage": "https://...",
  "categoryId": 1,
  "language": "English",
  "publisher": "Publisher Name",
  "averageRating": 0,
  "ratingsCount": 0
}
```

### Update Book
```
PUT /books/:id
Content-Type: application/json

{
  "title": "Updated Title",
  "authors": ["Author Name"],
  ...
}
```
**Example:** `PUT /books/1`

### Delete Book
```
DELETE /books/:id
```
**Example:** `DELETE /books/1`

---

## 📖 Readings Endpoints

### Get All Readings
```
GET /readings
```
**Response:**
```json
[
  {
    "id": 1,
    "bookId": 1,
    "userId": 1,
    "status": "reading",
    "currentPage": 45,
    "progress": 25,
    "startDate": "2024-01-10T00:00:00Z",
    "finishDate": null,
    "notes": "Really enjoying this book"
  }
]
```

### Get Reading by Status
```
GET /readings?status=reading
GET /readings?status=to-read
GET /readings?status=completed
GET /readings?status=abandoned
```

### Get Reading by User
```
GET /readings?userId=1
```

### Get Reading by Book & User
```
GET /readings?bookId=1&userId=1
```

### Create Reading
```
POST /readings
Content-Type: application/json

{
  "bookId": 1,
  "userId": 1,
  "status": "to-read",
  "currentPage": 0,
  "progress": 0,
  "startDate": "2024-01-15T00:00:00Z",
  "finishDate": null,
  "notes": ""
}
```

### Update Reading
```
PUT /readings/:id
Content-Type: application/json

{
  "status": "reading",
  "currentPage": 50,
  "progress": 28,
  "notes": "Updated notes"
}
```
**Example:** `PUT /readings/1`

### Delete Reading
```
DELETE /readings/:id
```
**Example:** `DELETE /readings/1`

---

## ⭐ Reviews Endpoints

### Get All Reviews
```
GET /reviews
```
**Response:**
```json
[
  {
    "id": 1,
    "bookId": 1,
    "userId": 1,
    "userName": "John Doe",
    "rating": 5,
    "title": "Excellent Book!",
    "content": "This book was amazing...",
    "helpful": 12,
    "createdAt": "2024-01-15T14:30:00Z",
    "updatedAt": "2024-01-15T14:30:00Z"
  }
]
```

### Get Reviews by Book
```
GET /reviews?bookId=1
```

### Create Review
```
POST /reviews
Content-Type: application/json

{
  "bookId": 1,
  "userId": 1,
  "userName": "John Doe",
  "rating": 5,
  "title": "Great Review",
  "content": "This is a detailed review...",
  "helpful": 0
}
```

### Update Review
```
PUT /reviews/:id
Content-Type: application/json

{
  "rating": 4,
  "title": "Updated Title",
  "content": "Updated review content...",
  "helpful": 5
}
```
**Example:** `PUT /reviews/1`

### Delete Review
```
DELETE /reviews/:id
```
**Example:** `DELETE /reviews/1`

---

## 📂 Categories Endpoints

### Get All Categories
```
GET /categories
```
**Response:**
```json
[
  {
    "id": 1,
    "name": "Fiction",
    "description": "Fictional stories and novels",
    "icon": "📖",
    "color": "blue"
  }
]
```

### Sample Categories
- Fiction (📖)
- Science-Fiction (🚀)
- Mystery (🔍)
- Romance (💕)
- Non-Fiction (📚)

---

## 👥 Users Endpoints

### Get All Users
```
GET /users
```
**Response:**
```json
[
  {
    "id": 1,
    "email": "user@library.com",
    "name": "John Doe",
    "role": "user",
    "avatar": "https://...",
    "joinDate": "2024-01-01T00:00:00Z"
  },
  {
    "id": 2,
    "email": "admin@library.com",
    "name": "Admin User",
    "role": "admin",
    "avatar": "https://...",
    "joinDate": "2024-01-01T00:00:00Z"
  }
]
```

### Get Single User
```
GET /users/:id
```
**Example:** `GET /users/1`

### Create User
```
POST /users
Content-Type: application/json

{
  "email": "newuser@library.com",
  "name": "New User",
  "role": "user",
  "avatar": "https://...",
  "joinDate": "2024-01-15T00:00:00Z"
}
```

### Update User
```
PUT /users/:id
Content-Type: application/json

{
  "name": "Updated Name",
  "role": "admin"
}
```
**Example:** `PUT /users/1`

### Delete User
```
DELETE /users/:id
```
**Example:** `DELETE /users/1`

---

## 📊 Data Models

### Book Model
```typescript
interface Book {
  id: number;
  title: string;
  authors: string[];
  isbn: string;                    // 10 or 13 digits
  publishedDate: string;          // ISO date
  pageCount: number;              // Positive integer
  description: string;
  coverImage: string;             // URL
  categoryId: number;             // FK to Category
  language: string;
  publisher: string;
  averageRating: number;          // 0-5
  ratingsCount: number;
  createdAt: string;              // ISO datetime
  updatedAt: string;              // ISO datetime
}
```

### Reading Model
```typescript
interface Reading {
  id: number;
  bookId: number;                 // FK to Book
  userId: number;                 // FK to User
  status: 'to-read' | 'reading' | 'completed' | 'abandoned';
  currentPage: number;            // 0 to Book.pageCount
  progress: number;               // 0-100 percentage
  startDate: string | null;       // ISO date
  finishDate: string | null;      // ISO date
  notes: string;
}
```

### Review Model
```typescript
interface Review {
  id: number;
  bookId: number;                 // FK to Book
  userId: number;                 // FK to User
  userName: string;
  rating: number;                 // 1-5
  title: string;
  content: string;
  helpful: number;                // Count of helpful votes
  createdAt: string;              // ISO datetime
  updatedAt: string;              // ISO datetime
}
```

### Category Model
```typescript
interface Category {
  id: number;
  name: string;
  description: string;
  icon: string;                   // Emoji or icon name
  color: string;                  // Color name or hex
}
```

### User Model
```typescript
interface User {
  id: number;
  email: string;
  name: string;
  role: 'user' | 'admin';
  avatar?: string;                // URL
  joinDate: string;               // ISO date
}
```

---

## 🔍 Query Filters

JSON Server supports these query parameters:

### Filtering
```
/books?categoryId=1
/readings?userId=1&status=reading
/reviews?bookId=1
/users?role=admin
```

### Pagination
```
/books?_page=1&_limit=10
/readings?_page=2&_limit=20
```

### Sorting
```
/books?_sort=title&_order=asc
/reviews?_sort=rating&_order=desc
/readings?_sort=createdAt&_order=desc
```

### Search
```
/books?q=gatsby
/users?q=admin
```

### Full Text Search (multiple fields)
```
/books?title_like=great
/users?email_like=admin
```

---

## 💻 Example HTTP Requests

### Using curl

**Get all books:**
```bash
curl http://localhost:3000/books
```

**Get single book:**
```bash
curl http://localhost:3000/books/1
```

**Create a book:**
```bash
curl -X POST http://localhost:3000/books \
  -H "Content-Type: application/json" \
  -d '{
    "title": "New Book",
    "authors": ["Author"],
    "isbn": "1234567890",
    "publishedDate": "2024-01-15",
    "pageCount": 200,
    "description": "Description",
    "coverImage": "url",
    "categoryId": 1,
    "language": "English",
    "publisher": "Publisher",
    "averageRating": 0,
    "ratingsCount": 0
  }'
```

**Update a book:**
```bash
curl -X PUT http://localhost:3000/books/1 \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Updated Title"
  }'
```

**Delete a book:**
```bash
curl -X DELETE http://localhost:3000/books/1
```

### Using Fetch API (JavaScript)

```javascript
// Get books
fetch('http://localhost:3000/books')
  .then(res => res.json())
  .then(data => console.log(data));

// Create reading
fetch('http://localhost:3000/readings', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    bookId: 1,
    userId: 1,
    status: 'reading',
    currentPage: 50,
    progress: 28
  })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### Using Angular HttpClient

```typescript
constructor(private http: HttpClient) {}

// Get books
this.http.get<Book[]>('http://localhost:3000/books')
  .subscribe(books => console.log(books));

// Create book
const newBook: Book = {
  title: 'New Book',
  authors: ['Author'],
  // ... other fields
};

this.http.post<Book>('http://localhost:3000/books', newBook)
  .subscribe(book => console.log(book));

// Update book
this.http.put<Book>('http://localhost:3000/books/1', updatedBook)
  .subscribe(book => console.log(book));

// Delete book
this.http.delete('http://localhost:3000/books/1')
  .subscribe(() => console.log('Deleted'));
```

---

## 🔐 Authentication Note

This demo uses a simple mock authentication system. In production, you would:

1. Implement proper JWT token-based authentication
2. Add secure password hashing
3. Validate tokens on protected endpoints
4. Implement refresh token mechanism
5. Add CORS properly configured

Current demo auth:
- Stored in browser localStorage
- Session persists across page reloads
- No actual backend validation (client-side only)

---

## 📈 Response Status Codes

| Code | Meaning |
|------|---------|
| 200 | OK - Request successful |
| 201 | Created - Resource created successfully |
| 204 | No Content - Successful DELETE |
| 400 | Bad Request - Invalid request data |
| 404 | Not Found - Resource doesn't exist |
| 500 | Server Error - Server-side error |

---

## 🚀 Recommended Testing Order

1. **GET /books** - Verify server is running
2. **GET /books/1** - Get single book with resolver
3. **POST /readings** - Create a reading
4. **PUT /readings/1** - Update reading progress
5. **GET /reviews?bookId=1** - Get book reviews
6. **POST /reviews** - Create a review
7. **GET /users** - Get all users
8. **PUT /users/1** - Update user role
9. **DELETE /books/:id** - Delete a book (after testing)

---

## 🧪 Sample Data Reference

### Available Books (db.json)
```json
Books with IDs: 1-5
- The Great Gatsby (ID: 1)
- To Kill a Mockingbird (ID: 2)
- 1984 (ID: 3)
- Brave New World (ID: 4)
- The Catcher in the Rye (ID: 5)
```

### Demo Users
```json
{
  "id": 1,
  "email": "user@library.com",
  "password": "user123",
  "role": "user"
},
{
  "id": 2,
  "email": "admin@library.com",
  "password": "admin123",
  "role": "admin"
}
```

### Categories
```json
1. Fiction (📖)
2. Science-Fiction (🚀)
3. Mystery (🔍)
4. Romance (💕)
5. Non-Fiction (📚)
```

---

## 📚 Resources

- **JSON Server Docs**: https://github.com/typicode/json-server
- **HTTP Status Codes**: https://httpwg.org/specs/rfc7231.html#status.codes
- **REST API Guide**: https://restfulapi.net
- **Angular HttpClient**: https://angular.dev/guide/http

---

*API Reference v1.0 - Library Management System*
