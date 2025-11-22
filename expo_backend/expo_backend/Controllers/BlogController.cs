using expo_backend.BAL.Infrastructures;
using expo_backend.BAL.Services;
using expo_backend.BAL.ViewModels.Blog;
using expo_backend.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace expo_backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class BlogController : ControllerBase
    {
        private readonly IBlogService _service;

        public BlogController(IBlogService service)
        {
            _service = service;
        }

        [HttpPost("create")]
        public async Task<IActionResult> Create([FromForm] CreateBlogRequest req)
        {
            var result = await _service.CreateAsync(req);
            return Ok(result);
        }


        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            return Ok(await _service.GetAllAsync());
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> Get(int id)
        {
            var res = await _service.GetByIdAsync(id);
            if (res == null) return NotFound();
            return Ok(res);
        }

        [HttpPut("{id}")]
        //[Authorize]
        public async Task<IActionResult> Update(int id, [FromForm] UpdateBlogRequest req)
        {
            var res = await _service.UpdateAsync(id, req);
            if (res == null) return NotFound();
            return Ok(res);
        }

        [HttpDelete("{id}")]
        //[Authorize]
        public async Task<IActionResult> Delete(int id)
        {
            var ok = await _service.DeleteAsync(id);
            if (!ok) return NotFound();
            return Ok(new { message = "Blog deleted" });
        }

        [HttpGet("/api/slug/{slug}")]
        public async Task<IActionResult> GetBySlug(string slug)
        {
            var res = await _service.GetBySlugAsync(slug);
            if (res == null) return NotFound(new { message = "Blog not found" });
            return Ok(res);
        }
    }
}
