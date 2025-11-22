using expo_backend.BAL.ViewModels.Blog;

namespace expo_backend.BAL.Infrastructures
{
    public interface IBlogService
    {
        Task<BlogResponse> CreateAsync(CreateBlogRequest req);
        Task<BlogResponse?> GetByIdAsync(int id);
        Task<BlogResponse?> GetBySlugAsync(string slug);
        Task<IEnumerable<BlogResponse>> GetAllAsync();
        Task<BlogResponse?> UpdateAsync(int id, UpdateBlogRequest req);
        Task<bool> DeleteAsync(int id);
    }
}
