(() => {
  const channels = Array.isArray(window.TV_CHANNELS) ? window.TV_CHANNELS : [];
  const list = document.getElementById("channel-list");
  const count = document.getElementById("service-count");
  const title = document.getElementById("detail-title");
  const description = document.getElementById("detail-description");
  const detailStatus = document.getElementById("detail-status");
  const openButton = document.getElementById("open-service");
  let selectedIndex = 0;

  function select(index) {
    if (!channels[index]) return;
    selectedIndex = index;
    const channel = channels[index];
    title.textContent = channel.name;
    description.textContent = channel.availability || channel.description || "";
    detailStatus.textContent = channel.provider || "Officiële omroep";
    openButton.disabled = !channel.url;
    openButton.onclick = () => {
      if (channel.url && window.webOS && window.webOS.service) {
        window.webOS.service.request("luna://com.webos.applicationManager", {
          method: "launch",
          parameters: { id: "com.webos.app.browser", params: { target: channel.url } },
          onFailure: () => { detailStatus.textContent = "Open de omroeppagina via de browser op je tv."; }
        });
      } else if (channel.url) {
        window.location.href = channel.url;
      }
    };
    render();
  }

  function render() {
    list.innerHTML = "";
    channels.forEach((channel, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "channel-card" + (index === selectedIndex ? " selected" : "");
      button.setAttribute("aria-label", channel.name + ", " + channel.group);
      button.innerHTML = '<span class="card-top"><span class="channel-number">' +
        String(index + 1).padStart(2, "0") + '</span><span class="card-arrow">↗</span></span>' +
        '<span class="card-name"></span><span class="card-group"></span>';
      button.querySelector(".card-name").textContent = channel.name;
      button.querySelector(".card-group").textContent = channel.group;
      button.addEventListener("click", () => select(index));
      button.addEventListener("focus", () => { selectedIndex = index; updateSelection(); });
      list.appendChild(button);
    });
    count.textContent = channels.length + " zenders";
    updateSelection();
  }

  function updateSelection() {
    [...list.children].forEach((el, i) => el.classList.toggle("selected", i === selectedIndex));
  }

  document.addEventListener("keydown", event => {
    if (!channels.length) return;
    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      event.preventDefault();
      select(Math.min(selectedIndex + 1, channels.length - 1));
      list.children[selectedIndex]?.focus();
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      event.preventDefault();
      select(Math.max(selectedIndex - 1, 0));
      list.children[selectedIndex]?.focus();
    } else if (event.key === "Enter") {
      if (document.activeElement === openButton) return;
      event.preventDefault();
      select(selectedIndex);
    } else if (event.key === "Backspace" || event.key === "Escape") {
      title.textContent = "Kies een dienst";
      description.textContent = "Selecteer een tegel voor informatie en kijkmogelijkheden.";
      detailStatus.textContent = "Officiële dienst";
    }
  });

  render();
  if (channels.length) select(0);
})();
