using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.ViewModels.Blog;
using expo_backend.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;

namespace expo_backend.BAL.Services
{
    public class BlogService : IBlogService
    {
        private readonly DbExpoContext _db;
        private readonly IWebHostEnvironment _env;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public BlogService(DbExpoContext db, IWebHostEnvironment env, IHttpContextAccessor httpContextAccessor)
        {
            _db = db;
            _env = env;
            _httpContextAccessor = httpContextAccessor;
        }

        private string SaveThumbnail(IFormFile file)
        {
            if (file == null || file.Length == 0)
                return null;

            var folderPath = Path.Combine(_env.WebRootPath, "uploads/blogs");

            if (!Directory.Exists(folderPath))
                Directory.CreateDirectory(folderPath);

            var fileName = Guid.NewGuid() + Path.GetExtension(file.FileName);
            var filePath = Path.Combine(folderPath, fileName);

            using (var stream = new FileStream(filePath, FileMode.Create))
                file.CopyTo(stream);

            // Build full absolute URL
            var request = _httpContextAccessor.HttpContext.Request;
            var baseUrl = $"{request.Scheme}://{request.Host}";

            return $"{baseUrl}/uploads/blogs/{fileName}";
        }



        public async Task<BlogResponse> CreateAsync(CreateBlogRequest req)
        {
            var blog = new Blog
            {
                Title = req.Title,
                Slug = req.Title.ToLower().Replace(" ", "-"),
                CategoryId = req.CategoryId,
                Excerpt = req.Excerpt,
                Content = req.Content,
                Status = false,
                AuthorId = req.AuthorId,
                CreatedAt = DateTime.UtcNow
            };

            if (req.Thumbnail != null)
                blog.Thumbnail = SaveThumbnail(req.Thumbnail);

            // Tags
            if (req.TagIds.Any())
            {
                foreach (var tag in req.TagIds)
                {
                    blog.BlogTags.Add(new BlogTag
                    {
                        TagId = tag
                    });
                }
            }
         
            _db.Blogs.Add(blog);
            await _db.SaveChangesAsync();

            return await GetByIdAsync(blog.Id);
        }

        public async Task<BlogResponse?> GetByIdAsync(int id)
        {
            var blog = await _db.Blogs
                .Include(b => b.Author)
                .Include(b => b.BlogTags)
                    .ThenInclude(bt => bt.Tag)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (blog == null) return null;

            return new BlogResponse
            {
                Id = blog.Id,
                Title = blog.Title,
                Slug = blog.Slug,
                Thumbnail = blog.Thumbnail,
                Excerpt = blog.Excerpt,
                Content = blog.Content,
                Status = blog.Status,
                CategoryId = blog.CategoryId,
                CreatedAt = blog.CreatedAt,
                UpdatedAt = blog.UpdatedAt,
                AuthorId = blog.AuthorId,
                AuthorName = blog.Author.Name,
                TagIds = blog.BlogTags.Select(t => t.Tag.Id).ToList()
            };
        }

        public async Task<IEnumerable<BlogResponse>> GetAllAsync()
        {
            var blogs = await _db.Blogs
                .Include(b => b.Author)
                .Include(b => b.BlogTags)
                    .ThenInclude(bt => bt.Tag)
                .OrderByDescending(b => b.CreatedAt)
                .ToListAsync();

            return blogs.Select(blog => new BlogResponse
            {
                Id = blog.Id,
                Title = blog.Title,
                Slug = blog.Slug,
                Thumbnail = blog.Thumbnail,
                Status = blog.Status,
                Excerpt = blog.Excerpt,
                Content = blog.Content,
                CategoryId = blog.CategoryId,
                CreatedAt = blog.CreatedAt,
                AuthorId = blog.AuthorId,
                AuthorName = blog.Author.Name,
                TagIds = blog.BlogTags.Select(t => t.Tag.Id).ToList()
            });
        }

        public async Task<BlogResponse?> GetBySlugAsync(string slug)
        {
            var blog = await _db.Blogs
                .Include(b => b.Author)
                .Include(b => b.BlogTags)
                    .ThenInclude(bt => bt.Tag)
                .FirstOrDefaultAsync(x => x.Slug == slug && x.Status == true);

            if (blog == null) return null;

            return new BlogResponse
            {
                Id = blog.Id,
                Title = blog.Title,
                Slug = blog.Slug,
                Thumbnail = blog.Thumbnail,
                Excerpt = blog.Excerpt,
                Content = blog.Content,
                Status = blog.Status,
                CategoryId = blog.CategoryId,
                CreatedAt = blog.CreatedAt,
                UpdatedAt = blog.UpdatedAt,
                AuthorId = blog.AuthorId,
                AuthorName = blog.Author.Name,
                TagIds = blog.BlogTags.Select(t => t.Tag.Id).ToList()
            };
        }


        public async Task<BlogResponse?> UpdateAsync(int id, UpdateBlogRequest req)
        {
            var blog = await _db.Blogs
                .Include(b => b.BlogTags)
                .FirstOrDefaultAsync(x => x.Id == id);

            if (blog == null) return null;

            if (!string.IsNullOrWhiteSpace(req.Title))
            {
                blog.Title = req.Title;
                blog.Slug = req.Title.ToLower().Replace(" ", "-");
            }

            if (req.CategoryId.HasValue)
                blog.CategoryId = req.CategoryId.Value;

            if (!string.IsNullOrWhiteSpace(req.Excerpt))
                blog.Excerpt = req.Excerpt;

            if (!string.IsNullOrWhiteSpace(req.Content))
                blog.Content = req.Content;

            if (req.Thumbnail != null)
                blog.Thumbnail = SaveThumbnail(req.Thumbnail);

            // Replace tags
            if (req.TagIds != null)
            {
                blog.BlogTags.Clear();
                foreach (var tag in req.TagIds)
                {
                    blog.BlogTags.Add(new BlogTag
                    {
                        TagId = tag,
                        BlogId = id
                    });
                }
            }

            if (req.Status.HasValue)
                blog.Status = req.Status.Value;


            blog.UpdatedAt = DateTime.UtcNow;

            await _db.SaveChangesAsync();

            return await GetByIdAsync(id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var blog = await _db.Blogs.FindAsync(id);
            if (blog == null) return false;

            _db.Blogs.Remove(blog);
            await _db.SaveChangesAsync();

            return true;
        }
    }
}
