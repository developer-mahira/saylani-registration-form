 // ---------------------- FIREBASE SETUP ----------------------
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-app.js";
import { getFirestore, collection, addDoc } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-firestore.js";
import { getStorage, ref, uploadBytes, getDownloadURL } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-storage.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.0.1/firebase-analytics.js";

const firebaseConfig = {
  apiKey: "AIzaSyDu6BytoCRvpCKoyajOxMWi0PS7XO7XYsw",
  authDomain: "saylani-registration-for-1fc38.firebaseapp.com",
  projectId: "saylani-registration-for-1fc38",
  storageBucket: "saylani-registration-for-1fc38.firebasestorage.app",
  messagingSenderId: "767306065653",
  appId: "1:767306065653:web:a1e82831f3394794ff07bc",
  measurementId: "G-6NQTFFN13P"
};

const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const storage = getStorage(app);

// ---------------------- DOM ELEMENTS ----------------------
const tabs = document.querySelectorAll(".tab-btn");
const sections = document.querySelectorAll(".tab-section, main.form-wrap");
const regForm = document.getElementById("regForm");
const idcardForm = document.getElementById("idcardForm");
const resultForm = document.getElementById("resultForm");
const statusDiv = document.getElementById("status");
const photoInput = document.getElementById("photo");
const thumb = document.getElementById("thumb");

// ---------------------- TABS FUNCTIONALITY ----------------------
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    // Remove active class from all
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    // Hide all sections
    sections.forEach(sec => sec.setAttribute("aria-hidden", "true"));
    sections.forEach(sec => sec.style.display = "none");

    const target = tab.dataset.target;
    const targetEl = document.getElementById(target);
    if (targetEl) {
      targetEl.style.display = "block";
      targetEl.setAttribute("aria-hidden", "false");
    }

    // Special handling for main registration
    if (target === "form-section") {
      document.querySelector("main.form-wrap").style.display = "block";
    } else {
      document.querySelector("main.form-wrap").style.display = "none";
    }
  });
});

// ---------------------- IMAGE UPLOAD PREVIEW ----------------------
photoInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    if (file.size > 1024 * 1024) {
      alert("File size must be less than 1MB");
      photoInput.value = "";
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      thumb.textContent = "";
      const img = document.createElement("img");
      img.src = reader.result;
      img.style.width = "100%";
      img.style.height = "100%";
      img.style.borderRadius = "6px";
      img.style.objectFit = "cover";
      thumb.appendChild(img);
    };
    reader.readAsDataURL(file);
  }
});

// ---------------------- FORM SUBMIT ----------------------
regForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const submitBtn = document.getElementById("submitBtn");
  submitBtn.disabled = true;
  statusDiv.style.display = "block";
  statusDiv.style.background = "#fff3cd";
  statusDiv.style.color = "#856404";
  statusDiv.textContent = "Submitting... Please wait.";

  try {
    const file = photoInput.files[0];
    let photoURL = "";
    if (file) {
      const storageRef = ref(storage, `photos/${Date.now()}_${file.name}`);
      await uploadBytes(storageRef, file);
      photoURL = await getDownloadURL(storageRef);
    }

    const formData = {
      country: regForm.country.value,
      classPref: regForm.classPref.value,
      gender: regForm.gender.value,
      city: regForm.city.value,
      course: regForm.course.value,
      fullName: regForm.fullName.value,
      fatherName: regForm.fatherName.value,
      email: regForm.email.value,
      phone: regForm.phone.value,
      cnic: regForm.cnic.value,
      dob: regForm.dob.value,
      fcnic: regForm.fcnic.value,
      computerSkill: regForm.computerSkill.value,
      laptop: regForm.laptop.value,
      qualification: regForm.qualification.value,
      address: regForm.address.value,
      photoURL,
      createdAt: new Date().toISOString()
    };

    await addDoc(collection(db, "registrations"), formData);

    statusDiv.style.display = "block";
    statusDiv.style.background = "#e6f4ea";
    statusDiv.style.color = "#155724";
    statusDiv.textContent = "✅ Registration successful!";

    regForm.reset();
    thumb.innerHTML = "+ Upload";
  } catch (error) {
    console.error("Error:", error);
    statusDiv.style.display = "block";
    statusDiv.style.background = "#f8d7da";
    statusDiv.style.color = "#721c24";
    statusDiv.textContent = "❌ Error submitting form. Please try again.";
  }

  submitBtn.disabled = false;
});

// ---------------------- DOWNLOAD ID CARD (DUMMY) ----------------------
idcardForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("🔽 Downloading ID card... (In real app, fetch from Firebase or server)");
});

// ---------------------- VIEW RESULT (DUMMY) ----------------------
resultForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("📄 Viewing Result... (In real app, fetch from Firebase or API)");
});

// ---------------------- INITIAL VIEW ----------------------
document.addEventListener("DOMContentLoaded", () => {
  sections.forEach(sec => sec.style.display = "none");
  document.querySelector("main.form-wrap").style.display = "block"; // Default
});
