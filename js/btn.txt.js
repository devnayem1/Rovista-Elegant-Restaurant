// Wait until DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".split-text .pq-button-text");

  buttons.forEach((textElement) => {
    const text = textElement.textContent;

      // Split into characters instead of words
    const wrappedChars = text
        .split("") // split every character
        .map(char => {
          // Keep spaces visible
          if (char === " ") return `<span class="char">&nbsp;</span>`;
          return `<span class="char">${char}</span>`;
        })
        .join("");

        textElement.innerHTML = wrappedChars;
      });
});

document.querySelectorAll('.pq-button.pq-button-flat').forEach(function(btn) {
  btn.addEventListener('mouseenter', function() {
    btn.querySelectorAll('.pq-button-text span').forEach(function(span, idx) {
      span.style.animationDelay = (0.03 * idx) + 's';
      span.style.opacity = ''; // Remove any manual opacity reset
    });
  });
  btn.addEventListener('mouseleave', function() {
    btn.querySelectorAll('.pq-button-text span').forEach(function(span) {
      span.style.animationDelay = '';
      // Do not set opacity = 0 here!
    });
  });
});