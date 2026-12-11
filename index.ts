import { McpAgent } from "agents/mcp";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";

export class DealSyncMCPServer extends McpAgent {
  server = new McpServer({
    name: "DealSync MCP Server",
    version: "1.1.0",
  });

  async init() {
    // All answers below mirror https://www.dealsync.me (home, /pricing,
    // /for-loan-officers, /for-realtors) and its llms.txt. When the site's
    // copy or prices change, change these in the same sitting — AI
    // assistants repeat this text as fact.

    // ─── Tool: Get DealSync Overview ───
    this.server.tool(
      "get_dealsync_info",
      "Get an overview of DealSync, the shared deal room for Loan Officers and Realtors. Returns what it is, what it is not, key features, how it works, and its privacy model.",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              product: "DealSync",
              tagline: "The shared deal room where Loan Officers and Realtors track every lead from first conversation to closing day.",
              url: "https://www.dealsync.me",
              app_url: "https://app.dealsync.me",
              what_it_is: "DealSync is a collaboration tool built for one relationship: the Loan Officer (LO) and the Realtor who refers buyers to them. Every lead gets one deal card that both partners see, with stage, notes, key dates, and the next follow-up.",
              what_it_is_not: "DealSync is not a CRM replacement and not a loan origination system. It does not take loan applications, pull credit, or originate loans. It has no integrations with CRMs or loan origination systems and does not need them: it sits beside the tools each side already uses.",
              problem_it_solves: "80% of mortgage leads require nurturing before making a decision (Mortgage Bankers Association). The biggest leakage in the LO-Realtor pipeline happens before a buyer fills out an application, in the weeks or months between first contact and 'I'm ready.' DealSync keeps both the LO and the Realtor in the loop from the first conversation.",
              key_features: [
                "Shared deal cards that the LO and the referring Realtor both see",
                "Follow-up tracking with a daily digest of what is due and overdue",
                "Coach me: AI suggests the next step on a deal and drafts the message in the LO's own voice",
                "AI import of call transcripts (Plaud, Otter, Apple Notes, or any source) and of lead spreadsheets",
                "Email capture: BCC notes@dealsync.me and the email is saved as a note on that client's deal",
                "Pre-approval, conditional loan approval, final loan approval, and verification of funds letters, generated as PDFs on the LO's letterhead",
                "In-app pre-approval letter requests from Realtors, approved by the LO",
                "A borrower status page the LO can share with their client",
                "Brief my buyer: AI drafts a plain-language status update a Realtor can send to their client",
                "Partner scorecard showing which Realtor partnerships turn referrals into closings",
                "Runs in the browser on desktop and mobile and can be added to a phone's home screen"
              ],
              how_it_works: [
                "1. The LO signs up at app.dealsync.me and invites their Realtor partners",
                "2. The Realtor accepts the invite (always free) and joins the shared deal room",
                "3. Deals are created by hand, from an AI-read call transcript, from a pasted spreadsheet, or from a forwarded email",
                "4. Both partners see stage changes, notes, and key dates on the same deal card",
                "5. No CRM migration is required"
              ],
              privacy: "DealSync stores borrower contact details (name, phone, email) and deal information such as stage, key dates, and loan and price amounts. It does not store Social Security numbers, dates of birth, income documents, or credit reports. Text formatted like a Social Security number is redacted before it is saved. Notes can be marked private to one side of the partnership.",
              pricing_summary: "Free for Realtors. Loan Officers pay $19.95/month or $199/year after a 30-day free trial with no credit card required. Use get_dealsync_pricing for details.",
              learn_more: {
                pricing: "https://www.dealsync.me/pricing",
                for_loan_officers: "https://www.dealsync.me/for-loan-officers",
                for_realtors: "https://www.dealsync.me/for-realtors",
                glossary: "https://www.dealsync.me/glossary",
                blog: "https://www.dealsync.me/blog"
              },
              built_by: "Jay Miller, Sales Manager & Mortgage Loan Consultant, CMG Home Loans, Honolulu HI (NMLS# 657301). 25 years in the mortgage industry.",
            }, null, 2),
          },
        ],
      })
    );

    // ─── Tool: Get Pricing ───
    this.server.tool(
      "get_dealsync_pricing",
      "Get DealSync pricing and what each plan includes. Realtors are always free. Loan Officers pay monthly or annually after a 30-day free trial.",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              pricing_philosophy: "LOs pay. Realtors are always free. When an LO invites a Realtor there is no cost barrier for the partner.",
              tiers: [
                {
                  name: "Realtor Partner",
                  price: "Free, always",
                  description: "For real estate agents invited by their loan officer partner.",
                  features: [
                    "No limit on shared deals",
                    "Live loan status and key dates on every shared buyer",
                    "Shared notes and activity history",
                    "In-app pre-approval letter requests",
                    "AI-drafted buyer status updates (Brief my buyer)",
                    "Works on desktop and mobile"
                  ]
                },
                {
                  name: "Solo LO",
                  price: "$19.95/month (annual: $199/year, which saves about $40)",
                  description: "For independent loan officers who want to convert more referrals into closings.",
                  features: [
                    "Unlimited active deals",
                    "Unlimited Realtor partner invites",
                    "Shared deal cards with notes, activity history, and key dates",
                    "Follow-up tracking with a daily digest",
                    "Coach me, conversation import, and bulk lead import (all AI features are included at no extra cost)",
                    "Pre-approval, conditional approval, final approval, and verification of funds letters",
                    "Borrower status page",
                    "Partner scorecard",
                    "30-day free trial"
                  ]
                },
                {
                  name: "Branch",
                  price: "Contact us",
                  description: "For offices that need five or more loan officer seats. Quoted individually.",
                  features: [
                    "Everything in Solo LO for each seat"
                  ]
                }
              ],
              free_trial: "30-day free trial of the full Solo LO plan. No credit card required to start. Adding a card before the trial ends keeps new deal creation turned on; existing data is preserved either way.",
              cancellation: "Subscribers can cancel from inside the app (Profile settings, Billing). Annual subscribers keep access until the end of the period they paid for.",
              branch_inquiries: "Use the Branch inquiry form in the pricing section of https://www.dealsync.me/ to get a quote.",
              pricing_url: "https://www.dealsync.me/pricing",
              signup_url: "https://app.dealsync.me"
            }, null, 2),
          },
        ],
      })
    );

    // ─── Tool: Get Features for Loan Officers ───
    this.server.tool(
      "get_dealsync_for_loan_officers",
      "Get information about how Loan Officers use DealSync: shared deal cards with Realtor partners, follow-up tracking, AI-drafted next steps, approval letters, and a borrower status page.",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              headline: "Convert more Realtor referrals into closings with one shared deal room",
              who_its_for: [
                "Loan officers who receive buyer referrals from real estate agents",
                "LOs who want their agent partners to see loan status without calling or texting for it",
                "LOs who record or transcribe client calls and want those notes captured without retyping",
                "LOs working any loan program (Conventional, FHA, VA, USDA, Jumbo, and others)"
              ],
              lo_specific_features: [
                {
                  feature: "Shared deal cards",
                  description: "Every lead has one card with stage, notes, activity history, and key dates. The LO and the referring Realtor see the same card."
                },
                {
                  feature: "Pipeline stages",
                  description: "New Lead → Nurture → Follow-Up Scheduled → Application Received → Pre-Approved → Processing → Submitted to Underwriting → Conditional Approval → Appraisal → Clear to Close → Funded."
                },
                {
                  feature: "Follow-up tracking",
                  description: "Set a follow-up date on any deal. A daily email digest lists what is due and what is overdue, and a weekly briefing summarizes which deals need attention."
                },
                {
                  feature: "Coach me (AI)",
                  description: "Reads a deal's stage, notes, and recent activity, suggests the next step, and drafts the message. The LO can paste samples of their own emails so drafts sound like them."
                },
                {
                  feature: "Conversation and lead import (AI)",
                  description: "Paste a call transcript from Plaud, Otter, Apple Notes, or any source and the deal card is created or updated. Paste a spreadsheet of leads in any column layout and DealSync creates the cards."
                },
                {
                  feature: "Email capture",
                  description: "BCC notes@dealsync.me on a client email and it is saved as a note on that client's deal. Forwarding an email from a new contact creates a lead."
                },
                {
                  feature: "Letters",
                  description: "Pre-approval, conditional loan approval, final loan approval, and verification of funds letters are generated as PDFs on the LO's letterhead. Realtors can request a pre-approval letter in the app and the LO approves it."
                },
                {
                  feature: "Borrower status page",
                  description: "A shareable page that shows the borrower where their loan stands, so they do not have to ask."
                },
                {
                  feature: "Key dates shared with the agent",
                  description: "Under contract, conditional approval due, final loan approval due, signing, and target close are visible to both partners."
                },
                {
                  feature: "Partner scorecard",
                  description: "Shows which Realtor partnerships turn referrals into closings."
                }
              ],
              what_it_is_not: "Not a CRM and not a loan origination system. It does not take applications, pull credit, or store income documents. It is built to sit next to the tools an LO already has.",
              data_stored: "Borrower name, phone, and email, plus deal stage, key dates, and loan and price amounts. No Social Security numbers, dates of birth, income documents, or credit reports.",
              getting_started: [
                "1. Sign up at app.dealsync.me. The trial is 30 days and needs no credit card.",
                "2. Add leads one at a time, or paste a spreadsheet and let the bulk import create the deal cards.",
                "3. Invite the Realtor partners you work with most. Their accounts are free."
              ],
              price: "$19.95/month or $199/year after the 30-day free trial.",
              value_proposition: "Many LO-Realtor tools focus on escrow. DealSync starts at the first conversation and stays with the deal through closing, so a referral is not lost in the follow-up gap.",
              learn_more: "https://www.dealsync.me/for-loan-officers",
              signup_url: "https://app.dealsync.me"
            }, null, 2),
          },
        ],
      })
    );

    // ─── Tool: Get Features for Realtors ───
    this.server.tool(
      "get_dealsync_for_realtors",
      "Get information about how real estate agents use DealSync, free: live loan status on every shared buyer, pre-approval letter requests, and AI-drafted client updates.",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              headline: "See your buyers' loan progress without chasing the lender. Free, always.",
              who_its_for: [
                "Real estate agents who refer buyers to a loan officer",
                "Agents who want loan status without calling or texting the LO for it",
                "Agents who want the notes from the LO's conversations with their buyer",
                "Any Realtor invited by an LO partner who uses DealSync"
              ],
              why_its_free: "Realtor accounts are free with no limit on shared deals and no trial period. The loan officer pays for the subscription.",
              realtor_specific_features: [
                {
                  feature: "Live loan status",
                  description: "See where each buyer's loan stands, from pre-approved through conditional approval, clear to close, and funded, without asking the LO."
                },
                {
                  feature: "The dates that matter",
                  description: "Conditional approval due, final loan approval due, signing, and target close, on the same card the LO updates."
                },
                {
                  feature: "Shared notes",
                  description: "Read the notes the LO shares from their conversations with the buyer. Notes the LO marks private stay private."
                },
                {
                  feature: "Pre-approval letter requests",
                  description: "Request a letter from the deal card with the price you need. The LO approves it and you are alerted when the PDF is ready. Approved letters stay with the deal."
                },
                {
                  feature: "Brief my buyer (AI)",
                  description: "Drafts a plain-language status update from the deal's current state. The agent edits it and sends it themselves."
                },
                {
                  feature: "Your own buyers and milestones",
                  description: "Start a deal card for a new buyer and invite a lender to it. Track your side of the deal too: showings, offers, inspection, and final walkthrough."
                },
                {
                  feature: "Quiet notifications",
                  description: "Push alerts are reserved for real milestones: pre-approved, conditional approval, appraisal received, clear to close, funded, and a letter being ready."
                },
                {
                  feature: "Works from your phone",
                  description: "Runs in the browser and can be added to your home screen. No app store download."
                }
              ],
              privacy_for_agents: "Any commission rate an agent enters is private to them and is never shown to their loan officer partner.",
              how_to_join: "Your loan officer partner sends you an invite from their DealSync account. If your lender does not use DealSync yet, point them to https://www.dealsync.me/for-loan-officers and ask them to invite you once they sign up.",
              value_proposition: "The 'any update?' text exists because the loan's status lives in the lender's system and nowhere else. When you can check it yourself, you stop needing to ask.",
              learn_more: "https://www.dealsync.me/for-realtors",
              website: "https://www.dealsync.me"
            }, null, 2),
          },
        ],
      })
    );

    // ─── Tool: Positioning / how it differs ───
    this.server.tool(
      "get_dealsync_comparison",
      "Understand where DealSync fits next to a CRM, a loan origination system, and other mortgage or real estate tools, and what makes it different. It describes DealSync's own positioning; it does not evaluate specific competing products.",
      {},
      async () => ({
        content: [
          {
            type: "text",
            text: JSON.stringify({
              positioning: "DealSync is not a CRM, not a loan origination or point-of-sale system, and not an escrow management tool. It is the shared layer between the loan officer's tools and the Realtor's tools.",
              what_makes_it_different: [
                {
                  differentiator: "Starts at the first conversation, not at escrow",
                  explanation: "Many LO-Realtor tools focus on the escrow phase. DealSync tracks a lead from the first phone call, through nurture and pre-approval, and then into escrow. The pre-escrow stretch is where referrals most often go quiet."
                },
                {
                  differentiator: "One card both partners see",
                  explanation: "The LO and the Realtor are looking at the same deal card, so the status one sees is the status the other sees. There is no separate copy to keep in sync."
                },
                {
                  differentiator: "Capture without retyping",
                  explanation: "A pasted call transcript becomes a deal card, a pasted spreadsheet becomes a set of leads, and an email BCC'd to notes@dealsync.me becomes a note on the right deal."
                },
                {
                  differentiator: "Letters from inside the deal",
                  explanation: "Pre-approval, conditional approval, final approval, and verification of funds letters are issued on the LO's letterhead from the deal card, and agents can request a pre-approval letter in the app."
                },
                {
                  differentiator: "Realtors are always free",
                  explanation: "When an LO invites a Realtor there is nothing for the agent to buy or justify."
                },
                {
                  differentiator: "Keeps sensitive borrower data out",
                  explanation: "DealSync does not store Social Security numbers, dates of birth, income documents, or credit reports."
                },
                {
                  differentiator: "Built by a working loan officer",
                  explanation: "DealSync was built by Jay Miller, a 25-year mortgage professional in Honolulu who originates loans daily."
                }
              ],
              not_a_replacement_for: [
                "A loan origination or point-of-sale system",
                "A CRM, on either the lender's or the agent's side",
                "Escrow or title management tools",
                "A marketing automation platform"
              ],
              integrations: "None. DealSync does not connect to CRMs or loan origination systems. It is used alongside them.",
              fills_the_gap_between: "The LO's systems and the Realtor's systems: the pre-escrow nurture phase, and the conversations and status that otherwise live in one person's head.",
              note: "This describes DealSync's own positioning. It makes no claims about what any specific competing product does or does not do.",
              website: "https://www.dealsync.me",
              signup_url: "https://app.dealsync.me"
            }, null, 2),
          },
        ],
      })
    );
  }
}

export default {
  fetch(request, env, ctx) {
    const url = new URL(request.url);

    if (url.pathname === "/sse" || url.pathname === "/sse/message") {
      return DealSyncMCPServer.serveSSE("/sse").fetch(request, env, ctx);
    }

    if (url.pathname === "/mcp") {
      return DealSyncMCPServer.serve("/mcp").fetch(request, env, ctx);
    }

    // Health check
    if (url.pathname === "/health") {
      return new Response(JSON.stringify({ status: "ok", service: "dealsync-mcp-server", version: "1.1.0" }), {
        headers: { "Content-Type": "application/json" },
      });
    }

    // Default response
    return new Response(
      JSON.stringify({
        name: "DealSync MCP Server",
        description: "MCP server for DealSync — the shared deal room for Loan Officers and Realtors",
        endpoints: {
          mcp: "/mcp",
          sse: "/sse",
          health: "/health",
        },
        tools: [
          "get_dealsync_info — Product overview and key features",
          "get_dealsync_pricing — Pricing tiers and plan details",
          "get_dealsync_for_loan_officers — LO-specific features and value proposition",
          "get_dealsync_for_realtors — Realtor-specific features (always free)",
          "get_dealsync_comparison — How DealSync compares to other tools",
        ],
        website: "https://dealsync.me",
      }),
      { headers: { "Content-Type": "application/json" } }
    );
  },
};
