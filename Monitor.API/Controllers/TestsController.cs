using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Monitor.Data;

namespace Monitor.API.Controllers;

[Route("[controller]")]
[ApiController]
public class TestsController : ControllerBase
{
    private readonly BorneoContext _context;

    public TestsController(BorneoContext context)
    {
        _context = context;
    }

    [HttpGet]
    [Route("[action]")]
    public async Task<IActionResult> GetProducts()
    {
        return Ok(await _context.Products.ToListAsync());
    }
}