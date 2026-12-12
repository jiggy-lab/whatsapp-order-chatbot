# Relay: WhatsApp Ordering Assistant for Small Food Vendors

Built for Model Citizens, 11 to 13 Dec 2026.

Relay helps small food vendors in Imota and Ikorodu who take 10 to 50 orders a day on WhatsApp, where orders get lost in DMs and fake payment screenshots cost them money.

Live demo: https://jiggy-lab.github.io/whatsapp-order-chatbot/

## The one job

Take a complete food order inside chat: photo menu, basket with running total, delivery or pickup, payment verified before cooking, four order statuses (Received, Preparing, With rider, Delivered), and one clear handoff message for the rider.

## The AI's job

Customers type normal Nigerian messages, for example:

> Send me 2 jollof, one chicken, and zobo to Imota

The AI parses the items, quantities and delivery zone, then puts them straight into the basket. It answers only from the vendor's own menu, prices, sold-out items and delivery zones, never invented ones.

Adaption stack: the vendor menu, prices, sold-out items, zones and rules are uploaded as searchable data to an Adaption stack (Gemma 4). Tested questions: "Do you have Chapman today?" answers sold out and suggests Zobo. "How much is 2 Jollof to Imota?" answers 5,500 naira with breakdown.

Money maths stays in code, because AI is good at language and bad at exact totals. Adaption understands the message, code calculates the total.

This public demo runs the natural-language parsing locally so judges can test it without exposing an API key. In production, the same parsing runs through the Adaption stack behind a small server proxy that hides the key, connected to real WhatsApp.

## Customer flow

Hello, photo menu with search and filter, Talk to a person, natural-language ordering, basket, checkout, confirm receipt, simulated payment verified, order status simulation to Delivered, cancel and change requests.

## Vendor flow

Today at a glance (orders, paid today, waiting, shop open or paused), clear new-order card, one-tap status, rider handoff copy button, shop controls in one place (pause orders, cash on delivery toggle, mark many items sold out), cancel request approve or reject.

## Tech

HTML, CSS, JavaScript, one self-contained file. Adaption stack with Gemma 4 for vendor data and question answering.

## Honest limits

Ada's Kitchen is a sample vendor with sample prices and delivery zones. Payment in the demo is simulated and labelled as such. No real WhatsApp connection or real Paystack yet. Next step is one real vendor pilot with real menu, real prices, Paystack verification before cooking, never screenshot confirmation.

## Deploy with Adaption API safely

The repo includes `api/ask.js`, a serverless proxy. Deploy the repo on Vercel or Netlify, set `ADAPTION_API_KEY` in Environment Variables, and customer questions go demo page, proxy, Adaption stack, answer. The key never appears in GitHub code. On GitHub Pages the proxy does not exist, so the demo falls back to local rules and still works.
