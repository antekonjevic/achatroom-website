---
layout: layouts/doc.njk
title: Security
description: "What A Chat Room promises, what we checked ourselves, what it does not protect against, and how to report a problem. No outside party has reviewed it."
permalink: security.html
---
Nobody outside the project has reviewed {{ facts.name }}: no independent cryptographic review of the protocol, no audit of the code, no penetration test of the service. This page is our own assessment. It says what the app promises, how it is built, what we did to check it, what it does not protect against, and how you can check it yourself. Where it says "we", it means the one person who builds and runs it.

## What it promises

- Only the two people in a room can read it. The server forwards encrypted bytes it cannot open.
- Nothing is kept after a room closes: no history on either phone, nothing on the server. The one exception is a request to meet that nobody answered, which the server remembers for up to two hours so that the invited phone can be told it ended.
- Nobody can reach you unless you have both scanned each other's code.
- Notifications, if you turn them on, carry a fixed text: no name, no message.

## How it is built

- **Pairing.** Two phones show and scan each other's QR codes. From the two codes each phone derives the same secret; the four emoji both people compare are a checksum of it. The secret never leaves the phones.
- **Rooms.** Each room runs a Noise handshake (pattern KKpsk2, X25519, ChaCha20-Poly1305, SHA-256) between the two phones, authenticated by both phones' long-term keys and the pairing secret. Every room has fresh keys, so a key stolen later does not open past rooms. Messages are padded to 256-byte steps before encryption.
- **The server.** The relay holds everything in memory and nothing on disk. It routes by tokens that change every hour and are different for each direction of each pair, so it cannot tell which subscriptions belong together. It never logs an address, a token or a room. Every store it keeps has a cap that holds for everyone together (connections, held messages, notifications' registrations), so a flood degrades the service instead of crashing it and ending every room. The host runs without swap and without core dumps, in a container with a read-only file system, every privilege dropped, behind a firewall that opens port 443 only.
- **Cryptography.** The app uses Apple's CryptoKit for every primitive and implements no algorithm of its own. The server uses Go's standard library, Go's extended cryptography package and one WebSocket library, all pinned in `go.mod`. There is no third-party code in the app.
- **Specification.** The protocol is written down in full, with a threat model and test vectors that three separate implementations (Python, Go, Swift) reproduce. It is open to anyone to read and to implement: [server and protocol on GitHub]({{ facts.repoUrl }}).

## What we checked ourselves

| Check | What it covers | Where to see it |
|---|---|---|
| Test vectors | Every derived value, token, frame and handshake message is reproduced by the Python and Go references and by the app's Swift code, against one shared vector file. The Noise handshake is also checked against a third-party vector (cacophony). | `spec/test-vectors`, `spec/reference`, the app's RoomCrypto tests |
| Automated tests | More than 350 tests across the relay and the app, including whole rooms over real sockets, rooms over a relay that loses frames, reconnects, expiry, declines, missed requests and the alert rules. The relay's tests run with Go's race detector. | `go test -race ./...` in the server repository; `swift test` in the app's packages |
| Fuzzing | The relay's frame codec and its room logic are fuzzed in CI every night, 30 minutes each. No finding is open. | `.github/workflows/fuzz.yml` and [its runs]({{ facts.repoUrl }}/actions/workflows/fuzz.yml) |
| Planted bugs | In December 2026 we planted 8 bugs in the relay and 20 in the app and ran the suites. 27 were caught; the one that was not led to a new test that catches it. | In our own test notes; not published |
| Differential test | 50,000 random frames encoded and decoded by the app's Swift codec and the Go reference, compared byte for byte. | The app's Wire tests |
| Nothing on disk | A whole room is run with a marker string in its messages; the app's container and its Keychain items are then searched for it. It is not found. | The app's hosted tests |
| No logging | CI fails if any code that handles messages or keys can log. | `scripts/check-logging.sh` in the app repository |
| Reproducible server builds | CI builds the server image twice for every change and fails if the digests differ. Each release publishes its digest, and anyone can rebuild the tag and compare. | `.github/workflows/ci.yml`, `docs/deploy.md` |
| Dependencies | The app has none outside Apple's frameworks. The server's are listed in `go.mod`, pinned by checksum, and updated through reviewed pull requests. | `go.mod`, `.github/dependabot.yml` |
| Live tests | The main flows are tried by hand on two real iPhones over the live server after each release. This covers normal use, not every failure; those are left to the automated tests above. | — |

What this does not amount to: a review by someone who did not write it. We would welcome one, and the protocol document lists the questions we would put to a reviewer (section 10).

## What the server can see

Even with everything working as designed, the server (and so its operator, and anyone who seized it while running) can observe:

- When a phone is connected, and how many tokens it listens on, which is roughly its number of contacts.
- That two connections share a room, when it opened, how long it lasted, and the size of each message rounded to 256 bytes.
- A request to meet that nobody answered, for up to two hours.
- With notifications on, a stable tag per contact, which lets the server recognise that the same phone is notified over time, and that two tags belong to one pair.
- Your IP address for as long as you are connected. It is not written anywhere.

It cannot read a message, forge a request, join a room or add a contact. It can refuse service: drop traffic or close rooms.

## What it does not protect against

- **The other person.** They can photograph the screen, save what they see, or run a modified app. The screenshot notice is a courtesy, not a control.
- **A compromised phone.** Spyware or a jailbroken phone sees everything the app sees.
- **Someone holding your unlocked phone with the app open.** Face ID lock, auto-lock and panic wipe reduce the window; they do not close it.
- **Traffic analysis beyond what is listed above.** The server sees timing and sizes; a network observer sees that the app is in use.
- **Remote pairing by consent.** Meeting in person is a convention the design enforces by requiring both codes, not a cryptographic guarantee. Two people who both want to can photograph their codes and pair remotely. Nobody can pair with a person who does not scan their code.

## Open questions

These are the points we would put to an independent reviewer. None has been settled by one.

1. Whether a fixed per-direction "forget" notice is acceptable, given that its only effect is to delete a contact the sender already deleted.
2. Whether presence tokens should rotate faster than once an hour.
3. Whether the 24-bit emoji check is enough, given that the codes themselves are exchanged in person.
4. Whether reusing the pair's pre-shared key for every room between the same two phones is acceptable, given fresh ephemeral keys and a unique prologue per room.
5. Whether there is a cheap way to raise the bar on remote pairing by consent.

## Where things run

- The server runs in the EU, on a rented machine in Helsinki, Finland. Its operator is one person, in Croatia.
- Notifications pass through Apple's push service, which sees the fixed alert text and the device it goes to, not who the contact is.
- This website runs on a separate server in Amsterdam, the Netherlands. That server logs visitors' IP addresses and deletes the log after 15 days at most; the [privacy policy](privacy.html) has the details. The website sets no cookies and runs no analytics.
- Abuse reports go to a separate report service, also hosted in the EU; what it keeps is in the [privacy policy](privacy.html).

## Check it yourself

- Read the [protocol]({{ facts.repoUrl }}/blob/main/spec/protocol.md) and the [threat model]({{ facts.repoUrl }}/blob/main/spec/threat-model.md).
- Run the reference implementations against the test vectors, and the server's tests and fuzzers; the repository's README has the commands.
- Rebuild a release and compare its digest with the published one (`docs/deploy.md`).
- Run the server yourself. The published code is the code we run.

## Reporting a vulnerability

- Use GitHub's private vulnerability reporting on [github.com/antekonjevic/achatroom-server]({{ facts.repoUrl }}/security/advisories/new). It covers the app as well as the server.
- Please do not open public issues for security problems.

Include what you found, how to reproduce it, and its impact as you understand it.

| Step | Target |
|---|---|
| Acknowledgement | within 72 hours |
| Initial assessment | within 7 days |
| Fix for critical issues | within 14 days |
| Public disclosure | coordinated with you, after a fix ships |

We credit reporters in release notes unless you prefer otherwise.

**In scope:** the iOS app, the protocol, the server, the report service, and the deployed server at {{ facts.relayHost }}. **Out of scope:** denial of service by volume, attacks requiring a jailbroken or already compromised phone, the other room participant copying what they see, and social engineering.

Good-faith research that respects users' privacy, avoids degrading the service and gives us reasonable time to fix issues will not face legal action from us.
