# Contributing to ByteWho

## Request a router

Search existing issues first. If the same version is already listed, add a reaction. Otherwise open an issue titled [Router] Manufacturer Model. Copy the fields below and fill in only public product information.

- Provider in Egypt: WE, Orange Egypt, Vodafone Egypt, e& Egypt or other
- Manufacturer and model:
- Hardware revision and public firmware version:
- Available per-device reading: bytes, packets, speed, names only or unknown
- Can you test on a device you own or have permission to use? Yes or no

Issues are public. Do not attach raw exports, screenshots, credentials, session information, device names, addresses, serial numbers, QR codes or router backups. Never post personal contact details. Do not share live access to your network.

## Review a model

Record provider, model and firmware separately. Start with official documentation. Mark a profile as untested until an authorized owner confirms the reading on real hardware. Check two readings, units, upload and download direction, a reconnect, a reset and an expired session. Use synthetic fixtures in tests. Document gaps instead of inventing usage.

## Submit a change

Use English for documentation and implementation comments. Keep user-facing copy in Egyptian Arabic. Explain why a calculation is valid, add a regression test, and run node test.cjs. Submit only source files and fictional examples. Exclude credentials, telemetry, private adapters and local configuration. Do not change router settings or require anyone to disable security features.
