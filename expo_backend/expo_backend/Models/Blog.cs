using System;
using System.Collections.Generic;

namespace expo_backend.Models;

public partial class Blog
{
    public int Id { get; set; }

    public string Title { get; set; } = null!;

    public string Slug { get; set; } = null!;

    public string? Thumbnail { get; set; }

    public int CategoryId { get; set; }

    public string? Excerpt { get; set; }

    public string Content { get; set; } = null!;

    public int? AuthorId { get; set; }

    public bool? Status { get; set; } = false;

    public DateTime CreatedAt { get; set; }

    public DateTime? UpdatedAt { get; set; }

    public virtual User Author { get; set; } = null!;

    public virtual Category Category { get; set; } = null!;

    public virtual ICollection<BlogTag> BlogTags { get; set; } = new List<BlogTag>();

    //public virtual ICollection<Tag> Tags { get; set; } = new List<Tag>();

}
