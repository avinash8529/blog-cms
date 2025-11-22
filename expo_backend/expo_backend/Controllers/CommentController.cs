using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.ViewModels.Comment;
using Microsoft.AspNetCore.Mvc;
using System.Threading.Tasks;

namespace expo_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CommentController : ControllerBase
    {
        private readonly ICommentService _service;

        public CommentController(ICommentService service)
        {
            _service = service;
        }

        [HttpPost("create")]
        public async Task<IActionResult> Create([FromBody] CreateCommentRequest req)
        {
            var comment = await _service.CreateAsync(req);
            return Ok(comment);
        }

        [HttpGet("blog/{blogId}")]
        public async Task<IActionResult> GetAllByBlogId(int blogId)
        {
            var comments = await _service.GetAllByBlogIdAsync(blogId);
            return Ok(comments);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var comment = await _service.GetByIdAsync(id);
            if (comment == null) return NotFound();
            return Ok(comment);
        }
    }
}
