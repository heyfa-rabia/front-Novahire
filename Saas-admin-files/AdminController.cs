using System;
using System.Collections.Generic;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Threading.Tasks;
using Domain.Entities;
using Infrastructure.Data;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    // [Authorize(Policy = "SuperAdminOnly")]  // Commented out for development testing
    public class AdminController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        public AdminController(ApplicationDbContext context)
        {
            _context = context;
        }

        // Get all tables data
        [HttpGet("tables")]
        public async Task<IActionResult> GetAllTablesData()
        {
            var data = new
            {
                users = await _context.Users.ToListAsync(),
                companies = await _context.Companies.ToListAsync(),
                jobOffers = await _context.JobOffers.ToListAsync(),
                jobApplications = await _context.JobApplications.ToListAsync()
            };
            return Ok(data);
        }

        // Get table summary (counts)
        [HttpGet("summary")]
        public async Task<IActionResult> GetTablesSummary()
        {
            var summary = new
            {
                totalUsers = await _context.Users.CountAsync(),
                totalCompanies = await _context.Companies.CountAsync(),
                totalJobOffers = await _context.JobOffers.CountAsync(),
                totalJobApplications = await _context.JobApplications.CountAsync()
            };
            return Ok(summary);
        }

        // ==================== USERS ====================

        [HttpGet("users")]
        public async Task<IActionResult> GetUsers([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 50)
        {
            var users = await _context.Users
                .AsNoTracking()
                .OrderByDescending(u => u.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
            
            var total = await _context.Users.CountAsync();
            return Ok(new { data = users, total, pageNumber, pageSize });
        }

        [HttpGet("users/{id}")]
        public async Task<IActionResult> GetUserById(Guid id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();
            return Ok(user);
        }

        [HttpPost("users")]
        public async Task<IActionResult> CreateUser([FromBody] CreateUserDto dto)
        {
            var user = new User
            {
                Id = Guid.NewGuid(),
                FirstName = dto.FirstName,
                LastName = dto.LastName,
                Email = dto.Email,
                PasswordHash = HashPassword(dto.Password ?? "DefaultPassword123!"),
                Role = dto.Role,
                CompanyId = dto.CompanyId,
                IsActive = dto.IsActive ?? true,
                EmailConfirmed = false
            };

            _context.Users.Add(user);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetUserById), new { id = user.Id }, user);
        }

        [HttpPut("users/{id}")]
        public async Task<IActionResult> UpdateUser(Guid id, [FromBody] UpdateUserDto dto)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            user.FirstName = dto.FirstName ?? user.FirstName;
            user.LastName = dto.LastName ?? user.LastName;
            user.Email = dto.Email ?? user.Email;
            user.Role = dto.Role ?? user.Role;
            user.CompanyId = dto.CompanyId ?? user.CompanyId;
            user.IsActive = dto.IsActive ?? user.IsActive;

            _context.Users.Update(user);
            await _context.SaveChangesAsync();
            return Ok(user);
        }

        [HttpDelete("users/{id}")]
        public async Task<IActionResult> DeleteUser(Guid id)
        {
            var user = await _context.Users.FindAsync(id);
            if (user == null) return NotFound();

            _context.Users.Remove(user);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // ==================== COMPANIES ====================

        [HttpGet("companies")]
        public async Task<IActionResult> GetCompanies([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 50)
        {
            var companies = await _context.Companies
                .AsNoTracking()
                .OrderByDescending(c => c.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
            
            var total = await _context.Companies.CountAsync();
            return Ok(new { data = companies, total, pageNumber, pageSize });
        }

        [HttpGet("companies/{id}")]
        public async Task<IActionResult> GetCompanyById(Guid id)
        {
            var company = await _context.Companies
                .Include(c => c.Users)
                .FirstOrDefaultAsync(c => c.Id == id);
            if (company == null) return NotFound();
            return Ok(company);
        }

        [HttpPost("companies")]
        public async Task<IActionResult> CreateCompany([FromBody] CreateCompanyDto dto)
        {
            var company = new Company
            {
                Id = Guid.NewGuid(),
                Name = dto.Name,
                Description = dto.Description,
                ContactEmail = dto.ContactEmail,
                ContactPhone = dto.ContactPhone,
                Address = dto.Address,
                City = dto.City,
                PostalCode = dto.PostalCode,
                Country = dto.Country,
                LogoUrl = dto.LogoUrl,
                PrimaryColor = dto.PrimaryColor ?? "#FFD700",
                SecondaryColor = dto.SecondaryColor ?? "#000000"
            };

            _context.Companies.Add(company);
            await _context.SaveChangesAsync();
            return CreatedAtAction(nameof(GetCompanyById), new { id = company.Id }, company);
        }

        [HttpPut("companies/{id}")]
        public async Task<IActionResult> UpdateCompany(Guid id, [FromBody] UpdateCompanyDto dto)
        {
            var company = await _context.Companies.FindAsync(id);
            if (company == null) return NotFound();

            company.Name = dto.Name ?? company.Name;
            company.Description = dto.Description ?? company.Description;
            company.ContactEmail = dto.ContactEmail ?? company.ContactEmail;
            company.ContactPhone = dto.ContactPhone ?? company.ContactPhone;
            company.Address = dto.Address ?? company.Address;
            company.City = dto.City ?? company.City;
            company.PostalCode = dto.PostalCode ?? company.PostalCode;
            company.Country = dto.Country ?? company.Country;
            company.LogoUrl = dto.LogoUrl ?? company.LogoUrl;
            company.PrimaryColor = dto.PrimaryColor ?? company.PrimaryColor;
            company.SecondaryColor = dto.SecondaryColor ?? company.SecondaryColor;

            _context.Companies.Update(company);
            await _context.SaveChangesAsync();
            return Ok(company);
        }

        [HttpDelete("companies/{id}")]
        public async Task<IActionResult> DeleteCompany(Guid id)
        {
            var company = await _context.Companies.FindAsync(id);
            if (company == null) return NotFound();

            _context.Companies.Remove(company);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // ==================== JOB OFFERS ====================

        [HttpGet("joboffers")]
        public async Task<IActionResult> GetJobOffers([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 50)
        {
            var offers = await _context.JobOffers
                .AsNoTracking()
                .Include(j => j.Company)
                .OrderByDescending(j => j.CreatedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
            
            var total = await _context.JobOffers.CountAsync();
            return Ok(new { data = offers, total, pageNumber, pageSize });
        }

        [HttpGet("joboffers/{id}")]
        public async Task<IActionResult> GetJobOfferById(Guid id)
        {
            var offer = await _context.JobOffers
                .Include(j => j.Company)
                .FirstOrDefaultAsync(j => j.Id == id);
            if (offer == null) return NotFound();
            return Ok(offer);
        }

        [HttpDelete("joboffers/{id}")]
        public async Task<IActionResult> DeleteJobOffer(Guid id)
        {
            var offer = await _context.JobOffers.FindAsync(id);
            if (offer == null) return NotFound();

            _context.JobOffers.Remove(offer);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        // ==================== JOB APPLICATIONS ====================

        [HttpGet("jobapplications")]
        public async Task<IActionResult> GetJobApplications([FromQuery] int pageNumber = 1, [FromQuery] int pageSize = 50)
        {
            var applications = await _context.JobApplications
                .AsNoTracking()
                .Include(ja => ja.JobOffer)
                .OrderByDescending(ja => ja.SubmittedAt)
                .Skip((pageNumber - 1) * pageSize)
                .Take(pageSize)
                .ToListAsync();
            
            var total = await _context.JobApplications.CountAsync();
            return Ok(new { data = applications, total, pageNumber, pageSize });
        }

        [HttpGet("jobapplications/{id}")]
        public async Task<IActionResult> GetJobApplicationById(Guid id)
        {
            var app = await _context.JobApplications
                .Include(ja => ja.JobOffer)
                .FirstOrDefaultAsync(ja => ja.Id == id);
            if (app == null) return NotFound();
            return Ok(app);
        }

        [HttpDelete("jobapplications/{id}")]
        public async Task<IActionResult> DeleteJobApplication(Guid id)
        {
            var app = await _context.JobApplications.FindAsync(id);
            if (app == null) return NotFound();

            _context.JobApplications.Remove(app);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        #region Private Helper Methods

        private string HashPassword(string password)
        {
            using var sha256 = SHA256.Create();
            var hashedBytes = sha256.ComputeHash(Encoding.UTF8.GetBytes(password));
            return Convert.ToBase64String(hashedBytes);
        }

        #endregion
    }

    // DTOs for User operations
    public class CreateUserDto
    {
        public required string FirstName { get; set; }
        public required string LastName { get; set; }
        public required string Email { get; set; }
        public string? Password { get; set; }
        public UserRole Role { get; set; }
        public Guid? CompanyId { get; set; }
        public bool? IsActive { get; set; }
    }

    public class UpdateUserDto
    {
        public string? FirstName { get; set; }
        public string? LastName { get; set; }
        public string? Email { get; set; }
        public UserRole? Role { get; set; }
        public Guid? CompanyId { get; set; }
        public bool? IsActive { get; set; }
    }

    // DTOs for Company operations
    public class CreateCompanyDto
    {
        public required string Name { get; set; }
        public string? Description { get; set; }
        public string? ContactEmail { get; set; }
        public string? ContactPhone { get; set; }
        public string? Address { get; set; }
        public string? City { get; set; }
        public string? PostalCode { get; set; }
        public string? Country { get; set; }
        public string? LogoUrl { get; set; }
        public string? PrimaryColor { get; set; }
        public string? SecondaryColor { get; set; }
    }

    public class UpdateCompanyDto
    {
        public string? Name { get; set; }
        public string? Description { get; set; }
        public string? ContactEmail { get; set; }
        public string? ContactPhone { get; set; }
        public string? Address { get; set; }
        public string? City { get; set; }
        public string? PostalCode { get; set; }
        public string? Country { get; set; }
        public string? LogoUrl { get; set; }
        public string? PrimaryColor { get; set; }
        public string? SecondaryColor { get; set; }
    }
}
