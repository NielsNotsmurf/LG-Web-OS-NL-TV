(() => {
  const channels = Array.isArray(window.TV_CHANNELS) ? window.TV_CHANNELS : [];
  const list = document.getElementById("channel-list");
  const video = document.getElementById("video");
  const placeholder = document.getElementById("placeholder");
  const status = document.getElementById("status");
  const nowTitle = document.getElementById("now-title");
  const nowDescription = document.getElementById("now-description");
  let selectedIndex = 0;

  function render() {
    list.innerHTML = "";
    if (!channels.length) {
      const item = document.createElement("li");
      item.className = "channel";
      item.textContent = "Nog geen zenders beschikbaar";
      item.disabled = true;
      list.appendChild(item);
      status.textContent = "Wacht op streambronnen";
      return;
    }
    channels.forEach((channel, index) => {
      const item = document.createElement("li");
      const button = document.createElement("button");
      button.className = "channel" + (index === selectedIndex ? " selected" : "");
      button.textContent = channel.name;
      button.type = "button";
      button.addEventListener("click", () => selectChannel(index));
      item.appendChild(button);
      list.appendChild(item);
    });
  }

  function selectChannel(index) {
    if (!channels[index]) return;
    selectedIndex = index;
    const channel = channels[index];
    nowTitle.textContent = channel.name;
    nowDescription.textContent = channel.description || "";
    status.textContent = "Geselecteerd";
    render();

    if (!channel.streamUrl) {
      placeholder.hidden = false;
      video.classList.remove("active");
      status.textContent = "Geen stream beschikbaar";
      return;
    }

    video.src = channel.streamUrl;
    video.classList.add("active");
    placeholder.hidden = true;
    const result = video.play();
    if (result && typeof result.catch === "function") {
      result.catch(() => { status.textContent = "Afspelen niet gestart"; });
    }
  }

  document.addEventListener("keydown", (event) => {
    if (!channels.length) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      selectChannel(Math.min(selectedIndex + 1, channels.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      selectChannel(Math.max(selectedIndex - 1, 0));
    } else if (event.key === "Enter") {
      event.preventDefault();
      selectChannel(selectedIndex);
    } else if (event.key === "Backspace" || event.key === "Escape") {
      video.pause();
      video.removeAttribute("src");
      video.load();
      video.classList.remove("active");
      placeholder.hidden = false;
      status.textContent = "Kies een zender";
    }
  });

  render();
})();
