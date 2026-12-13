# Law-enforcement statement — A Chat Room

_Draft for legal review._

A Chat Room is designed so that its operator holds no user data. This page explains what
exists, what does not, and how we handle requests.

## What we do not have

- No accounts, names, phone numbers or email addresses.
- No contact lists or social graph.
- No message content, now or in the past. Messages are end-to-end encrypted and erased
  when a room closes.
- No logs of IP addresses, connection times or who communicated with whom.

## What exists briefly, and why we still cannot provide it

- Encrypted messages waiting for a recipient, held in server memory for at most one
  hour. We do not have the keys to decrypt them.
- Random routing tokens in server memory while a connection or room is open. They are not
  linked to any identity.
- For a request to meet that was not answered, its random routing tokens and a check
  value, in server memory for at most two hours. They are not linked to any identity.
- If a user enabled notifications, an Apple push token stored in memory for up to 30
  days, linked to a random tag rather than a person.

## Reports from users

Users can send us messages they choose to report. We keep reports for 90 days. If a report
contains child sexual abuse material or indicates a threat to life, we pass its contents
to the competent authority without waiting for a request.

## How we handle requests

- We accept requests only through official channels from competent authorities, sent to
  me@konjevicante.com.
- Each request is checked for legal validity. We answer in writing and keep a private
  register of requests.
- Where the law allows, we tell users about requests concerning them; in practice we have
  no way to identify or contact users.
- We publish a yearly transparency report with the number and type of requests received.

## Verification

The source code of the relay server and the protocol specification are public at
https://github.com/antekonjevic/achatroom-server. Anyone can check there what the server
stores and logs.
