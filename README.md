# QuiZippy Official Website

QuiZippy Android অ্যাপের জন্য তৈরি একটি সম্পূর্ণ ফ্রি, মোবাইল-ফ্রেন্ডলি স্ট্যাটিক ওয়েবসাইট। এটি সরাসরি **GitHub Pages**-এ বিনামূল্যে হোস্ট করা যায় এবং **GitHub Releases** থেকে APK ডাউনলোড করানো যায়।

> এই ওয়েবসাইটটি কোনো পেইড সার্ভিস ব্যবহার করে না এবং আপনার বিদ্যমান Android অ্যাপ বা Firebase প্রকল্পে কোনো পরিবর্তন করে না।

## নতুন APK প্রকাশ করলে কীভাবে ভার্সন ও লিংক আপডেট করবেন

কোনো কোড না ছুঁয়েই শুধু **`public/release.json`** ফাইলটি এডিট করুন:

1. GitHub রিপোজিটরিতে যান এবং `public/release.json` ফাইলটি খুলুন।
2. পেন্সিল (Edit) আইকনে ক্লিক করুন।
3. নিচের মানগুলো পরিবর্তন করুন:
   - `latestRelease.version` — নতুন ভার্সন নম্বর (যেমন: `"1.1.0"`)
   - `latestRelease.releaseDate` — প্রকাশের তারিখ (যেমন: `"২৫ ডিসেম্বর ২০২৬"`)
   - `latestRelease.apkSize` — APK ফাইলের সাইজ (যেমন: `"18.4 MB"`)
   - `latestRelease.apkDownloadUrl` — GitHub Release-এর সরাসরি APK ডাউনলোড লিংক
   - `history` — তালিকার একদম উপরে নতুন ভার্সনের আপডেট নোট যোগ করুন
4. নিজের আসল স্ক্রিনশট যোগ করতে চাইলে `public/screenshots/` ফোল্ডারে ছবি আপলোড করে `screenshots[].imageUrl`-এ `./screenshots/your-file.jpg` লিখে দিন।
5. **Commit changes** বাটনে ক্লিক করুন — GitHub Actions স্বয়ংক্রিয়ভাবে সাইটটি আপডেট করে দেবে!

## স্থানীয়ভাবে চালিয়ে দেখার নিয়ম

```bash
npm install
npm run dev
```

প্রোডাকশন বিল্ড:

```bash
npm run build
```
