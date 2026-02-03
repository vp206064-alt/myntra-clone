using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MyntraClone.Server.Data;
using MyntraClone.Server.Models;

namespace MyntraClone.Server.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ProductsController : ControllerBase
    {
        private readonly ApplicationDbContext _context;

        // 1. Connect to the Database
        public ProductsController(ApplicationDbContext context)
        {
            _context = context;
        }

        // 2. GET ALL: api/products
        [HttpGet]
        public async Task<IActionResult> GetProducts()
        {
            // Fetch everything from the SQL Table
            var products = await _context.Products.ToListAsync();
            return Ok(products);
        }

        // 3. GET ONE: api/products/4
        [HttpGet("{id}")]
        public async Task<IActionResult> GetProduct(int id)
        {
            // Find the specific product by ID
            var product = await _context.Products.FindAsync(id);

            if (product == null)
            {
                return NotFound(); // Returns 404 if not found
            }

            return Ok(product);
        }
    }
}