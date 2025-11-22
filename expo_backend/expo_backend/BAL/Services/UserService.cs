using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.ViewModels;
using expo_backend.Models;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;

namespace expo_backend.BAL.Services
{
    public class UserService : IUserService
    {
        private readonly DbExpoContext _db;
        private readonly ILogger<UserService> _logger;

        public UserService(DbExpoContext db, ILogger<UserService> logger)
        {
            _db = db;
            _logger = logger;
        }

        public async Task<IEnumerable<UserResponse>> GetAllAsync()
        {
           
            var query = await (from u in _db.Users
                               select new UserResponse
                               {
                                   Id = u.Id,
                                   Name = u.Name,
                                   Email = u.Email,
                                   Role = u.Role,
                                   CreatedAt = u.CreatedAt,
                                   UpdatedAt = u.UpdatedAt
                               }).ToListAsync();
            return query;
                              }

        public async Task<UserResponse?> GetByIdAsync(int id)
        {
            var user = await _db.Users.FindAsync(id);
            if (user == null) return null;

            return new UserResponse
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role,
                CreatedAt = user.CreatedAt,
                UpdatedAt = user.UpdatedAt
            };
        }

        public async Task<UserResponse> CreateAsync(UserCreateRequest req)
        {
            var hashedPassword = BCrypt.Net.BCrypt.HashPassword(req.Password);

            var user = new User
            {
                Name = req.Name,
                Email = req.Email,
                PasswordHash = hashedPassword,
                Role = req.Role,
                CreatedAt = DateTime.UtcNow
            };

            _db.Users.Add(user);
            await _db.SaveChangesAsync();

            return new UserResponse
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role,
                CreatedAt = user.CreatedAt
            };
        }

        public async Task<UserResponse?> UpdateAsync(int id, UserUpdateRequest req)
        {
            var user = await _db.Users.FindAsync(id);
            if (user == null) return null;

            user.Name = req.Name ?? user.Name;
            user.Email = req.Email ?? user.Email;
            user.Role = req.Role ?? user.Role;

            if (!string.IsNullOrWhiteSpace(req.Password))
            {
                user.PasswordHash = BCrypt.Net.BCrypt.HashPassword(req.Password);
            }

            user.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();

            return new UserResponse
            {
                Id = user.Id,
                Name = user.Name,
                Email = user.Email,
                Role = user.Role,
                CreatedAt = user.CreatedAt,
                UpdatedAt = user.UpdatedAt
            };
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var user = await _db.Users.FindAsync(id);
            if (user == null) return false;

            _db.Users.Remove(user);
            await _db.SaveChangesAsync();
            return true;
        }
    }
}
