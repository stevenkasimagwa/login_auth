# Database Setup & Management

## Overview
This folder contains the database schema and setup instructions for the Login Authentication System project.

## Database Configuration
- **Database Name**: `login_db`
- **Engine**: MySQL 8.0+
- **Charset**: utf8mb4 (supports international characters)
- **Collation**: utf8mb4_unicode_ci

## Files in This Folder

### schema.sql
Complete database schema including:
- Database creation
- Table structure (users table)
- Indexes for optimization
- Sample queries for reference
- Documentation and comments

## Setup Instructions

### 1. Create Database from Schema
```bash
# Using MySQL command line
mysql -h localhost -u [YOUR_DB_USER] -p < schema.sql

# Or import in MySQL Workbench/phpMyAdmin
```

### 2. Verify Installation
```bash
# Connect to database
mysql -h localhost -u [YOUR_DB_USER] -p login_db

# List tables
SHOW TABLES;

# View users table structure
DESCRIBE users;
```

## Database Credentials
Update `.env` file:
```
DB_HOST = localhost
DB_USER = [YOUR_DB_USER] eg "root"
DB_PASSWORD = [YOUR_DB_PASSWORD]
DB_NAME = login_db
```

## Users Table Structure

| Column | Type | Constraints | Purpose |
|--------|------|-------------|---------|
| id | INT | AUTO_INCREMENT, PRIMARY KEY | Unique user identifier |
| Full Name | VARCHAR(300) | NOT NULL | User's display name |
| Email | VARCHAR(300) | NOT NULL, UNIQUE | User's email (login credential) |
| Password | VARCHAR(300) | NOT NULL | User's password |
| created_at | TIMESTAMP | DEFAULT CURRENT_TIMESTAMP | Account creation time |
| updated_at | TIMESTAMP | ON UPDATE CURRENT_TIMESTAMP | Last update time |

## Common Operations

### Insert New User
```sql
INSERT INTO users (`Full Name`, Email, Password) 
VALUES ('John Doe', 'john@example.com', 'password123');
```

### Login Query (Used by Backend)
```sql
SELECT * FROM users WHERE Email = 'john@example.com';
```

### Update User Name
```sql
UPDATE users SET `Full Name` = 'Jane Doe' WHERE Email = 'jane@example.com';
```

### Delete User
```sql
DELETE FROM users WHERE Email = 'john@example.com';
```

### View All Users
```sql
SELECT id, `Full Name`, Email, created_at FROM users;
```

## Security Notes

**IMPORTANT**: This project stores passwords in **plaintext for educational purposes only**.

### Production Best Practices:
1. **Hash Passwords**: Use `bcrypt`, `argon2`, or `scrypt`
2. **Use HTTPS**: Encrypt data in transit
3. **Add Authentication**: Implement JWT tokens or sessions
4. **Input Validation**: Sanitize all inputs to prevent SQL injection
5. **Rate Limiting**: Prevent brute force attacks
6. **CORS Protection**: Configure CORS properly

## Migration & Backup


## Related Files
- `.env` - Database connection configuration
- `src/server.js` - Express server setup
- `src/auth.js` - Authentication routes

## Contact & Support
For issues or questions, refer to the project documentation or contact @colion.
