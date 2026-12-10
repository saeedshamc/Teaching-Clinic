# جلسه ۸۰ — File Upload

## اهداف یادگیری
- Server Action با FormData برای آپلود بنویسید.
- فایل را در public یا storage ذخیره کنید.
- validation برای فایل انجام دهید.

## پیش‌نیازها
- جلسه ۷۹

## مدت زمان پیشنهادی
۴۵ دقیقه

## توضیح تئوری

### Server Action برای upload
```ts
"use server";
import { writeFile } from "fs/promises";
import path from "path";

export async function uploadFile(formData: FormData) {
  const file = formData.get("file") as File;
  if (!file || file.size === 0) return { error: "No file" };

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const filename = `${Date.now()}-${file.name}`;
  await writeFile(path.join(process.cwd(), "public/uploads", filename), buffer);
  return { success: true, filename };
}
```

### Form
```tsx
<form action={uploadFile}>
  <input type="file" name="file" accept="image/*" />
  <button type="submit">Upload</button>
</form>
```

### نکات
- `file.arrayBuffer()` برای binary data
- filename را sanitize کنید
- size limit را چک کنید
- در production از S3/Cloudinary استفاده کنید

## کد جلسه
`src/` — upload با Server Action.

## جمع‌بندی
Server Action + FormData = simple upload. جلسهٔ بعد Email.
