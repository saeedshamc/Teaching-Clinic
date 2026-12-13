# پاسخ تمرین‌های جلسه ۱۱۷

1. Header.Payload.Signature — base64url encoded
2. Key-value pairs در token payload — userId, email, roles
3. Token-based auth — client sends `Authorization: Bearer <token>`
4. `JwtSecurityToken` + `SigningCredentials` + `WriteToken`
5. Validate credentials → generate JWT → return token
6. `[Authorize(Roles = "Admin")]` + `ClaimTypes.Role` in token
