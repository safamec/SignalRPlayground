using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRPlayground.Hubs;

namespace SignalRPlayground.Controllers
{
    public class SubmitController : Controller
    {
        private readonly IHubContext<ChatHub> _hub;

        public SubmitController(IHubContext<ChatHub> hub) => _hub = hub;

        [HttpGet]
        public IActionResult Index() => View();

        [HttpPost]
        [ValidateAntiForgeryToken]
        public async Task<IActionResult> Index(string message)
        {
            // pretend we saved something…
            // Notify *everyone* on other pages that a submission happened
            await _hub.Clients.All.SendAsync(
                "ReceiveNotification",
                "New Submission",
                string.IsNullOrWhiteSpace(message) ? "A user submitted the form." : $"Submitted: {message}",
                DateTime.UtcNow.ToString("o")
            );

            TempData["Ok"] = "Submitted! A notification was broadcast in real-time.";
            return RedirectToAction(nameof(Index));
        }
    }
}
