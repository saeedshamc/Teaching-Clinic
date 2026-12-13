namespace DiDemo.Services;

public interface ISingletonService { string GetId(); }
public class SingletonService : ISingletonService
{
    private readonly string _id = Guid.NewGuid().ToString();
    public string GetId() => _id;
}

public interface IScopedService { string GetId(); }
public class ScopedService : IScopedService
{
    private readonly string _id = Guid.NewGuid().ToString();
    public string GetId() => _id;
}

public interface ITransientService { string GetId(); }
public class TransientService : ITransientService
{
    private readonly string _id = Guid.NewGuid().ToString();
    public string GetId() => _id;
}
