# চলমান সরকারি চাকরির আবেদন — data

`data.json`-এ চলমান সব সরকারি চাকরির বিজ্ঞপ্তির যাচাই করা, গুছানো তালিকা থাকে।
প্রতিদিন সকাল ৭টায় (Asia/Dhaka) Muse scrape করে, gap থাকলে internet খুঁজে পূরণ করে,
মেয়াদ শেষ হলে বাদ দিয়ে এই file update করে। Chrome extension (`extension/`) এই file-ই পড়ে:
https://raw.githubusercontent.com/mizan42047/bd-govt-job-circulars/main/data.json
