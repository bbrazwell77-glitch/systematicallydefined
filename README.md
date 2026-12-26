# systematically defined.

Technology without the gatekeeping. Public website for Systematically Defined.

- index.html — homepage
- styles.css — shared design system, self-hosted OFL fonts
- script.js — blueprint checklist interaction (local browser storage only)
- blueprint/index.html — free printable creator checklist
- thank-you/index.html — neutral thank-you page; not yet connected to an email service
- robots.txt and sitemap.xml — crawl and discovery files
- CNAME — existing custom domain configuration: preserve it
- content/ — editorial Markdown source (public-safe material only)

## Next integrations

1. Create a dedicated Systematically Defined email list, separate from Marketing4Moms.
2. Verify sender identity and use a real opt-in form; document how consent and confirmation work.
3. Redirect successful signups to the thank-you page; test with a consenting test subscriber.
4. Publish an accurate privacy notice, configure applicable tracking consent, connect GA4 with a verified web stream measurement ID and test real events. Never send names or emails to analytics.
5. Verify the domain in Google Search Console and submit the sitemap.
6. Connect GitHub/Codex or an authorized MCP client for development. No LLM is necessary to host this static site.

Never commit passwords, API keys, subscriber records, private notes or tokens to this public repository. Preserve the current DNS and HTTPS configuration.
