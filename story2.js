(() => {
  function initializeChapterNavigation() {
    const book = document.getElementById("book-text");
    const chapters = book ? Array.from(book.querySelectorAll(".chapter")) : [];
    const indicator = document.getElementById("chapter-indicator");
    const previousButton = document.getElementById("prev-btn");
    const nextButton = document.getElementById("next-btn");

    if (chapters.length === 0 || !indicator || !previousButton || !nextButton) return;

    let currentChapter = 0;

    function displayChapter(index) {
      currentChapter = Math.max(0, Math.min(index, chapters.length - 1));

      chapters.forEach((chapter, chapterIndex) => {
        const isCurrent = chapterIndex === currentChapter;
        chapter.classList.toggle("active", isCurrent);
        chapter.hidden = !isCurrent;
      });

      indicator.textContent = "Chapter " + (currentChapter + 1) + " of " + chapters.length;
      previousButton.disabled = currentChapter === 0;
      nextButton.disabled = currentChapter === chapters.length - 1;
    }

    previousButton.addEventListener("click", () => displayChapter(currentChapter - 1));
    nextButton.addEventListener("click", () => displayChapter(currentChapter + 1));
    displayChapter(0);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeChapterNavigation);
  } else {
    initializeChapterNavigation();
  }
})();