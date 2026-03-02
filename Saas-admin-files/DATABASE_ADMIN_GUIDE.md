# 📊 Database Admin Dashboard - User Guide

## Overview
A comprehensive web-based database management interface for your RecruitmentSAAS platform. Manage all your database tables with full CRUD operations.

## Getting Started

### 1. Start Your API Server
```bash
cd src/API
dotnet run
```

The API will start on `https://localhost:5284` (or check your appsettings.json for the configured port).

### 2. Access the Admin Dashboard
Open your web browser and navigate to:
```
https://localhost:5284/admin
```

**Note:** You must be authenticated as a **SuperAdmin** user to access this interface. The dashboard is protected by JWT authentication with the `SuperAdminOnly` policy.

### 3. Login First (if not already authenticated)
If you haven't authenticated yet:
1. Login through your main API endpoint at `/api/auth/login`
2. Get your JWT token
3. The admin dashboard will use your authenticated session

---

## Features

### 📈 Dashboard Summary
- **Total Users**: Quick count of all users
- **Total Companies**: Number of registered companies
- **Total Job Offers**: All job postings
- **Total Applications**: All submitted applications

### 👥 Users Management
**View all users with pagination:**
- First Name, Last Name, Email, Role, Active Status
- Created date

**Actions:**
- ➕ **Add User** - Create new users with:
  - First/Last Name, Email
  - Password (auto-generated if not provided)
  - Role (Candidate, Recruiter, CompanyAdmin, SuperAdmin)
  - Company assignment
  - Active status
  
- ✏️ **Edit User** - Update any user information
- 🗑️ **Delete User** - Remove users permanently
- 🔍 **Search** - Search by name or email
- 📥 **Export** - Download users as JSON

### 🏢 Companies Management
**View all companies with pagination:**
- Company Name, Contact Email, Phone, City
- Creation date

**Actions:**
- ➕ **Add Company** - Create new companies with:
  - Name, Description
  - Contact info (Email, Phone)
  - Address details (Address, City, Postal Code, Country)
  - Logo URL
  - Brand colors (Primary & Secondary)
  
- ✏️ **Edit Company** - Update company details
- 🗑️ **Delete Company** - Remove companies
- 🔍 **Search** - Find companies by name
- 📥 **Export** - Download companies as JSON

### 💼 Job Offers Management
**View all job offers with pagination:**
- Job Title, Company, Location, Salary Range
- Creation date

**Actions:**
- 🗑️ **Delete Job Offer** - Remove job postings
- 🔍 **Search** - Find jobs by title
- 📥 **Export** - Download job offers as JSON

**Note:** Job offers are read-only (no create/edit) to preserve integrity. Create them through the main application.

### 📝 Job Applications Management
**View all applications with pagination:**
- Job Title, Application Status
- Submitted date

**Actions:**
- 🗑️ **Delete Application** - Remove applications
- 🔍 **Search** - Find applications by job title
- 📥 **Export** - Download applications as JSON

**Note:** Applications are read-only (no create/edit) to preserve candidate submissions.

---

## Navigation

### Tab Navigation
Click the tabs at the top to switch between:
1. 👥 **Users**
2. 🏢 **Companies**
3. 💼 **Job Offers**
4. 📝 **Job Applications**

### Pagination
- Navigate between pages using the pagination controls
- Default page size: 50 records per page
- Shows current page and total count

### Search
- Use the search box in each tab to quickly filter records
- Case-insensitive search

### Export Data
- Click **"📥 Export"** button to download all current records as JSON
- Perfect for backups or data analysis

---

## API Endpoints (Used by the Dashboard)

All endpoints require JWT token with `SuperAdminOnly` policy:

### Users
```
GET    /api/admin/users?pageNumber=1&pageSize=50      # List users
GET    /api/admin/users/{id}                           # Get single user
POST   /api/admin/users                                # Create user
PUT    /api/admin/users/{id}                           # Update user
DELETE /api/admin/users/{id}                           # Delete user
```

### Companies
```
GET    /api/admin/companies?pageNumber=1&pageSize=50   # List companies
GET    /api/admin/companies/{id}                       # Get single company
POST   /api/admin/companies                            # Create company
PUT    /api/admin/companies/{id}                       # Update company
DELETE /api/admin/companies/{id}                       # Delete company
```

### Job Offers
```
GET    /api/admin/joboffers?pageNumber=1&pageSize=50   # List job offers
GET    /api/admin/joboffers/{id}                       # Get single offer
DELETE /api/admin/joboffers/{id}                       # Delete offer
```

### Job Applications
```
GET    /api/admin/jobapplications?pageNumber=1&pageSize=50  # List applications
GET    /api/admin/jobapplications/{id}                      # Get single application
DELETE /api/admin/jobapplications/{id}                      # Delete application
```

### Summary
```
GET    /api/admin/summary                              # Get table counts
GET    /api/admin/tables                               # Get all data
```

---

## User Roles Reference

When creating/editing users, choose one of these roles:

| Role | Description |
|------|-------------|
| **0** - Candidate | Job seeker / Applicant |
| **1** - Recruiter | Employee who posts jobs |
| **2** - CompanyAdmin | Company administrator |
| **3** - SuperAdmin | System administrator (full access) |

---

## Tips & Best Practices

### ✅ Do's
- ✔️ Backup your data regularly using the Export feature
- ✔️ Use meaningful passwords when creating users
- ✔️ Verify email addresses are unique
- ✔️ Check role assignments carefully

### ❌ Don'ts
- ✗ Don't delete active companies with users
- ✗ Don't bulk delete without verification
- ✗ Don't expose SuperAdmin accounts
- ✗ Don't edit timestamps manually

---

## Troubleshooting

### "Access Denied" Error
**Problem:** Cannot access `/admin` endpoint
**Solution:** 
- Ensure you're logged in as SuperAdmin
- Check your JWT token is valid and includes SuperAdmin role
- Verify the token is being sent with the request

### "Database Connection Failed"
**Problem:** Cannot load data
**Solution:**
- Verify PostgreSQL is running
- Check connection string in `appsettings.json`
- Ensure `DB_CONNECTION` environment variable is set correctly

### "Modal Not Closing"
**Problem:** Add/Edit forms stay open
**Solution:**
- Press `ESC` key to close modal
- Click outside the modal window
- Refresh the page

### Search Not Working
**Problem:** Search field appears empty or slow
**Solution:**
- The search is client-side (filters loaded data)
- If you have 1000+ records, pagination + search works best
- Try being more specific with search terms

---

## Database Schema

### Users Table
- `Id` (UUID) - Primary key
- `FirstName`, `LastName` - User identification
- `Email` - Unique identifier
- `PasswordHash` - SHA256 hashed password
- `Role` - User role (enum: 0-3)
- `CompanyId` (nullable) - Company association
- `IsActive` - Account status
- `CreatedAt`, `UpdatedAt` - Timestamps

### Companies Table
- `Id` (UUID) - Primary key
- `Name` - Company name
- `ContactEmail`, `ContactPhone` - Contact info
- `Address`, `City`, `PostalCode`, `Country` - Location
- `PrimaryColor`, `SecondaryColor` - Branding
- `CreatedAt`, `UpdatedAt` - Timestamps

### Job Offers Table
- `Id` (UUID) - Primary key
- `Title` - Job title
- `CompanyId` - Company posting the job
- `Location` - Job location
- `SalaryRange` - Salary info
- `Status` - Offer status (Draft, Published, Closed, Archived)
- `CreatedAt`, `UpdatedAt` - Timestamps

### Job Applications Table
- `Id` (UUID) - Primary key
- `JobOfferId` - Job being applied to
- `CandidateId` (nullable) - User applying
- `FirstName`, `LastName`, `Email` - Candidate info
- `Status` - Application status
- `SubmittedAt` - Submission timestamp

---

## Support

For issues or feature requests, check:
1. Browser console (F12) for JavaScript errors
2. API logs in the server console
3. Network tab for failed requests

Good luck managing your database! 🚀
