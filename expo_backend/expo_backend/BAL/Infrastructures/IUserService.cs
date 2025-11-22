using expo_backend.BAL.ViewModels;

namespace expo_backend.BAL.Infrastructures
{
    public interface IUserService
    {
        Task<IEnumerable<UserResponse>> GetAllAsync();
        Task<UserResponse?> GetByIdAsync(int id);
        Task<UserResponse> CreateAsync(UserCreateRequest req);
        Task<UserResponse?> UpdateAsync(int id, UserUpdateRequest req);
        Task<bool> DeleteAsync(int id);
    }
}
