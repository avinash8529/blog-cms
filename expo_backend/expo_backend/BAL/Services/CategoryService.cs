using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.ViewModels;
using expo_backend.Models;
using Microsoft.EntityFrameworkCore;

namespace expo_backend.BAL.Services
{
    public class CategoryService : ICategoryService
    {
        private readonly DbExpoContext _context;

        public CategoryService(DbExpoContext context)
        {
            _context = context;
        }

        // -------------------------
        // CREATE CATEGORY
        // -------------------------
        public async Task<CategoryResponse> CreateAsync(CreateCategoryRequest req)
        {
            // Check duplicate category name
            if (await _context.Categories.AnyAsync(c => c.Name == req.Name))
                throw new Exception("Category name already exists.");

            var category = new Category
            {
                Name = req.Name,
                Slug = await GenerateUniqueSlugAsync(req.Name),
                CreatedAt = DateTime.UtcNow
            };

            _context.Categories.Add(category);
            await _context.SaveChangesAsync();

            return MapToResponse(category);
        }

        // -------------------------
        // GET ALL
        // -------------------------
        public async Task<List<CategoryResponse>> GetAllAsync()
        {
            return await _context.Categories
                .Select(c => new CategoryResponse
                {
                    Id = c.Id,
                    Name = c.Name,
                    Slug = c.Slug,
                    CreatedAt = c.CreatedAt,
                    UpdatedAt = c.UpdatedAt
                })
                .ToListAsync();
        }

        // -------------------------
        // GET BY ID
        // -------------------------
        public async Task<CategoryResponse?> GetByIdAsync(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            return category == null ? null : MapToResponse(category);
        }

        // -------------------------
        // UPDATE CATEGORY
        // -------------------------
        public async Task<CategoryResponse?> UpdateAsync(int id, string name)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null) return null;

            // Prevent duplicate name on update
            if (await _context.Categories.AnyAsync(c => c.Name == name && c.Id != id))
                throw new Exception("Category name already exists.");

            category.Name = name;
            category.Slug = await GenerateUniqueSlugAsync(name, category.Id);
            category.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return MapToResponse(category);
        }

        // -------------------------
        // DELETE
        // -------------------------
        public async Task<bool> DeleteAsync(int id)
        {
            var category = await _context.Categories.FindAsync(id);
            if (category == null) return false;

            _context.Categories.Remove(category);
            await _context.SaveChangesAsync();
            return true;
        }

        // -------------------------
        // MAP TO RESPONSE
        // -------------------------
        private CategoryResponse MapToResponse(Category category) => new CategoryResponse
        {
            Id = category.Id,
            Name = category.Name,
            Slug = category.Slug,
            CreatedAt = category.CreatedAt,
            UpdatedAt = category.UpdatedAt
        };

        // -------------------------
        // SIMPLE UNIQUE SLUG MAKER
        // -------------------------
        private async Task<string> GenerateUniqueSlugAsync(string name, int? existingId = null)
        {
            string baseSlug = name.ToLower().Trim().Replace(" ", "-");
            string slug = baseSlug;
            int counter = 1;

            // check duplicates
            while (await _context.Categories.AnyAsync(
                c => c.Slug == slug && c.Id != existingId
            ))
            {
                slug = $"{baseSlug}-{counter}";
                counter++;
            }

            return slug;
        }
    }
}
