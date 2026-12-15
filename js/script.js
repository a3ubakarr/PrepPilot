
// Innovation tabs
const innovationData = {
  incremental: {
    title: "Incremental Innovation",
    description: "PrepPilot improves an existing process: daily food preparation. It adds digital record-keeping and data-based suggestions without replacing the entire way a kitchen operates."
  },
  radical: {
    title: "Radical Innovation",
    description: "Radical innovation introduces a fundamentally new product or technology. PrepPilot is not classified as radical because it improves an existing process."
  },
  disruptive: {
    title: "Disruptive Innovation",
    description: "Disruptive innovation changes a market by offering a new alternative to existing solutions. PrepPilot is not claiming to disrupt the food technology market."
  },
  architectural: {
    title: "Architectural Innovation",
    description: "Architectural innovation rearranges existing components into a new system. PrepPilot's primary focus is improving an existing preparation process."
  }
};

const tabs = document.querySelectorAll(".tab");
const tabContent = document.getElementById("tab-content");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => item.classList.remove("active"));
    tab.classList.add("active");

    const selected = innovationData[tab.dataset.type];

    tabContent.innerHTML = `
      <p class="eyebrow">INNOVATION TYPE</p>
      <h3>${selected.title}</h3>
      <p>${selected.description}</p>
    `;
  });
});

// Waitlist demo form
const waitlistForm = document.getElementById("waitlist-form");

waitlistForm.addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("owner-name").value.trim();
  const message = document.getElementById("form-message");

  message.textContent = `Thank you, ${name}. Your demo submission is complete!`;
  waitlistForm.reset();
});

console.log("PrepPilot is ready.");
