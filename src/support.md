---
layout: layouts/doc.njk
title: Support
description: "Help with A Chat Room, and how to reach us."
permalink: support.html
---
{{ facts.name }} keeps nothing about you, so most answers are about how the app works. If you can't find yours here, write to us.

## Contact

- General questions: {{ facts.contact }}
- Report abuse: in an open room, tap the name at the top, then **Report a message**. Or write to {{ facts.contact }}. We review every report within 24 hours. A report from the app doesn't say who sent it, so we can't reply to it; write to us by email if you want an answer.
- Security issues: see the [security page](security.html).
- Privacy requests: {{ facts.contact }}

## Common questions

### Where do I get the app?

{% if facts.status == "released" %}On the [App Store]({{ facts.appStoreUrl }}), in the EU and EEA. It's a paid app for adults, on iPhone only.{% elif facts.status == "testflight" %}The App Store release is coming soon. Until then you can try the [beta on TestFlight]({{ facts.testflightUrl }}).{% else %}It isn't in the App Store yet; it's coming soon. It will be a paid app for adults, on iPhone only, in the EU and EEA.{% endif %}

### How do I add someone?

Meet in person. Both of you open **+** on the Contacts screen, show your code and scan the other's. Check that the four emoji match on both phones, then give them a name only you see.

### Why can't I add someone remotely?

The app is made for people who have met. Nobody can find or message you unless you have scanned each other's codes, and it lets both phones confirm each other's keys directly.

### How long does a room last?

Until one of you taps **Leave**, or for {{ facts.limits.room }}, whichever comes first. Locking your phone or switching apps only pauses the room.

### Can I get messages back after a room closes?

No. They are erased from both phones and from our server, and there is no backup. Nobody can recover them, including us.

### I got a new phone. How do I move my contacts?

You can't, by design. Meet your contacts again and pair the new phone.

### What does panic wipe do?

Settings → Panic wipe deletes every contact, your key and your settings, and closes all open rooms. Hold the button for 3 seconds to confirm. It can't be undone.

### Why does the app say someone took a screenshot?

When iOS reports a screenshot inside a room, both of you see a notice. It's a courtesy, not a protection: the app can't stop someone photographing their screen.

### What does "Wanted to meet · ended" mean?

That contact asked to meet and the request ended before you answered: they cancelled it, or {{ facts.limits.join }} passed. Tap **Meet** to ask them now, or **Not now** to clear the note. It goes away by itself within two hours.

### Notifications say only "Something new in {{ facts.name }}". Why?

Notifications never include names or message text. They are off by default; turning them on lets our server tell that your phone was notified, which is why we ask first.

### How often will I be notified?

Once for each request to meet, and once for a room when something new arrives while your app is closed. A room doesn't notify you again until you have opened the app.
