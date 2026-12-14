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

  const columns = () => window.innerWidth >= 1100 ? 4 : 3;
  const cards = () => [...grid.querySelectorAll(".channel-card")];

  function filteredChannels() {
    const query = search.value.trim().toLocaleLowerCase("nl");
    return channels.filter(channel => {
      const groupMatch = activeFilter === "all" || channel.group.toLowerCase() === activeFilter;
      const text = [channel.name, channel.group, channel.provider, channel.description]
        .join(" ").toLocaleLowerCase("nl");
      return groupMatch && (!query || text.includes(query));
    });
  }

  function showDetails(channel) {
    title.textContent = channel ? channel.name : "Geen zender geselecteerd";
    description.textContent = channel
      ? (channel.availability || channel.description || "Bekijk de officiële website van deze omroep.")
      : "Pas je filter of zoekopdracht aan.";
    provider.textContent = channel ? (channel.provider || "Officiële omroep") : "Geen selectie";
    openButton.disabled = !channel || !channel.url;
    openButton.dataset.url = channel && channel.url ? channel.url : "";
  }

  function render({ focusIndex = null } = {}) {
    visible = filteredChannels();
    selected = visible.length ? Math.min(selected, visible.length - 1) : 0;
    grid.replaceChildren();

    visible.forEach((channel, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "channel-card";
      button.dataset.index = String(index);
      button.setAttribute("aria-label", channel.name + ", " + channel.group);

      const top = document.createElement("span");
      top.className = "card-top";
      const number = document.createElement("span");
      number.className = "channel-number";
      number.textContent = String(index + 1).padStart(2, "0");
      const arrow = document.createElement("span");
      arrow.className = "card-arrow";
      arrow.setAttribute("aria-hidden", "true");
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
        showDetails(channel);
        updateSelection();
      });
      button.addEventListener("click", () => openChannel(channel));
      grid.appendChild(button);
    });

    count.textContent = visible.length + (visible.length === 1 ? " zender" : " zenders");
    empty.hidden = visible.length > 0;
    showDetails(visible[selected] || null);
    updateSelection();

    if (focusIndex !== null && cards()[focusIndex]) focusCard(focusIndex);
  }

  function updateSelection() {
    cards().forEach((card, index) => {
      const active = index === selected;
      card.classList.toggle("selected", active);
      card.setAttribute("aria-pressed", String(active));
    });
  }

  function focusCard(index) {
    const list = cards();
    if (!list.length) return;
    selected = Math.max(0, Math.min(index, list.length - 1));
    list[selected].focus();
    list[selected].scrollIntoView({ block: "nearest", inline: "nearest" });
  }

  function openChannel(channel) {
    if (!channel || !channel.url) return;
    const url = channel.url;
    if (window.webOS && window.webOS.service &&
        typeof window.webOS.service.request === "function") {
      window.webOS.service.request("luna://com.webos.applicationManager", {
        method: "launch",
        parameters: { id: "com.webos.app.browser", params: { target: url } },
        onFailure: () => {
          provider.textContent = "Browser kon niet worden geopend. Probeer de tv-browser.";
        }
      });
      return;
    }
    window.location.href = url;
  }

  function activeFilterIndex() {
    return filters.findIndex(button => button.classList.contains("active"));
  }

  function focusFilter(index) {
    if (filters[index]) filters[index].focus();
  }

  function activateFilter(button) {
    activeFilter = button.dataset.filter;
    filters.forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    selected = 0;
    render({ focusIndex: visible.length ? 0 : null });
  }

  filters.forEach(button => {
    button.addEventListener("click", () => activateFilter(button));
  });

  search.addEventListener("input", () => {
    selected = 0;
    render();
  });

  openButton.addEventListener("click", () => openChannel(visible[selected]));

  function handleGridNavigation(key) {
    if (!visible.length) {
      if (key === "ArrowUp") focusFilter(activeFilterIndex());
      return;
    }

    const cols = columns();
    const row = Math.floor(selected / cols);
    const col = selected % cols;
    let next = selected;

    if (key === "ArrowRight" && col < cols - 1 && selected + 1 < visible.length) next = selected + 1;
    if (key === "ArrowLeft" && col > 0) next = selected - 1;
    if (key === "ArrowDown") {
      const candidate = selected + cols;
      if (candidate < visible.length) next = candidate;
      else {
        openButton.focus();
        return;
      }
    }
    if (key === "ArrowUp") {
      if (row === 0) {
        focusFilter(activeFilterIndex());
        return;
      }
      next = Math.min((row - 1) * cols + col, visible.length - 1);
    }
    focusCard(next);
  }

  document.addEventListener("keydown", event => {
    const key = event.key;
    const directional = ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(key);
    if (!directional) {
      if (key === "Escape" || key === "Backspace") {
        if (document.activeElement === search && search.value) {
          search.value = "";
          render();
        } else if (document.activeElement !== cards()[selected]) {
          focusCard(selected);
        }
      }
      return;
    }

    const target = document.activeElement;
    if (target === search) {
      if (key === "ArrowDown") {
        event.preventDefault();
        focusCard(selected);
      }
      return;
    }

    if (target.matches("[data-filter]")) {
      const index = filters.indexOf(target);
      if (key === "ArrowRight") {
        event.preventDefault();
        focusFilter(Math.min(index + 1, filters.length - 1));
      } else if (key === "ArrowLeft") {
        event.preventDefault();
        focusFilter(Math.max(index - 1, 0));
      } else if (key === "ArrowDown") {
        event.preventDefault();
        if (visible.length) focusCard(0);
        else search.focus();
      } else if (key === "ArrowUp") {
        event.preventDefault();
        search.focus();
      }
      return;
    }

    if (target.classList.contains("channel-card")) {
      event.preventDefault();
      handleGridNavigation(key);
      return;
    }

    if (target === openButton) {
      if (key === "ArrowUp") {
        event.preventDefault();
        focusCard(selected);
      } else if (key === "ArrowLeft") {
        event.preventDefault();
        focusCard(selected);
      }
    }
  });

  render();
  if (cards().length) focusCard(0);
})();
