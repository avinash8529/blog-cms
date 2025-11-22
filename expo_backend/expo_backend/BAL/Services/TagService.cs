using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.ViewModels;
using expo_backend.Models;
using Microsoft.EntityFrameworkCore;

namespace expo_backend.BAL.Services
{
    public class TagService : ITagService
    {
        private readonly DbExpoContext _context;

        public TagService(DbExpoContext context)
        {
            _context = context;
        }

        // CREATE
        public async Task<TagResponse> CreateAsync(CreateTagRequest req)
        {
            if (await _context.Tags.AnyAsync(t => t.Name == req.Name))
                throw new ApplicationException("Tag name already exists");

            var tag = new Tag
            {
                Name = req.Name,
                Slug = await GenerateUniqueSlugAsync(req.Name),
                CreatedAt = DateTime.UtcNow
            };

            _context.Tags.Add(tag);
            await _context.SaveChangesAsync();

            return MapToResponse(tag);
        }

        // GET ALL
        public async Task<List<TagResponse>> GetAllAsync()
        {
            return await _context.Tags
                .Select(t => new TagResponse
                {
                    Id = t.Id,
                    Name = t.Name,
                    Slug = t.Slug,
                    CreatedAt = t.CreatedAt,
                    UpdatedAt = t.UpdatedAt
                })
                .ToListAsync();
        }


        // GET BY ID
        public async Task<TagResponse?> GetByIdAsync(int id)
        {
            var tag = await _context.Tags.FindAsync(id);
            return tag == null ? null : MapToResponse(tag);
        }

        // UPDATE
        public async Task<TagResponse?> UpdateAsync(int id, UpdateTagRequest req)
        {
            var tag = await _context.Tags.FindAsync(id);
            if (tag == null) return null;

            if (await _context.Tags.AnyAsync(t => t.Name == req.Name && t.Id != id))
                throw new ApplicationException("Tag name already exists");

            tag.Name = req.Name;
            tag.Slug = await GenerateUniqueSlugAsync(req.Name, id);
            tag.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return MapToResponse(tag);
        }

        // DELETE
        public async Task<bool> DeleteAsync(int id)
        {
            var tag = await _context.Tags.FindAsync(id);
            if (tag == null) return false;

            _context.Tags.Remove(tag);
            await _context.SaveChangesAsync();
            return true;
        }

        // MAPPING
        private TagResponse MapToResponse(Tag tag)
        {
            return new TagResponse
            {
                Id = tag.Id,
                Name = tag.Name,
                Slug = tag.Slug,
                CreatedAt = tag.CreatedAt,
                UpdatedAt = tag.UpdatedAt
            };
        }

        // SIMPLE UNIQUE SLUG GENERATOR
        private async Task<string> GenerateUniqueSlugAsync(string name, int? existingId = null)
        {
            string baseSlug = name.ToLower().Trim().Replace(" ", "-");
            string slug = baseSlug;
            int counter = 1;

            while (await _context.Tags.AnyAsync(t => t.Slug == slug && t.Id != existingId))
            {
                slug = $"{baseSlug}-{counter}";
                counter++;
            }

            return slug;
        }
    }
}
