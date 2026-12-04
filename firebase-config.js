// Firebase কনফিগ (গোপন নয়; ডেটার নিরাপত্তা Firestore Rules দিয়ে)
export const firebaseConfig = {
  apiKey: "AIzaSyBp0PFHWBPGzIDX6w_dcSnbYT0yi2q7aTM",
  authDomain: "nikahnama-afec5.firebaseapp.com",
  projectId: "nikahnama-afec5",
  storageBucket: "nikahnama-afec5.firebasestorage.app",
  messagingSenderId: "584096481766",
  appId: "1:584096481766:web:7b32cfb6dbd3ca01579627",
  measurementId: "G-CEE08VJRHQ"
};
// যে Gmail ঠিকানাগুলো অ্যাপে ঢুকতে পারবে (ছোট হাতের অক্ষরে)
export const ALLOWED = ["kdptalha509@gmail.com", "nourmkhan@gmail.com", "nourk5596@gmail.com"];

// Google Sheet-এর সাথে সংযোগ: Apps Script "Web app" এর ঠিকানা এখানে বসান (গাইডের ধাপ ৪)।
// ফাঁকা রাখলে অ্যাপ আগের মতো Firebase থেকেই ডেটা নেবে।
export const SHEET_API = "https://script.google.com/macros/s/AKfycbwAUPDieykwDJLQdwG5jTXd-eZkLJxZNYzXDgNEB0xfkK8DTphOEGIcPtD9xELo4gvw/exec";
