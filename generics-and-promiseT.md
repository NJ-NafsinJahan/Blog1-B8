## 📚 **Generics and asynchronous promise`<T>`**

Typescript এর একটা অন্যতম বেস্ট ফিচার হচ্ছে `Generics` । Code করার সময় আমরা কখনো কখনো এমন কিছু function বা data নিয়ে কাজ করি যেখানে ভিন্ন ভিন্ন datatype থাকে, তখন কোড কে reusable এবং data সেফটি নিশ্চিত করতে `Generics` ব্যবহার করা হয় ।

এটা মূলত একটা প্লেসহোল্ডার হিসেবে কাজ করে, যা সাধারণত `<T>` দিয়ে প্রকাশ করা হয় । `<T>` ব্যবহার করে function call করলে input এর ওপর ভিত্তি করে সে নিজে থেকেই data type ধরে নিতে পারে । So `any` type এর ঝামেলা এড়ানো যায় ।

```
function student<T>(value: T): T {
  return value;
}

const studentName = student<string>("Nafsin");
const studentID = student<number>(25);
```

Asynchronous Promise `<T>`, Generics কিভাবে কাজ করবে :

আমরা যখন server / API থেকে data fetch করি তখন function টা একটা প্রমিস রিটার্ন করে । তো এই fetch করার ডেটা string কিংবা number এনিথিং হতে পারে । এ ধরনের অনির্দিষ্ট datatype নিয়ে কাজ করলে ডাটা টাইপ `any` হয় যেটা বেশ ঝুঁকিপূর্ণ , তাই আমরা `Promise<T>` ব্যবহার করে আগে থেকে বলে দিতে পারি যে ডাটা টাইপ কি হবে ।

```
async function fetchData<T>(data: T): Promise<T> {
  return data;
}

const response = fetchData<string>("Data loaded successfully");


```

So, Generics `<T>` ব্যবহার করলে আমাদের কোড আরো বেশি নির্ভরযোগ্য এবং ডাটাটাইপে যে গন্ডগোল হয় নি তা নিশ্চিত করা যায়, তাই asynchronous ডেটা নিয়ে কাজ করলেও ডেটা টাইপ নির্ভরযোগ্য থাকে । Promise `<T>` বড় বড় প্রজেক্টে বাগ কমিয়ে আনে এবং কাজ আরো সহজ করে দেয় ।
