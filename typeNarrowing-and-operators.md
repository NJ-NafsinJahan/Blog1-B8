## 📚 **Type Narrowing and its operators**

TypeScript এ কোন ভ্যারিয়েবলে যখন বিভিন্ন রকমের ডাটা থাকে, তখন একটা নির্দিষ্ট টাইপ ডেটা খুঁজে বের করার জন্য একটা প্রসেস চালানো হয়, যেটা হলো Type Narrowing , তো Type Narrowing করে কি এই একাধিক সম্ভাব্য টাইপ ডেটার ভিতর কন্ডিশন চেক করে নির্দিষ্ট একটি টাইপকে আলাদা করে বের করে আনে ।

Type Narrowing করার জন্য TypeScript বিভিন্ন condition ও checking technique ব্যবহার করে , like `typeof`, `instanceof`, `in`....

So, এখানে আমরা `typeof`, `instanceof` & `in` এই ৩ টা operator নিয়ে কথা বলবো:

### ১. `typeof` অপারেটর

`typeof` basically check করে ডেটা টি কি ধরনের, মানে string, number নাকি boolean ইত্যাদি চেক করে ।

```
function checkData(data: string | number) {

  if (typeof data === "string") {
   return("This is a String");
  }

  else {
    return("This is a Number");
  }

}

console.log(checkData("Hello"));
console.log(checkData(100));

```

Typeof থাকায় TS নিজেই বুঝতে পারবেন এটা কোন ধরনের ডাটা।

### ২. `instanceof` অপারেটর

কোনো object নির্দিষ্ট কোনো class থেকে তৈরি হয়েছে তা চেক করতে `instanceof` ব্যবহার করে।

```
class Cat {
  name = "Cat";
}

class Dog {
  name = "Dog";
}

class Owl {
  name = "Owl";
}


type Pet = Cat | Dog | Owl;

const sound = (p: Pet): string => {
  if (p instanceof Cat) {
    return "meow";
  } else if (p instanceof Dog) {
    return "woof";
  } else if (p instanceof Owl) {
    return "Oooo";
  } else {
    const check: never = p;
    return check;
  }
};

console.log(sound(new Cat()));
console.log(sound(new Dog()));
console.log(sound(new Owl()));

```

কোন class থেকে অবজেক্টটি তৈরি হয়েছে তা খুঁজে নিজেই করে আউটপুট দেবে ।

### ৩. `in` অপারেটর

`in` দিয়ে object-এর মধ্যে নির্দিষ্ট কোনো প্রপার্টি আছে কি না তা চেক করে টাইপ আলাদা করে ।

```

type Teacher = { name: string; subject: string;};
type Student = {name: string; studentId: number;};

const Teacher = {name: "Mir",subject: "JavaScript"};
const Student = { name: "Nafsin",studentId: 101};

function checkPerson(person: Student | Teacher): string {
  if ("studentId" in person) {
    return "This is a Student";
  } else {
    return "This is a Teacher";
  }
}
console.log (checkPerson(Student));
console.log (checkPerson(Teacher));

```

এখানে, `in` অপারেটর দিয়ে "studentId" প্রপার্টি চেক করলেই নির্ভুলভাবে বলে দেবে checkPerson ফাংশনটি স্টুডেন্ট নাকি টিচার।

সহজ কথায়, Type Narrowing দিয়ে আগে থেকে সম্ভাব্য কয়েকটি type-এর মধ্যে condition ব্যবহার করে TypeScript-কে বোঝানো যে এই মুহূর্তে কোন type নিয়ে কাজ করা হচ্ছে। যা কোডকে আরও নিরাপদ ও নির্ভুল করে তোলে।
