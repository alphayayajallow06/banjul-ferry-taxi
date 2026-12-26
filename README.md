# Taxi Chauffeurr

A simple, mobile-first taxi directory and WhatsApp booking page. Passengers choose a destination, select a listed taxi, and open a pre-filled WhatsApp message to that driver. The pickup location is configured separately from the Taxi Chauffeurr brand.

## What it does

- Shows each participating driver's name, vehicle plate, and WhatsApp/call number.
- Lets a passenger select a destination, optionally enter their name, and choose the number of passengers.
- Opens WhatsApp with a ready-to-send request addressed directly to the chosen driver.
- Offers a call button as a fallback and a button to download a QR code for the deployed booking page.
- Does not require an app install, account, database, or server.

**Important:** WhatsApp opens the passenger's app with a draft message. The passenger must review and tap **Send**. This starter is not an automated WhatsApp bot and does not guarantee a taxi or fare. Agree the fare and pickup details with the driver before travelling.

## Run it locally

1. Download the **complete repository ZIP**: on the GitHub repository page choose **Code → Download ZIP**. Do not download files one at a time. Extract the ZIP; the `banjul-ferry-taxi` folder must contain `index.html`, `styles.css`, `app.js`, `config.js`, and `favicon.svg`.
2. Open `config.js` and add consenting, verified drivers (instructions below).
3. On Windows, double-click `START-WINDOWS.bat`. It opens the local app in your browser and starts the server. Keep the command window open while using the app; press **Ctrl+C** there to stop it.
4. On Mac/Linux, open a terminal in the folder containing `index.html`, run `python3 -m http.server 8000 --bind 127.0.0.1`, and visit `http://localhost:8000`.
5. WhatsApp booking links work locally after a driver and destination are selected. The QR code is only available after the app has a public web address.

No build step or package installation is required.

## Add or update taxi drivers

Edit `config.js`. Each driver is one object in the `drivers` array:

```js
{
  name: "Driver display name",
  phone: "2201234567",
  plate: "BJL 1234 A",
  vehicle: "Sedan",
  active: true
}
```

- `phone` must be the full international number using digits only, with the country code and no `+`, spaces, or punctuation. For The Gambia, the country code is `220`.
- Set `active: false` to hide a driver without deleting their details.
- Only publish a driver's number, name, and vehicle details with their permission. This file is public when the site is deployed.
- Keep each driver inside the `drivers` array brackets (`[` and `]`), including when there is only one driver. Separate multiple driver objects with commas.

The destinations and terminal name are in the same file. Change them there if you replicate the app for another terminal.

## Publish the app and make the terminal QR code

This is a static website. GitHub Pages can publish it; availability for a private repository depends on your GitHub plan. If Pages is unavailable, you can deploy these static files through another web host:

1. Push the files to the repository's `main` branch.
2. On GitHub, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. Wait for GitHub Pages to publish the site. Copy the public URL shown in Pages.
5. Open that URL on a phone and test both **Book this taxi on WhatsApp** and **Call**.
6. On the site, choose **Download booking QR** to save a QR image linking to the site's current public address. Print it for passengers and scan-test it with a phone camera.

The QR image is created by `api.qrserver.com` from the public site URL when the download button is clicked. It contains only the booking-page address, not a passenger's details. The page itself still works if that QR image service is unavailable; create a QR for the site URL using another trusted QR generator as a fallback.

## Replicate this for another location

1. Copy the repository files into a new repository or website folder.
2. In `config.js`, change `terminalName`, the pickup wording in `app.js`, the destination list, and driver entries.
3. Use international-format driver phone numbers and get permission to publish them.
4. Publish the static files at a stable HTTPS URL.
5. Scan-test the QR code and test booking links on both Android and iPhone.
6. Print the QR with a short instruction such as “Scan to choose your destination and message a taxi driver.”

No secrets belong in `config.js`; everything in the static site can be viewed by visitors.

## How a booking works

1. Passenger scans the terminal QR or visits the site.
2. Passenger chooses a destination and taxi, then enters optional details.
3. The site builds a message and opens `wa.me` for the driver's number.
4. Passenger reviews and sends it in WhatsApp.
5. Driver and passenger confirm availability, pickup point, and fare directly.

The app does not store passenger details, send messages automatically, take payment, or verify drivers. The passenger's device and WhatsApp account are needed to send the request. The driver needs WhatsApp for messages; the call fallback uses the device's telephone app.

## Files

- `index.html` — accessible page structure.
- `styles.css` — responsive layout and styling.
- `app.js` — destination selection, driver cards, booking links, and QR display.
- `config.js` — terminal settings, destinations, and driver directory.

## Operations and privacy

Keep the driver list current. Remove or deactivate drivers promptly when they stop participating, and periodically call each number to confirm it still belongs to that driver. The public listing can expose a driver's phone number and plate to anyone with the URL. Do not add passenger tracking or private passenger information to this static app.
