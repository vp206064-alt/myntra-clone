using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using System.Data;

namespace MyntraClone.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AuthController : ControllerBase
    {
        private readonly IConfiguration _configuration;

        public AuthController(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        [HttpPost("login")]
        public IActionResult Login([FromBody] LoginRequest request)
        {
            // 1. Get Connection String
            string connectionString = _configuration.GetConnectionString("DefaultConnection");

            using (SqlConnection conn = new SqlConnection(connectionString))
            {
                // 2. Check if user exists with matching Mobile AND Password
                string query = "SELECT Name FROM Users WHERE Mobile = @Mobile AND Password = @Password";
                SqlCommand cmd = new SqlCommand(query, conn);
                cmd.Parameters.AddWithValue("@Mobile", request.Mobile);
                cmd.Parameters.AddWithValue("@Password", request.Password);

                conn.Open();
                object result = cmd.ExecuteScalar(); // Returns the Name if found, null if not

                if (result != null)
                {
                    // Success: Return the user's name
                    return Ok(new { message = "Success", name = result.ToString() });
                }
                else
                {
                    // Fail
                    return Unauthorized(new { message = "Invalid Mobile Number or Password" });
                }
            }
        }
    }

    // Class to hold the data coming from React
    public class LoginRequest
    {
        public string Mobile { get; set; }
        public string Password { get; set; }
    }
}