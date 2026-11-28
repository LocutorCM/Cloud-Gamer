# macOS host setup — Intel iMac 2015

Target machine: iMac Retina 4K 21.5-inch (Late 2015), Intel Core i5 quad-core, 8 GB RAM, SSD, macOS Monterey.

## Reality check

This iMac is the gaming host, not just a thin client. It must render the game and encode the stream. Its graphics hardware and 8 GB RAM limit which games are practical. Start with lightweight/older games and low resolution settings.

Sunshine supports macOS 12 and newer, but macOS hosting is explicitly experimental. Current Sunshine documentation also says gamepad emulation does not work on macOS. Screen capture, audio capture, input, and hardware encoding must be tested on this exact iMac before treating it as a usable gaming host. See the [official macOS setup guide](https://docs.lizardbyte.dev/projects/sunshine/latest/md_docs_2getting__started.html).

## 1. Prepare macOS

1. Confirm the exact macOS version in **Apple menu → About This Mac**.
2. Open **System Information → Graphics/Displays** and note the GPU model.
3. Keep at least 20 GB of free SSD space.
4. Connect the iMac to the router using Ethernet if possible.
5. Prevent the Mac from sleeping while you intend to host. Keep display sleep separate if possible.
6. Do not disable macOS security protections globally.

## 2. Install Sunshine

1. Open the official release page: https://github.com/LizardByte/Sunshine/releases
2. Choose the macOS `x86_64` build for Intel, if available. Do not install an Apple Silicon-only build.
3. Open the DMG, drag Sunshine to Applications, and eject the DMG.
4. Launch Sunshine and complete its first-run setup.
5. Open the local web administration address shown by Sunshine. Create a strong, unique administrator password.
6. In macOS Privacy & Security, grant only the screen/audio/input permissions Sunshine documents and actually requests. Restart Sunshine after changing permissions if instructed.

If the current release no longer supports Monterey, check official release notes for a compatible version. Do not download builds from third-party sites.

**Known macOS limitation:** Sunshine's macOS host support is experimental and gamepad emulation is unavailable. Keyboard/mouse may work, but controller support must not be assumed.

## 3. Install Moonlight on the player device

Download Moonlight only from https://moonlight-stream.org/ or its linked official app stores. The Moonlight client supports older macOS versions than the current Tailscale app; check the exact client release requirements for the device you use.

On the same home network, discover the iMac or add its local IP address manually. Pair using the PIN shown by Moonlight and approve it in Sunshine's web UI.

## 4. Test conservatively

For the first test:
- Use 720p at 30 FPS.
- Start at a modest bitrate (for example, 5–10 Mbps on a stable LAN).
- Test desktop streaming before launching a game.
- Check video, sound, keyboard/mouse, and controller separately.
- Watch Activity Monitor for memory pressure, CPU load, and GPU load.

If the host cannot capture/encode reliably, lower resolution/FPS or stop. A software encoder may overload this iMac.

## 5. Run diagnostics

From the repository folder:

```bash
chmod +x scripts/diagnostics.sh
./scripts/diagnostics.sh
```

The script only reads system information; it does not install software or change settings.

## Known constraints

- A 2015 iMac is not equivalent to a modern gaming PC or RTX cloud server.
- 8 GB RAM is restrictive; close browsers and other heavy applications before playing.
- Sunshine on macOS is experimental; gamepad emulation is not supported on macOS.
- Some Windows-only games may require a compatibility layer and perform poorly.
- Remote streaming quality depends on both the home upload speed and the client download speed.
- Current Tailscale for macOS requires Ventura 13 or later; Monterey needs a separately validated remote-access plan.
- Free software does not mean unlimited electricity, internet bandwidth, or uptime.
