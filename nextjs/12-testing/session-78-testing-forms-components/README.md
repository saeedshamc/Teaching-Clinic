# جلسه ۷۸ — تست فرم‌ها و کامپوننت‌ها

## اهداف یادگیری
- form validation را تست کنید.
- Server Component را تست کنید.
- async data fetching را mock کنید.

## پیش‌نیازها
- جلسه ۷۷

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### تست فرم با RHF
```tsx
const user = userEvent.setup();
render(<ContactForm />);
await user.type(screen.getByLabelText("Email"), "test@example.com");
await user.click(screen.getByText("Submit"));
expect(screen.getByText("Success")).toBeInTheDocument();
```

### mock Server Action
```tsx
vi.mock("@/app/actions", () => ({
  createTask: vi.fn().mockResolvedValue({ success: true }),
}));
```

### تست Server Component
Server Component را نمی‌توان مستقیم render کرد — از `renderToString` یا integration test استفاده کنید.

### mock fetch
```tsx
vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ json: () => Promise.resolve(data) }));
```

## کد جلسه
`src/` — form + component tests.

## جمع‌بندی
تست فرم = validation + submission. جلسهٔ بعد Capstone Testing.
