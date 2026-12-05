# Contact delivery

1. Copy `.env.example` to `.env.local` for local development. Set the same variables in the production host’s environment for deployment.
2. Verify a sending domain in Resend and create an API key with sending access. Set `RESEND_API_KEY` and `CONTACT_FROM_EMAIL` to that key and a sender on the verified domain. For example, `CONTACT_FROM_EMAIL="Creative Shelter <hello@your-domain.com>"`.
3. Set `CONTACT_TO_EMAIL` to the inbox that should receive project inquiries. Set `CONTACT_PUBLIC_EMAIL` to the address to show on the site and prefill in email drafts. The delivery inbox and public address can differ.
4. Set `CONTACT_TRUSTED_IP_HEADER` to the header the production ingress sets or overwrites with the visitor’s client IP. It defaults to `x-real-ip`. If the ingress provides a comma-separated address list, the server uses the final address. Requests without a valid address share one rate-limit bucket.
5. Set `UPSTASH_REDIS_REST_URL` and `UPSTASH_REDIS_REST_TOKEN` on a multi-instance deployment so all instances share the same rate-limit window. Without them, each server instance tracks five attempts per address in a ten-minute window in memory.
6. Restart the server or redeploy. Send a test inquiry and check the receiving inbox. Replying to the message uses the visitor’s email address.

The contact page opens a prefilled draft in the visitor’s email app when they select **Open an email draft**. If a public address is pending, the draft leaves the recipient blank. When the form lacks delivery configuration or the provider is unavailable, it keeps the visitor’s message in place and points them to the draft link.

The API acknowledges a submission only after Resend accepts it and returns a message ID. Use Resend’s delivery log to investigate delivery or bounce events. Sender credentials belong in server-side environment variables.

Edit `projectTypes` and `budgetRanges` in `components/contact/contact-data.ts` to update the choices. The same values drive the dropdowns and server validation.
