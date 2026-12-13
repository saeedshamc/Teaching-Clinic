using System.Collections.Concurrent;

namespace ApiSecurityApp.Security;

public interface ITokenBlacklist
{
    void Revoke(string token);
    bool IsRevoked(string token);
}

public class TokenBlacklist : ITokenBlacklist
{
    private readonly ConcurrentDictionary<string, DateTime> _blacklist = new();

    public void Revoke(string token)
    {
        _blacklist[token] = DateTime.UtcNow.AddHours(24); // expire after 24h
    }

    public bool IsRevoked(string token)
    {
        if (_blacklist.TryGetValue(token, out var expiry))
        {
            if (DateTime.UtcNow > expiry)
            {
                _blacklist.TryRemove(token, out _);
                return false;
            }
            return true;
        }
        return false;
    }
}
