# Networking and remote access

## First test: local network

Keep both the iMac host and Moonlight client on the same home network. Prefer Ethernet for the iMac. Confirm that Sunshine works locally before attempting remote access.

## Remote play without a paid relay

[Tailscale](https://tailscale.com/) offers a free personal tier subject to its current plan limits. Install it on both devices, sign in to the same account/tailnet, and use the iMac's Tailscale IP address in Moonlight if automatic discovery does not work.

Tailscale may establish a direct peer-to-peer path; in some network conditions it may use a relay, which can increase latency or reduce throughput. The free plan and product limits can change, so check the provider's current terms.

## Security rules

- Never expose Sunshine's administration page to the public internet.
- Do not blindly open/forward ports on your router.
- Use Tailscale ACL/device approval and a strong account password.
- Keep macOS and Sunshine updated where compatible.
- Remove devices you no longer own or trust from the tailnet and Sunshine pairings.

## Network expectations

For a stable experience, use Ethernet at the host and 5 GHz Wi-Fi or Ethernet at the client. Remote play also requires adequate upload bandwidth at the home internet connection. Latency is affected by distance, routing, Wi-Fi congestion, and encoding performance.
