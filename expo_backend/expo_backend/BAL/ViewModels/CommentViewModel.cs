using System;

namespace expo_backend.BAL.ViewModels.Comment
{
    public class CommentViewModel
    {
        public int Id { get; set; }
        public string Content { get; set; } = null!;
        public int BlogId { get; set; }
        public int? ParentCommentId { get; set; }
        public int AuthorId { get; set; }
        public DateTime CreatedAt { get; set; }
    }

    public class CreateCommentRequest
    {
        public int Id { get; set; }
        public string Content { get; set; } = null!;
        public int BlogId { get; set; }
        public int? ParentCommentId { get; set; } // optional, for replies
        public int AuthorId { get; set; }
        public DateTime CreatedAt { get; set; }

    }
}
