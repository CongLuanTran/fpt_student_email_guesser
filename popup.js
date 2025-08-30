const getEmails = async () => {
  let [tab] = await browser.tabs.query({ active: true, currentWindow: true })
  const result = await browser.scripting.executeScript({
    target: { tabId: tab.id },
    files: ["content.js"]
  })
  return result[0].result || []
}

const renderEmails = (emails) => {
  const form = document.getElementById("emailForm")
  form.innerHTML = ""

  emails.forEach((email) => {
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.name = "email";
    checkbox.value = email;
    checkbox.checked = true; // auto-ticked

    label.appendChild(checkbox);
    label.appendChild(document.createTextNode(" " + email));
    form.appendChild(label);
  });

  document.getElementById("mailtoBtn").style.display = "block";
}

document.getElementById("guessEmails").addEventListener("click", async () => {
  const emails = await getEmails()
  renderEmails(emails)
})

document.getElementById("mailtoBtn").addEventListener("click", () => {
  const selected = Array.from(document.querySelectorAll("input[name=email]:checked"))
    .map(cb => cb.value);

  if (selected.length > 0) {
    // Build mailto link
    const mailto = "mailto:" + selected.join(",");
    window.open(mailto)
    window.close()
  } else {
    alert("Please select at least one email.");
  }
});
