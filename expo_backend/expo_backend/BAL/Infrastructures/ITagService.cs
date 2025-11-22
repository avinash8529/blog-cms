using expo_backend.BAL.ViewModels;

namespace expo_backend.BAL.Infrastructures
{
    public interface ITagService
    {
        Task<TagResponse> CreateAsync(CreateTagRequest req);
        Task<List<TagResponse>> GetAllAsync();
        Task<TagResponse?> GetByIdAsync(int id);
        Task<TagResponse?> UpdateAsync(int id, UpdateTagRequest req);
        Task<bool> DeleteAsync(int id);
    }
}
