# پاسخ تمرین‌های جلسه ۷۰

1. GET + deserialize JSON به type
2. `await client.PostAsJsonAsync("users", new User { ... })`
3. Socket exhaustion — HttpClient باید reuse شود
4. `public class UserApi(HttpClient client) : IUserApi { ... }`
5. `client.DefaultRequestHeaders.Authorization = new("Bearer", token)`
6. `services.AddHttpClient().AddPolicyHandler(retryPolicy)`
