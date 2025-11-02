#  CyberWell Notes - Modern Full Stack Application


## **Quick Start**

### Prerequisites
- **Python 3.8+** with pip
- **Node.js 16+** with npm
- **Git** (optional)

### Backend Setup (Terminal 1)

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# macOS/Linux:
source venv/bin/activate
# Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start server
uvicorn main:app --reload
```

**Backend runs on:** `http://localhost:8000`  
**API Docs:** `http://localhost:8000/docs`

### Frontend Setup (Terminal 2)

```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

**Frontend runs on:** `http://localhost:5173`

### Test the Application

1. Open `http://localhost:5173`
2. Login with:
   - **Email:** `admin@cyberwell.org`
   - **Password:** `admin123`
3. Create, edit, and delete notes!

## 📚 **API Documentation**

### Authentication Endpoints

#### `POST /auth/login`
Authenticate user and get JWT token

**Request:**
```json
{
  "email": "admin@cyberwell.org",
  "password": "admin123"
}
```

**Response:**
```json
{
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

#### `GET /auth/me`
Get current user info (requires authentication)

### Notes Endpoints

All note endpoints require JWT authentication via `Authorization: Bearer <token>` header.

#### `GET /notes`
Get all user's notes

#### `GET /notes/{id}`
Get specific note by ID

#### `POST /notes`
Create new note

**Request:**
```json
{
  "title": "My Note",
  "content": "Note content here"
}
```

#### `PUT /notes/{id}`
Update existing note

**Request:**
```json
{
  "title": "Updated Title",
  "content": "Updated content"
}
```

#### `DELETE /notes/{id}`
Delete note

### Statistics Endpoint

#### `GET /stats`
Get user statistics (requires authentication)

### Using cURL

```bash
# Login
TOKEN=$(curl -X POST http://localhost:8000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@cyberwell.org","password":"admin123"}' \
  | jq -r '.access_token')

# Get notes
curl http://localhost:8000/notes \
  -H "Authorization: Bearer $TOKEN"

# Create note
curl -X POST http://localhost:8000/notes \
  -H "Authorization: Bearer $TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","content":"Test content"}'
```

### Backend Issues

**Port already in use:**
```bash
uvicorn main:app --reload --port 8001
```

**Module not found:**
```bash
pip install -r requirements.txt --force-reinstall
```

### Frontend Issues

**Dependencies error:**
```bash
rm -rf node_modules package-lock.json
npm install
```

