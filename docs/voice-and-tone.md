# LawnConnect voice and tone

LawnConnect connects businesses and homes that need lawn care with the local
crews that do it. Every word on the site should feel friendly, simple and
useful. Use these rules for any new page, button, error or email.

## The rules

1. **Talk to one person, and call them "you".**
   Write "Find a crew for your property," not "Users can locate providers."

2. **Say the benefit first, then how.**
   "Mow more lawns near you. Pick the ZIP codes you serve." The reader learns
   why before they learn the steps.

3. **Keep it short.**
   Headlines are 8 words or fewer. Sentences are 20 words or fewer. Aim for a
   grade 6 to 8 reading level.

4. **Use the same words everywhere.**
   - People who need lawn care see **"crew"**, not "provider" or "vendor".
   - Talk to providers as **"you" and "your crew"**.
   - "Provider" names the account type, so it appears only on the
     provider path ("Earn as a provider", "Create my provider account") and
     in admin-facing text. Pages for customers never use it.
   - A crew's page is a **"listing"**.

5. **Every button is a verb plus an object.**
   "Find a crew", "Sign up to mow", "Publish listing", "Save changes".
   Never "Submit", "OK" or "Click here". "Sign in" and "Sign out" are the only
   exceptions, because everyone knows them.

6. **Never promise what the app doesn't do.**
   No prices, payments, booking, ratings, reviews or made-up numbers
   ("Trusted by 500+ properties"). If the app can't do it today, don't say it.
   Keep the note that LawnConnect is a classroom project.

7. **Errors say what happened and what to do next.**
   "We couldn't connect. Check your internet and try again." No status codes,
   no developer terms ("provider:create"), and no blame.

8. **Friendly, not cute.**
   No exclamation marks, puns or slang. Warm and plain, like a helpful
   neighbor.

## Page structure

Order a marketing page from "do it now" to "why it's good":
action, how it works, trust, provider earnings, business benefits, FAQ,
closing action. Each page has **one** primary (filled) button; everything
else is an outline button or a text link.

## Where the words live

Copy is written inline in each page or component, next to the markup it
belongs to. Shared FAQ answers live in `frontend/src/content/faq.ts`. Page
titles and descriptions are set with `<PageMeta>` on every page. API error
messages stay as they are (tests check them); `frontend/src/lib/friendlyError.ts`
turns them into plain words.
