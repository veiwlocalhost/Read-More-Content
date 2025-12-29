// READ MORE BUTTONS
    const readMoreBtns = document.querySelectorAll('.read_more_btn');

    function ReadMoreLessContent(btn) {
        const parent = btn.parentElement;
        const moreContent = parent.querySelector('.more-content');
        const dots = parent.querySelector('.dots');

        if (!moreContent) return;

        if (moreContent.style.display === "none" || moreContent.style.display === "") {
            moreContent.style.display = "inline";
            if (dots) dots.style.display = "none";
            btn.innerHTML = "Read less";
            btn.setAttribute('aria-expanded', 'true');
        } else {
            moreContent.style.display = "none";
            if (dots) dots.style.display = "inline";
            btn.innerHTML = "Read more";
            btn.setAttribute('aria-expanded', 'false');
        }
    }

    readMoreBtns.forEach(btn => {
        btn.addEventListener('click', () => ReadMoreLessContent(btn));
    });
    
    
    function initTimelineReadToggle(timeline) {
  if (!timeline) return;

  const items = [...timeline.querySelectorAll(".timeline-item")];
  const visibleSteps = parseInt(timeline.dataset.stepLength, 10) || 4;

  if (items.length <= visibleSteps) return;

  // Helper: update vertical timeline line
  function updateTimelineLine() {
    const visibleItems = items.filter(
      item => !item.classList.contains("is-hidden")
    );

    if (!visibleItems.length) return;

    const first = visibleItems[0];
    const last = visibleItems[visibleItems.length - 1];

    const timelineRect = timeline.getBoundingClientRect();
    const firstRect = first.getBoundingClientRect();
    const lastRect = last.getBoundingClientRect();

    const height = lastRect.bottom - firstRect.top;
    timeline.style.setProperty("--timeline-line-height", `${height}px`);
  }

  // Initial state: hide extra steps
  items.slice(visibleSteps).forEach(item =>
    item.classList.add("is-hidden")
  );

  // Create buttons
  const readMoreBtn = document.createElement("button");
  readMoreBtn.className = "read-toggle-btn read-more-btn";
  readMoreBtn.textContent = "Read More";

  const readLessBtn = document.createElement("button");
  readLessBtn.className = "read-toggle-btn read-less-btn";
  readLessBtn.textContent = "Read Less";

  timeline.appendChild(readMoreBtn);
  timeline.appendChild(readLessBtn);

  // Initial calculation
  updateTimelineLine();

  // Expand
  readMoreBtn.addEventListener("click", () => {
    items.forEach(item => item.classList.remove("is-hidden"));
    readMoreBtn.style.display = "none";
    readLessBtn.style.display = "block";
    updateTimelineLine();
  });

  // Collapse
  readLessBtn.addEventListener("click", () => {
    items.slice(visibleSteps).forEach(item =>
      item.classList.add("is-hidden")
    );

    readLessBtn.style.display = "none";
    readMoreBtn.style.display = "block";
    updateTimelineLine();

    items[visibleSteps - 1].scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
}
document.querySelectorAll(".timeline").forEach(initTimelineReadToggle);

// Expandable section 
document.querySelectorAll(".expandable-card").forEach(card => {
                const textEl = card.querySelector("p");
                if (!textEl) return;

                const lines = card.dataset.lines || 2;

                // Apply clamp
                textEl.classList.add("truncate");
                textEl.style.webkitLineClamp = lines;
                textEl.style.display = "-webkit-box";
                textEl.style.webkitBoxOrient = "vertical";
                textEl.style.overflow = "hidden";

                // Create button
                const btn = document.createElement("span");
                btn.className = "readmore-btn";
                btn.textContent = "Read More";

                let expanded = false;

                btn.addEventListener("click", () => {
                    expanded = !expanded;

                    if (expanded) {
                        textEl.classList.remove("truncate");
                        textEl.style.webkitLineClamp = "unset";
                        textEl.style.display = "block";
                        textEl.style.webkitBoxOrient = "unset";
                        btn.textContent = "Read Less";
                    } else {
                        textEl.classList.add("truncate");
                        textEl.style.webkitLineClamp = lines;
                        textEl.style.display = "-webkit-box";
                        textEl.style.webkitBoxOrient = "vertical";
                        textEl.style.overflow = "hidden";
                        btn.textContent = "Read More";
                    }
                });

                card.appendChild(btn);
            });
    // -End Expandable section 