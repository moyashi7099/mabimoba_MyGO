const quickContents = document.querySelector(".quick-contents");
const quickContentsList = quickContents.querySelector("nav");
quickContentsList.append(document.querySelector(".contents-groups").cloneNode(true));
quickContents.hidden = false;

const contentsLinks = document.querySelectorAll('#contents a[href^="#"], .quick-contents-list a[href^="#"]');
const tips = document.querySelectorAll(".tip");

function selectTip(hash) {
  for (const tip of tips) {
    tip.classList.toggle("is-selected", hash === "#" + tip.id);
  }

  for (const link of contentsLinks) {
    if (link.hash === hash) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

function openTipPart(hash) {
  const tip = document.getElementById(hash.slice(1));
  const part = tip?.closest(".guide-part");
  if (part && !part.open) {
    part.open = true;
    return tip;
  }
}

function selectTipFromLocation() {
  const hash = window.location.hash;
  openTipPart(hash)?.scrollIntoView();
  selectTip(hash);
}

for (const summary of document.querySelectorAll(".guide-part > summary")) {
  summary.addEventListener("click", () => {
    const part = summary.parentElement;
    if (!part.open) {
      requestAnimationFrame(() => {
        if (part.open) {
          summary.scrollIntoView({ block: "start" });
        }
      });
    }
  });
}

for (const tip of tips) {
  tip.addEventListener("click", (event) => {
    if (event.target.closest("a, button") || window.getSelection()?.type === "Range") {
      return;
    }
    selectTip("#" + tip.id);
  });
}

for (const link of contentsLinks) {
  link.addEventListener("click", (event) => {
    if (!event.ctrlKey && !event.metaKey && !event.shiftKey && !event.altKey) {
      openTipPart(link.hash);
      selectTip(link.hash);
      quickContents.open = false;
    }
  });
}

document.querySelector(".back-to-contents").addEventListener("click", () => {
  quickContents.open = false;
  selectTip("");
});

quickContents.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && quickContents.open) {
    quickContents.open = false;
    quickContents.querySelector("summary").focus();
  }
});

window.addEventListener("hashchange", selectTipFromLocation);
selectTipFromLocation();
