# Privacy Policy — A Chat Room

_Draft for legal review._

Effective date: [date]

## Who we are

A Chat Room is published by [legal entity name] ("we"); full details are in the
[legal notice](legal-notice.html). Contact: me@konjevicante.com.

## The short version

We built A Chat Room so that we have nothing to collect. We do not know who you are,
who you talk to, or what you say. Messages exist only on the two phones in a room, and
only while the room is open.

## What we never collect

- Your name, phone number, email address or any account. There are no accounts.
- Your contacts. People you pair with are stored only on your phone.
- Message content. Messages are end-to-end encrypted; we cannot read them.
- Chat history. When a room closes, it is erased from both phones and from our server.
- A record of who talks to whom.

## What passes through our server briefly

Our relay server forwards encrypted data between phones. To do that it necessarily
handles some technical data, which it keeps in memory only and never writes to disk or
logs:

| Data | Why | How long |
|---|---|---|
| Your IP address | To keep the network connection open | Only while connected |
| Encrypted messages for someone who has stepped away | So they receive them when they return | Until delivered, the room closes, or 1 hour |
| Random routing tokens | To connect the two phones in a room | Only while connected, or until the room closes |
| A request to meet that was not answered (random routing tokens and a check value; no names and no keys) | So that the other person's app can show that someone wanted to meet | Until their app answers it, or 2 hours |
| A removal notice, if you delete a contact whose phone is not connected (random routing tokens and a check value; no names and no keys) | So that their phone deletes you too the next time it connects | Until delivered, or 30 days |
| Your device's push token (only if you turn notifications on) | To send "Something new in A Chat Room" | Up to 30 days, or until you turn notifications off |
| Your IP address, when your app sends a report or downloads the ban list (our separate report service) | To answer that request | Only during the request; the report service writes no IP address anywhere |
| When you send a report: a count of reports from your network (your IPv4 address, or the first half of your IPv6 address), under a scrambled code that changes every hour | So that one sender cannot flood the service and block everyone else's reports | In memory only, at most 1 hour; then the code and the count are discarded and cannot be traced back to an address |

## Reports

If you report messages, the app sends us the messages you select (decrypted on your
phone), your optional note, the app version and the other person's public key. Nothing
identifies you. Reports are encrypted to our key, stored for 90 days and then deleted,
unless the law requires us to keep them longer.

## Ban list

If a report shows a breach of our terms, we may add the reported person's public key (a
random number their app created) to a public ban list. The list holds nothing else. Bans
are reviewed at least once a year. Your app downloads the list once a day and checks it on
your phone; the download carries nothing about you.

## Emails you send us

If you write to us (support, privacy or abuse), we keep your email address and message to
answer you, and delete them 12 months after the case is closed.

## Requests from authorities

We keep a private register of legal requests we receive and how we answered them, for 5
years or as the law requires. Because we hold no user data, these records rarely concern
any identifiable user.

## Apple

Apple runs the App Store and, if you turn notifications on, the Apple Push Notification
service. Apple may collect data under its own privacy policy:
https://www.apple.com/legal/privacy/

## This website

The website runs on a server we rent from Leaseweb Netherlands B.V. in Amsterdam, separate
from the servers the app uses. When you visit, that server logs your IP address, the time,
the page or file you asked for, the page that linked to it, the name and version of your
browser, and the result. We use this log only to keep the website running and secure. It
is deleted automatically after 15 days at most.

The site itself sets no cookies, runs no analytics and loads nothing from third parties.

## Legal basis (GDPR)

- Brief technical processing on the relay: performance of our terms (Art. 6(1)(b) GDPR)
  and our legitimate interest in operating the service you asked to use (Art. 6(1)(f)).
- Notifications: your consent when you turn them on (Art. 6(1)(a)). Turn them off at any
  time in Settings.
- Reports: your consent when you choose to send one (Art. 6(1)(a)); for the person
  reported, our legitimate interest in keeping the service safe (Art. 6(1)(f)).
- Ban list: our legitimate interest in keeping the service safe (Art. 6(1)(f)).
- The hourly count of reports per network: our legitimate interest in keeping the report
  service available to everyone (Art. 6(1)(f)).
- Emails you send us: performance of our terms and, for privacy requests, our legal
  obligations (Art. 6(1)(b) and (c)).
- Register of legal requests: our legal obligations (Art. 6(1)(c)).
- This website and its log: our legitimate interest in publishing information about the
  service and in keeping the website running and secure (Art. 6(1)(f)).

## Where data is processed

The servers the app uses are in the European Union (the relay in Finland, hosted by Hetzner
Online GmbH; the report service with a hosting provider in the EU). This website's server is in the Netherlands, hosted by Leaseweb Netherlands B.V.
Apple's push service may process the push token outside the EU under Apple's own
safeguards.

## Your rights

You have the rights of access, rectification, erasure, restriction, objection and
portability, and the right to complain to the Croatian Personal Data Protection Agency
(AZOP, azop.hr). Apart from the website's log, we hold no data linked to you, so most
requests will find nothing to act on; we will still answer every request within one month.

## Children

A Chat Room is for adults (18+).

## Changes

We will publish changes on this page and update the effective date.
