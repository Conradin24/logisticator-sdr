# Remy SDR Daily Briefing — Deployment Guide

## File structure

remy-sdr/
├── index.html          # The full UI
├── api/
│   └── notion.js       # Vercel serverless proxy for Notion API
├── vercel.json         # Vercel routing config
└── COWORK_STEP_11.txt  # Paste this into your Cowork scheduled prompt

---

## Deploy to Vercel

1. Open the remy-sdr folder in VS Code
2. Open the VS Code terminal (Ctrl + `)
3. Run: npm install -g vercel
4. Run: vercel login
5. Run: vercel
   - Set project name: remy-sdr (or whatever you prefer)
   - Framework: Other
   - Output directory: . (just press enter)
6. After deploy, go to your Vercel dashboard
7. Project Settings → Environment Variables
8. Add: NOTION_TOKEN = <your Notion integration token>
9. Redeploy: vercel --prod

## Add subdomain (e.g. sdr.remyapp.io)

1. Vercel dashboard → Project → Settings → Domains
2. Add domain: sdr.remyapp.io
3. In your DNS provider (wherever remyapp.io is registered), add:
   - Type: CNAME
   - Name: sdr
   - Value: cname.vercel-dns.com
4. Wait 2-10 min for DNS to propagate

---

## Update Cowork prompt

Paste the contents of COWORK_STEP_11.txt as a new Step 11 at the end of your
existing Cowork scheduled prompt. This tells Cowork to:
1. Write today's structured briefing JSON to the Daily Briefings Notion page
2. Send a short Slack notification with the URL instead of the full briefing

---

## How it works day-to-day

08:00  Cowork runs scheduled task
       → Reads CRM from Notion
       → Runs full 10-step briefing logic (research, draft messages, etc.)
       → Writes JSON to Daily Briefings page (Step 11)
       → Sends Slack: "Your SDR briefing is ready → https://sdr.remyapp.io"

You   → Click the Slack link
       → sdr.remyapp.io loads, reads the JSON from Notion
       → Renders your interactive briefing

You   → Review each contact
       → Copy email / copy LinkedIn message / open LinkedIn profile
       → Click Mark as sent → app writes directly to CRM contact record in Notion
         (updates Status, Sequence Status, Last Contacted, Notes)
       → Click Skip → no changes made

---

## Notion integration checklist

Make sure your Notion integration (ntn_...) has been connected to:
- The CRM database (2beb84f1-726a-80d0-b94b-000b4699322c)
- The Daily Briefings page (349b84f1-726a-80e1-96ca-cc662660ffc3)
- The Stakeholder Targeting database (2beb84f1-726a-8008-b614-000be2cd2d44)
- The sequence template pages (share the parent page to inherit)

To connect: open the page/database in Notion → ... menu → Connections → add your integration.
