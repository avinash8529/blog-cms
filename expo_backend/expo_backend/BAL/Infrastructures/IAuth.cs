using System;
using expo_backend.BAL.ViewModels;

namespace expo_backend.BAL.Infrastructures
{
    public interface IAuthService
    {
        Task<LoginResponse> AuthenticateAsync(string email, string password);
    }

}

