# Karigor

Karigor means craftsman. This plugin gives Claude four working procedures from Karigor AI Labs, an agentic engineering lab in Bangladesh. Each one is a written skill with clear rules and a final check.

It needs no account and no API key. It has no server, no hooks and no scripts, only text that Claude reads.

## What is inside

| Skill | What it does |
|---|---|
| `decision-log` | Keeps your project's decisions, lessons and open questions as dated Markdown files in the project itself, where your team can read them, and answers from them with the date and the file. A changed decision is marked as replaced, never silently erased. |
| `business-email-english` | Writes short, clear, warm English business emails, for professionals in Bangladesh and the people they write to. Ask in Bangla or English. |
| `customer-replies-bangla` | Writes replies to an online shop's customers in natural, polite Bangla, or in English or Banglish when the customer writes that way. It works from the shop's own price and stock table. |
| `post-captions-bangla` | Writes post captions in Bangla or English for products, offers and Bangladeshi occasions, without fake urgency or invented discounts. |

## Install in Claude Code

```
/plugin install karigor --marketplace Karigor-AI-Labs/karigor-skills
```

This one-line form needs Claude Code 2.1.275 or later.

## Try it

1. "Log this decision: we chose Postgres over MongoDB because refunds need transactions."
2. "What does the decision log say about the database, and why?"
3. "Write a friendly payment reminder to Farzana at Example Textiles. Invoice INV-204, BDT 45,000, was due on 3 March."
4. "আমার দোকানের একজন কাস্টমার লিখেছে: ভাই, ঢাকার বাইরে ডেলিভারি চার্জ কত? ঢাকার বাইরে আমাদের চার্জ ১৩০ টাকা, ৩ থেকে ৫ দিন লাগে। উত্তরটা লিখে দিন।"
5. "Write a Facebook caption in Bangla for a cotton panjabi. Price 1,450 taka, sizes M to XL, cash on delivery across the country."

Claude picks the right skill from your request. In Claude Code you can also name one, for example `/karigor:decision-log`.

## Data and privacy

- The plugin itself sends nothing to Karigor or to anyone else. Your chat with Claude is handled by Anthropic under your own Claude settings.
- `decision-log` writes Markdown files inside your project, after you agree. The files stay there until you delete them. The skill tells Claude to leave out passwords, keys and private personal details, so read an entry before you commit it to a shared repository.
- The other three skills write only the text you asked for.

## Limits

- These are instructions, not guarantees. Read a reply, an email or a caption before you send it.
- The Bangla skills are written for Bangladesh, not for West Bengal.
- `decision-log` needs a place where Claude can write files, such as Claude Code. In a chat without files, it gives you the entry as text to save yourself.
- `decision-log` is separate from Claude's built-in memory. If you only say "remember this", Claude may use its own memory instead, so say "log this decision".
- This plugin does not include Karigor Memory or connect to any Karigor product.

## Support

Write to hello@karigor.ai, or open an issue at https://github.com/Karigor-AI-Labs/karigor-skills/issues. To report a security problem, email the same address with "Security" in the subject.

## License

CC BY 4.0. Use, share and adapt it, including for business, with credit to Karigor AI Labs and a link to https://github.com/Karigor-AI-Labs/karigor-skills.
