using Microsoft.AspNetCore.Mvc;

namespace SignalRPlayground.Controllers
{
    public class ChatController : Controller
    {
        public IActionResult Index() => View();
    }
}
