namespace expo_backend.BAL.ViewModels
{
    public class CreateTagRequest
    {
        public string Name { get; set; } = null!;
    }

    public class UpdateTagRequest
    {
        public string Name { get; set; } = null!;
    }

    public class TagResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Slug { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }
}
