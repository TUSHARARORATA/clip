// Clip content script (starter version).
// It only looks at the page. It finds the form fields and shows a small Clip bubble.
// It never submits a form and never sends page data anywhere.

function findFormFields() {
  return Array.from(document.querySelectorAll("input, textarea, select"))
    .filter((el) => el.type !== "hidden" && !el.disabled);
}

function showClipBubble(fieldCount) {
  if (document.getElementById("clip-bubble")) return;
  const bubble = document.createElement("div");
  bubble.id = "clip-bubble";
  bubble.textContent = `Clip found ${fieldCount} form field(s). Want help? (demo)`;
  Object.assign(bubble.style, {
    position: "fixed",
    bottom: "16px",
    right: "16px",
    zIndex: "2147483647",
    background: "#fffbe6",
    border: "1px solid #888",
    borderRadius: "8px",
    padding: "8px 12px",
    font: "13px Arial, sans-serif",
    boxShadow: "0 2px 6px rgba(0,0,0,0.2)",
  });
  document.body.appendChild(bubble);
  setTimeout(() => bubble.remove(), 6000);
}

const fields = findFormFields();
if (fields.length > 0) {
  showClipBubble(fields.length);
}
