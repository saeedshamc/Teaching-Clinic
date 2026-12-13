# پاسخ تمرین‌های جلسه ۱۱۸

1. Authentication = who you are؛ Authorization = what you can do
2. `[Authorize(Roles = "Doctor")]` — simple role check
3. Named policies با complex rules — `AddPolicy` + `RequireAssertion`
4. `IAuthorizationRequirement` + `AuthorizationHandler<T>`
5. `policy.RequireAssertion(context => context.User.HasClaim(...))`
6. Check `patient.DoctorId == currentUserId` before allowing access
