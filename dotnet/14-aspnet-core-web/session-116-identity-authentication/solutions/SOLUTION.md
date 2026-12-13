# پاسخ تمرین‌های جلسه ۱۱۶

1. Full membership system — users, roles, passwords, claims
2. UserManager = user CRUD؛ SignInManager = authentication
3. Password complexity rules — length, digits, symbols, etc.
4. `UserManager.CreateAsync(user, password)` in POST endpoint
5. `[Authorize]` attribute on controller action
6. `AddToRoleAsync` + `[Authorize(Roles = "Admin")]`
