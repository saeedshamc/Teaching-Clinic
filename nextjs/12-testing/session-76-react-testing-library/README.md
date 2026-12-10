# جلسه ۷۶ — React Testing Library

## اهداف یادگیری
- component را با RTL تست کنید.
- `render`، `screen` و `fireEvent` را استفاده کنید.
- user interaction را تست کنید.

## پیش‌نیازها
- جلسه ۷۵

## مدت زمان پیشنهادی
۶۰ دقیقه

## توضیح تئوری

### render و screen
```tsx
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

it("renders button", () => {
  render(<Button>Click me</Button>);
  expect(screen.getByText("Click me")).toBeInTheDocument();
});
```

### interaction
```tsx
const user = userEvent.setup();
await user.click(screen.getByRole("button"));
expect(screen.getByText("Clicked!")).toBeInTheDocument();
```

### async
```tsx
await screen.findByText("Loaded"); // منتظر async render
```

### query variants
- `getBy*` — synchronous، throw if not found
- `findBy*` — async، wait for element
- `queryBy*` — returns null if not found

## کد جلسه
`src/` — component tests.

## جمع‌بندی
RTL = تست رفتار کاربر. جلسهٔ بعد Playwright E2E.
