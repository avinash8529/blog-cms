using expo_backend.BAL.ViewModels;

namespace expo_backend.BAL.Infrastructures
{
    public interface ICategoryService
    {
        Task<CategoryResponse> CreateAsync(CreateCategoryRequest req);
        Task<CategoryResponse?> GetByIdAsync(int id);
        Task<List<CategoryResponse>> GetAllAsync();
        Task<CategoryResponse?> UpdateAsync(int id, string name);
        Task<bool> DeleteAsync(int id);
    }
}
