const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }

  const d = new FormData(form);
  const subject = "Message from " + d.get("name");
  const body = d.get("message") + "\n\nName: " + d.get("name") + "\nPhone: " + d.get("phone");

  // Opens the visitor's email app with everything filled in
  location.href = "mailto:pandarbaccha@gmail.com?subject=" +
    encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);

  note.hidden = false;
  note.textContent = "আপনার ইমেইল অ্যাপ খুলেছে। সেখান থেকে Send চাপলেই বার্তা চলে যাবে।";
});
