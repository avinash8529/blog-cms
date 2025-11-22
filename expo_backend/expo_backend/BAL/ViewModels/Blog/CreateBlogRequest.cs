using Microsoft.AspNetCore.Http;
using System.Collections.Generic;

namespace expo_backend.BAL.ViewModels.Blog
{
    public class CreateBlogRequest
    {
        public string Title { get; set; }
        public int CategoryId { get; set; }
        public string? Excerpt { get; set; }
        public string Content { get; set; }
        public bool? Status { get; set; }
        public int? AuthorId { get; set; }
        public List<int> TagIds { get; set; } = new();

        // file upload
        public IFormFile? Thumbnail { get; set; }
    }

    public class UpdateBlogRequest
    {
        public string? Title { get; set; }
        public int? CategoryId { get; set; }
        public string? Excerpt { get; set; }
        public bool? Status { get; set; }
        public string? Content { get; set; }

        public List<int>? TagIds { get; set; }

        public IFormFile? Thumbnail { get; set; }
    }

    public class BlogResponse
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public bool? Status { get; set; }
        public string Slug { get; set; }
        public string? Thumbnail { get; set; }
        public string? Excerpt { get; set; }
        public string Content { get; set; }
        public int CategoryId { get; set; }

        public int? AuthorId { get; set; }
        public string AuthorName { get; set; }

        public List<int> TagIds { get; set; }

        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }
}
