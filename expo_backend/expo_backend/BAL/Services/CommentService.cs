using expo_backend.BAL.ViewModels.Comment;
using expo_backend.Models;
using Microsoft.EntityFrameworkCore;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using System;
using expo_backend.BAL.Infrastructures;

namespace expo_backend.BAL.Services
{
    public class CommentService : ICommentService
    {
        private readonly DbExpoContext _db;

        public CommentService(DbExpoContext db)
        {
            _db = db;
        }

        public async Task<CommentViewModel> CreateAsync(CreateCommentRequest req)
        {
            var comment = new Comment
            {
                Content = req.Content,
                BlogId = req.BlogId,
                ParentCommentId = req.ParentCommentId,
                AuthorId = req.AuthorId,
                CreatedAt = DateTime.UtcNow // set created date here
            };

            _db.Comment.Add(comment);
            await _db.SaveChangesAsync();

            // update request object for return
            req.Id = comment.Id;
            req.CreatedAt = comment.CreatedAt;

            return new CommentViewModel
            {
                Id = comment.Id,
                Content = comment.Content,
                BlogId = comment.BlogId,
                ParentCommentId = comment.ParentCommentId,
                AuthorId = comment.AuthorId,
                CreatedAt = comment.CreatedAt
            };
        }

        public async Task<IEnumerable<CommentViewModel>> GetAllByBlogIdAsync(int blogId)
        {
            return await _db.Comment
                .Where(c => c.BlogId == blogId)
                .OrderBy(c => c.CreatedAt)
                .Select(c => new CommentViewModel
                {
                    Id = c.Id,
                    Content = c.Content,
                    BlogId = c.BlogId,
                    ParentCommentId = c.ParentCommentId,
                    AuthorId = c.AuthorId,
                    CreatedAt = c.CreatedAt
                }).ToListAsync();
        }

        public async Task<CommentViewModel?> GetByIdAsync(int id)
        {
            var c = await _db.Comment.FindAsync(id);
            if (c == null) return null;

            return new CommentViewModel
            {
                Id = c.Id,
                Content = c.Content,
                BlogId = c.BlogId,
                ParentCommentId = c.ParentCommentId,
                AuthorId = c.AuthorId,
                CreatedAt = c.CreatedAt
            };
        }
    }
}
