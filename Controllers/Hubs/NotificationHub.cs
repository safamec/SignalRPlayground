using Microsoft.AspNetCore.SignalR;

namespace SignalRPlayground.Hubs   // ← keep this namespace
{
    public class NotificationHub : Hub
    {
        public async Task SendNotification(string message) =>
            await Clients.All.SendAsync("ReceiveNotification", message);
    }
}
