# جلسه ۷۰ — Capstone: Contact Manager با Forms

## اهداف یادگیری
- ترکیب Form + TextField + Validation
- Contact CRUD با forms
- Gesture + Dismissible برای لیست
- Search و filter
- Detail view با edit
- Snackbar feedback

## پیش‌نیازها
- جلسه‌های ۶۶–۶۹

## مدت زمان پیشنهادی
۷۰ دقیقه

## درس

### Contact Manager — ویژگی‌ها
- Add contact با form validation
- Edit contact
- Delete با swipe (Dismissible)
- Search contacts
- Filter by category
- Contact detail page
- Call/Email/Message buttons

### Architecture
```
ContactApp
├── ContactListPage (list + search + filter)
├── AddContactPage (form)
├── EditContactPage (form)
└── ContactDetailPage (view + actions)
```

## کد مهم

`lib/main.dart` — اپ کامل با همهٔ features.

## جمع‌بندی
همهٔ مفاهیم input را ترکیب کنید — forms، gestures، dismissible.

**جلسهٔ بعد:** فاز ۵ ادامه — Navigator 1.0 (Legacy).
