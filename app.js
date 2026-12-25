(function () {
  "use strict";

  const config = window.TAXI_CONFIG;
  const destinationSelect = document.getElementById("destination");
  const customDestination = document.getElementById("custom-destination");
  const customDestinationLabel = document.querySelector(".other-label");
  const passengerName = document.getElementById("passenger-name");
  const passengerCount = document.getElementById("passenger-count");
  const driverList = document.getElementById("driver-list");
  const destinationSummary = document.getElementById("destination-summary");

  if (!config || !Array.isArray(config.destinations) || !Array.isArray(config.drivers)) {
    driverList.textContent = "Taxi details could not be loaded. Please contact the terminal staff.";
    return;
  }

  const terminalName = config.terminalName || "Ferry Terminal";
  document.title = terminalName + " | Choose a taxi";
  document.getElementById("terminal-name").textContent = terminalName;
  document.getElementById("pickup-name").textContent = config.pickupName || terminalName;
  document.getElementById("footer-terminal").textContent = terminalName;

  config.destinations.forEach(function (destination) {
    const option = document.createElement("option");
    option.value = destination;
    option.textContent = destination;
    destinationSelect.appendChild(option);
  });

  function getDestination() {
    return destinationSelect.value === "Other destination"
      ? customDestination.value.trim()
      : destinationSelect.value;
  }

  function updateDestination() {
    const needsCustom = destinationSelect.value === "Other destination";
    customDestination.hidden = !needsCustom;
    customDestinationLabel.hidden = !needsCustom;
    destinationSummary.textContent = getDestination() || "Choose below";
  }

  destinationSelect.addEventListener("change", updateDestination);
  customDestination.addEventListener("input", updateDestination);

  function validPhone(phone) {
    return typeof phone === "string" && /^\d{7,15}$/.test(phone);
  }

  function addText(parent, tag, className, value) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    element.textContent = value;
    parent.appendChild(element);
    return element;
  }

  function createBookingLink(phone) {
    const destination = getDestination();
    if (!destination) return "";

    const name = passengerName.value.trim();
    const count = passengerCount.value;
    const lines = [
      "Hello, I am at " + (config.pickupName || terminalName) + " and would like a taxi.",
      "Destination: " + destination,
      "Passengers: " + count
    ];
    if (name) lines.push("Name: " + name);
    lines.push("Please confirm if you are available and the fare. Thank you.");

    return "https://wa.me/" + phone + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function renderDrivers() {
    driverList.replaceChildren();
    const drivers = config.drivers.filter(function (driver) {
      return driver && driver.active !== false && validPhone(driver.phone);
    });

    if (drivers.length === 0) {
      const empty = document.createElement("div");
      empty.className = "empty-state";
      addText(empty, "strong", "", "Taxi contacts are being added");
      addText(empty, "p", "", "Please check with terminal staff for a taxi while the driver list is updated.");
      driverList.appendChild(empty);
      return;
    }

    drivers.forEach(function (driver) {
      const card = document.createElement("article");
      card.className = "driver-card";

      const identity = document.createElement("div");
      identity.className = "driver-identity";
      const avatar = addText(identity, "span", "driver-avatar", (driver.name || "T").trim().charAt(0).toUpperCase());
      avatar.setAttribute("aria-hidden", "true");
      const info = document.createElement("div");
      addText(info, "h3", "", driver.name || "Taxi driver");
      addText(info, "p", "", driver.vehicle || "Taxi");
      identity.appendChild(info);
      card.appendChild(identity);

      const phone = document.createElement("p");
      phone.className = "driver-phone";
      phone.textContent = "Phone / WhatsApp: +" + driver.phone;
      card.appendChild(phone);

      const plate = document.createElement("div");
      plate.className = "plate-row";
      addText(plate, "span", "", "VEHICLE PLATE");
      addText(plate, "strong", "plate-number", driver.plate || "Confirm with driver");
      card.appendChild(plate);

      const actions = document.createElement("div");
      actions.className = "driver-actions";
      const book = document.createElement("a");
      book.className = "button button-whatsapp";
      book.textContent = "Book this taxi on WhatsApp";
      book.href = createBookingLink(driver.phone) || "#destination";
      if (!getDestination()) book.setAttribute("aria-disabled", "true");
      book.addEventListener("click", function (event) {
        const destination = getDestination();
        if (!destination) {
          event.preventDefault();
          (destinationSelect.value === "Other destination" ? customDestination : destinationSelect).focus();
        }
      });
      actions.appendChild(book);

      const call = document.createElement("a");
      call.className = "button button-call";
      call.href = "tel:+" + driver.phone;
      call.textContent = "Call +" + driver.phone;
      call.setAttribute("aria-label", "Call " + (driver.name || "driver") + " at +" + driver.phone);
      actions.appendChild(call);
      card.appendChild(actions);
      driverList.appendChild(card);
    });
  }

  [destinationSelect, customDestination, passengerName, passengerCount].forEach(function (field) {
    field.addEventListener("input", renderDrivers);
    field.addEventListener("change", renderDrivers);
  });

  function showQrCode() {
    const qr = document.getElementById("site-qr");
    const message = document.getElementById("qr-message");
    const url = window.location.href.split("#")[0];
    const host = window.location.hostname;
    const isLocalHost = host === "localhost" || host === "127.0.0.1" || host === "::1" || host.endsWith(".local");
    if (!/^https?:$/.test(window.location.protocol) || isLocalHost) {
      message.textContent = "Publish this page to a public web address to create its QR code.";
      return;
    }

    qr.src = "https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=" + encodeURIComponent(url);
    qr.hidden = false;
    message.hidden = true;
    qr.addEventListener("error", function () {
      qr.hidden = true;
      message.hidden = false;
      message.textContent = "QR image unavailable. Print a QR code for " + url;
    });
  }

  renderDrivers();
  updateDestination();
  showQrCode();
})();
