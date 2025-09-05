using Microsoft.AspNetCore.SignalR;

namespace SignalRPlayground.Hubs
{
    public class ChatHub : Hub
    {
        // Simple broadcast chat
        public async Task SendMessage(string user, string message)
        {
            await Clients.All.SendAsync("ReceiveMessage", user, message);
        }

        // Generic notification (e.g., “form submitted”)
        public async Task BroadcastNotification(string title, string body)
        {
            await Clients.All.SendAsync("ReceiveNotification", title, body, DateTime.UtcNow.ToString("o"));
        }
    }
}
