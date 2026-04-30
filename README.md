# Samsung Web Remote

A small Vite + React app for controlling a Samsung Smart TV from the browser.
The browser talks to a local Node API, and that API uses `samsung-tv-remote` to
connect to the TV.

## Run

```sh
npm install
npm run dev
```

Open the Vite URL shown in the terminal, usually `http://localhost:5173`.

## TV Connection

Enter the TV IP address and connect. On first use, the TV may show a pairing
prompt; accept it with the physical remote or TV controls.

Port is optional. The app defaults to `8002`, which is the library default for
newer Samsung TVs. Some models may need `8001`, and older legacy models may use
`55000`.

MAC address is optional for normal remote commands. It is only required for the
Wake-on-LAN command.

## Scripts

```sh
npm run dev          # run Vite and the local API together
npm run dev:client   # Vite only
npm run dev:server   # API only, on 127.0.0.1:5174
npm run build        # type-check and build the frontend
npm run lint         # lint the project
```
