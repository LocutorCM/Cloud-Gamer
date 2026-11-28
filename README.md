# Cloud Gamer

**Cloud Gamer** is a free, self-hosted game-streaming setup. Your Intel iMac runs the games and streams its screen; another device connects remotely using Moonlight.

> **Important:** This does not create a free cloud GPU or turn the iMac into a high-end gaming PC. The iMac remains the computer doing all game processing. Performance depends on its Intel graphics, available memory, network, and the games you run.

## Project goals

- $0 software/subscription cost using free and open-source tools.
- Host target: Intel iMac (Retina 4K, 21.5-inch, Late 2015), macOS Monterey, 8 GB RAM, SSD.
- Streaming host: [Sunshine](https://github.com/LizardByte/Sunshine).
- Streaming client: [Moonlight](https://moonlight-stream.org/).
- Optional private remote network: [Tailscale](https://tailscale.com/).
- A lightweight local companion dashboard (no game streaming is implemented by the dashboard itself).

## Quick start

1. Read [the Mac host guide](docs/MAC-HOST.md).
2. Install Sunshine on the iMac from its official releases: https://github.com/LizardByte/Sunshine/releases
3. Install Moonlight on the device you will play from: https://moonlight-stream.org/
4. For play outside your home, install Tailscale on both devices and sign in to the same tailnet: https://tailscale.com/download
5. Run the local compatibility check:

```bash
chmod +x scripts/*.sh
./scripts/diagnostics.sh
```

6. Pair Moonlight with Sunshine while both devices are on the same network first. Follow Sunshine's setup page and enter the pairing PIN in its web UI.

## Security

- Do not expose Sunshine's web administration interface directly to the public internet.
- Do not forward Sunshine ports on your router as a first step. Use a private VPN such as Tailscale for remote access.
- Use a strong, unique Sunshine administrator password.
- Only pair devices you trust.
- The dashboard in `web/` is static and does not collect credentials.

## Repository layout

- `docs/MAC-HOST.md`: setup and limitations for the iMac.
- `docs/NETWORKING.md`: home-network and remote-access notes.
- `scripts/diagnostics.sh`: read-only host diagnostics.
- `web/`: lightweight project dashboard.

## License

MIT. See [LICENSE](LICENSE).

## Status

Initial scaffold. The next milestone is to install and test Sunshine on the actual iMac, then validate capture, audio, encoding, and latency before adding automation.
