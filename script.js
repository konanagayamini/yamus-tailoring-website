import {
    collection,
    addDoc,
    serverTimestamp
} from "https://www.gstatic.com/firebasejs/12.17.1/firebase-firestore.js";

import { db } from "./firebase.js";

const form = document.getElementById("appointmentForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const submitButton = form.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.textContent;

    // Read and validate the form values before writing to Firestore.
    const appointment = {
        name: document.getElementById("name").value.trim(),
        phone: document.getElementById("phone").value.trim(),
        email: document.getElementById("email").value.trim(),
        date: document.getElementById("date").value,
        time: document.getElementById("time").value,
        service: document.getElementById("service").value,
        details: document.getElementById("details").value.trim(),
        createdAt: serverTimestamp()
    };

    if (!appointment.name || !appointment.phone || !appointment.email ||
        !appointment.date || !appointment.time || !appointment.service) {
        message.textContent = "Please complete all required fields.";
        message.style.color = "red";
        return;
    }

    submitButton.disabled = true;
    submitButton.textContent = "Booking...";
    message.textContent = "";

    try {
        const docRef = await addDoc(collection(db, "appointments"), appointment);

        message.textContent = `Appointment booked successfully! Reference: ${docRef.id}`;
        message.style.color = "green";
        form.reset();
    } catch (error) {
        console.error("Error saving appointment to Firestore:", error);

        message.textContent = `Booking failed: ${error.message}. Check the browser console and Firestore rules.`;
        message.style.color = "red";
    } finally {
        submitButton.disabled = false;
        submitButton.textContent = originalButtonText;
    }
});
