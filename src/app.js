(() => {
  "use strict";
  const channels = Array.isArray(window.TV_CHANNELS) ? window.TV_CHANNELS : [];
  const grid = document.getElementById("channel-list");
  const count = document.getElementById("service-count");
  const title = document.getElementById("detail-title");
  const description = document.getElementById("detail-description");
  const provider = document.getElementById("detail-status");
  const openButton = document.getElementById("open-service");
  const search = document.getElementById("channel-search");
  const filters = [...document.querySelectorAll("[data-filter]")];
  const empty = document.getElementById("empty-state");
  let activeFilter = "all";
  let visible = channels.slice();
  let selected = 0;
  let focusedControl = "grid";

  function filteredChannels() {
    const query = search.value.trim().toLocaleLowerCase("nl");
    return channels.filter(channel => {
      const groupMatch = activeFilter === "all" || channel.group.toLowerCase() === activeFilter;
      const text = [channel.name, channel.group, channel.provider, channel.description].join(" ").toLocaleLowerCase("nl");
      return groupMatch && (!query || text.includes(query));
    });
  }

  function showDetails(channel) {
    title.textContent = channel ? channel.name : "Kies een zender";
    description.textContent = channel
      ? (channel.availability || channel.description || "Bekijk de officiële website van deze omroep.")
      : "Selecteer een tegel voor informatie en kijkmogelijkheden.";
    provider.textContent = channel ? (channel.provider || "Officiële omroep") : "Officiële dienst";
    openButton.disabled = !channel || !channel.url;
    openButton.dataset.url = channel && channel.url ? channel.url : "";
  }

  function render(keepFocus) {
    visible = filteredChannels();
    selected = Math.max(0, Math.min(selected, visible.length - 1));
    grid.replaceChildren();
    visible.forEach((channel, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "channel-card";
      button.setAttribute("aria-label", channel.name + ", " + channel.group);
      const top = document.createElement("span");
      top.className = "card-top";
      const number = document.createElement("span");
      number.className = "channel-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const arrow = document.createElement("span");
      arrow.className = "card-arrow";
      arrow.textContent = "↗";
      top.append(number, arrow);
      const name = document.createElement("span");
      name.className = "card-name";
      name.textContent = channel.name;
      const group = document.createElement("span");
      group.className = "card-group";
      group.textContent = channel.group;
      button.append(top, name, group);
      button.addEventListener("focus", () => {
        selected = index;
        focusedControl = "grid";
        showDetails(channel);
        updateSelection();
      });
      button.addEventListener("click", () => openChannel(channel));
      grid.appendChild(button);
    });
    count.textContent = visible.length + (visible.length === 1 ? " zender" : " zenders");
    empty.hidden = visible.length > 0;
    if (visible.length) {
      showDetails(visible[selected]);
      updateSelection();
      if (keepFocus && focusedControl === "grid") grid.children[selected].focus();
    } else {
      showDetails(null);
    }
  }

  function updateSelection() {
    [...grid.children].forEach((item, index) => {
      item.classList.toggle("selected", index === selected);
    });
  }

  function openChannel(channel) {
    if (!channel || !channel.url) return;
    const url = channel.url;
    if (window.webOS && window.webOS.service && typeof window.webOS.service.request === "function") {
      window.webOS.service.request("luna://com.webos.applicationManager", {
        method: "launch",
        parameters: { id: "com.webos.app.browser", params: { target: url } },
        onFailure: () => { provider.textContent = "Browser niet gestart. Open de URL via de tv-browser."; }
      });
      return;
    }
    window.location.href = url;
  }

  function moveSelection(key) {
    if (!visible.length) return;
    const columns = window.innerWidth >= 1000 ? 4 : 3;
    let next = selected;
    if (key === "ArrowRight") next = Math.min(selected + 1, visible.length - 1);
    if (key === "ArrowLeft") next = Math.max(selected - 1, 0);
    if (key === "ArrowDown") next = Math.min(selected + columns, visible.length - 1);
    if (key === "ArrowUp") next = Math.max(selected - columns, 0);
    selected = next;
    focusedControl = "grid";
    grid.children[selected].focus();
  }

  filters.forEach(button => button.addEventListener("click", () => {
    activeFilter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    selected = 0;
    focusedControl = "grid";
    render(false);
    if (grid.children.length) grid.children[0].focus();
  }));

  search.addEventListener("input", () => {
    selected = 0;
    render(false);
  });
  search.addEventListener("focus", () => { focusedControl = "search"; });
  openButton.addEventListener("focus", () => { focusedControl = "open"; });
  openButton.addEventListener("click", () => {
    const channel = visible[selected];
    openChannel(channel);
  });

  document.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft" ||
        event.key === "ArrowUp" || event.key === "ArrowDown") {
      if (document.activeElement === search) return;
      if (document.activeElement === openButton) {
        if (event.key === "ArrowUp") {
          event.preventDefault();
          if (grid.children[selected]) grid.children[selected].focus();
        }
        return;
      }
      event.preventDefault();
      moveSelection(event.key);
    } else if (event.key === "Escape" || event.key === "Backspace") {
      if (document.activeElement === search && search.value) {
        search.value = "";
        render(false);
      } else {
        search.blur();
        if (grid.children[selected]) grid.children[selected].focus();
      }
    } else if (event.key === "Enter" && document.activeElement === grid) {
      event.preventDefault();
      openChannel(visible[selected]);
    }
  });

  render(false);
  if (grid.children.length) grid.children[0].focus();
})();