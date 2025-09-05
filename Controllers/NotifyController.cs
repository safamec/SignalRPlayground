using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.SignalR;
using SignalRPlayground.Hubs;

namespace SignalRPlayground.Controllers
{
    public class NotifyController : Controller
    {
        private readonly IHubContext<NotificationHub> _hub;

        public NotifyController(IHubContext<NotificationHub> hub) => _hub = hub;

        // GET /Notify/Test
        public async Task<IActionResult> Test()
        {
            await _hub.Clients.All.SendAsync("ReceiveNotification", "✅ Server says hi at " + DateTime.Now);
            return Content("Sent.");
        }
    }
}
