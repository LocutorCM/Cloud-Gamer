# Cloud Gamer

**Cloud Gamer** is a free, self-hosted game-streaming setup. Your Intel iMac runs the games and streams its screen; another device connects remotely using Moonlight.

> **Important:** This does not create a free cloud GPU or turn the iMac into a high-end gaming PC. The iMac remains the computer doing all game processing. Performance depends on its graphics, available memory, network, and the games you run.

## Project goals

- $0 software/subscription cost using free and open-source tools.
- Host target: Intel iMac (Retina 4K, 21.5-inch, Late 2015), macOS Monterey, 8 GB RAM, SSD.
- Streaming host: [Sunshine](https://github.com/LizardByte/Sunshine).
- Streaming client: [Moonlight](https://moonlight-stream.org/).
- Remote networking: to be selected after local testing. **Current Tailscale for macOS requires Ventura 13 or later**, so it is not a ready-made option for this Monterey host.
- A lightweight browser arcade with a playable Snake game, plus the setup dashboard. The arcade runs locally in the browser; it is not a remote PC game stream.

## Quick start

1. Read [the Mac host guide](docs/MAC-HOST.md).
2. Install Sunshine on the iMac from its official releases: https://github.com/LizardByte/Sunshine/releases
3. Install Moonlight on the device you will play from: https://moonlight-stream.org/
4. Pair Moonlight with Sunshine while both devices are on the same home network.
5. Run the local compatibility check:

```bash
chmod +x scripts/diagnostics.sh
./scripts/diagnostics.sh
```

6. Test desktop streaming at 720p/30 FPS before trying games.

## Security

- Do not expose Sunshine's web administration interface directly to the public internet.
- Do not forward Sunshine ports on your router as a first step.
- Use a maintained private VPN with software supported by both host and client when remote access is configured.
- Use a strong, unique Sunshine administrator password.
- Only pair devices you trust.

## Repository layout

- `docs/MAC-HOST.md`: setup and limitations for the iMac.
- `docs/NETWORKING.md`: home-network and remote-access notes.
- `scripts/diagnostics.sh`: read-only host diagnostics.
- `web/`: lightweight project dashboard.

## License

MIT. See [LICENSE](LICENSE).

## Status

Initial scaffold committed. The next milestone is to install and test Sunshine on the actual iMac, then validate capture, audio, encoding, and latency before adding automation.
