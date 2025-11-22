using expo_backend.BAL.ViewModels.Comment;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace expo_backend.BAL.Infrastructures
{
    public interface ICommentService
    {
        Task<IEnumerable<CommentViewModel>> GetAllByBlogIdAsync(int blogId);
        Task<CommentViewModel?> GetByIdAsync(int id);
        Task<CommentViewModel> CreateAsync(CreateCommentRequest req); // new method
    }
}
