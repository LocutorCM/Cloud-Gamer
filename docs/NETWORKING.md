# Networking and remote access

## First test: local network

Start with both the iMac host and Moonlight client on the same home network. Prefer Ethernet for the iMac. Confirm that Sunshine works locally before attempting remote access.

## Important: macOS Monterey and Tailscale

The current Tailscale macOS app requires macOS Ventura 13 or later. The target iMac runs Monterey 12, so do **not** assume the current Tailscale installer will work on it. Tailscale's Monterey support is no longer current; older clients may be unsupported and may not receive security fixes. Check the provider's compatibility notes before considering an older build.

Official compatibility note: https://tailscale.com/docs/install/mac

## Remote access options

After local streaming is proven, we can choose a remote-network method compatible with Monterey and your client devices. Do not expose Sunshine's administration page to the public internet and do not blindly open/forward ports on the router. We will document a specific remote-access setup only after confirming its current Monterey support and security posture.

## Security rules

- Never expose Sunshine's administration page to the public internet.
- Do not blindly open/forward ports on your router.
- Use a maintained private VPN with supported software on both ends.
- Keep macOS and Sunshine updated where compatible.
- Remove devices you no longer own or trust from all paired-device lists.

## Network expectations

For a stable experience, use Ethernet at the host and 5 GHz Wi-Fi or Ethernet at the client. Remote play also requires adequate upload bandwidth at the home internet connection. Latency is affected by distance, routing, Wi-Fi congestion, and encoding performance.
