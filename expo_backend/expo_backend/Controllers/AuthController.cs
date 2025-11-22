using expo_backend.BAL.Infrastructures;
using expo_backend.Models;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using expo_backend.BAL.ViewModels;


[Route("api/[controller]")]
[ApiController]
public class AuthController : ControllerBase
{
    private readonly IAuthService _auth;
    private readonly ILogger<AuthController> _logger;

    public AuthController(IAuthService auth, ILogger<AuthController> logger)
    {
        _auth = auth;
        _logger = logger;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest req)
    {
        if (req == null || string.IsNullOrWhiteSpace(req.Email) || string.IsNullOrWhiteSpace(req.Password))
            return BadRequest(new { message = "Email and password required" });

        var result = await _auth.AuthenticateAsync(req.Email, req.Password);
        if (result == null) return Unauthorized(new { message = "Invalid credentials" });

        return Ok(result);
    }

    // Optional: endpoint to get current user info
    [HttpGet("me")]
    [Authorize(AuthenticationSchemes = JwtBearerDefaults.AuthenticationScheme)]
    public async Task<IActionResult> Me()
    {
        var userIdClaim = User.FindFirst("id")?.Value;
        if (!int.TryParse(userIdClaim, out var uid)) return Unauthorized();
        var user = await HttpContext.RequestServices.GetRequiredService<DbExpoContext>().Users.FindAsync(uid);
        if (user == null) return NotFound();
        return Ok(new { user.Id, user.Name, user.Email, user.Role });
    }
}
