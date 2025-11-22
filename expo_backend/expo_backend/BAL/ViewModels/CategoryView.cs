namespace expo_backend.BAL.ViewModels
{
    public class CreateCategoryRequest
    {
        public string Name { get; set; } = null!;
  
    }

    public class UpdateCategoryRequest
    {
        public string Name { get; set; } = null!;

    }

    public class CategoryResponse
    {
        public int Id { get; set; }
        public string Name { get; set; } = null!;
        public string Slug { get; set; } = null!;
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }
}
