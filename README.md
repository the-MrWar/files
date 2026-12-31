# Mr.War Files

کتابخانه فایل‌ها و ریسورس‌پک‌های Mr.War.

## افزودن فایل جدید

1. یک پوشه جدید داخل `files/` بسازید.
2. در آن `info.json`، تصویر مربعی `image.svg` (یا در صورت تغییر اسکریپت `image.png`) و فایل دانلود را قرار دهید.
3. در `info.json` این فیلدها را تنظیم کنید:

```json
{
  "title": "نام فایل",
  "description": "توضیحات فایل",
  "category": "Resource Pack",
  "date": "2026-12-31",
  "file": "download.zip"
}
```

فهرست به‌صورت خودکار از پوشه‌های داخل `files/` خوانده و بر اساس تاریخ، از جدید به قدیم مرتب می‌شود. اگر `file` برابر null باشد، دکمه دانلود غیرفعال می‌ماند.

GitHub Pages: https://the-mrwar.github.io/files/
