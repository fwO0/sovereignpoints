# SOVEREIGN

Static site for [sovereignpoints.com](https://sovereignpoints.com). GitHub Pages serves this repository; `CNAME` keeps the custom domain.

## Email signup

The signup forms do not send anything until an endpoint is set in `index.html`.

Find this block near the bottom of `index.html`:

```js
window.SOVEREIGN_SIGNUP = window.SOVEREIGN_SIGNUP || {
  provider: "buttondown",
  endpoint: ""
};
```

Leave `endpoint` empty to hide both email signup forms and the email navigation link. The existing [@SovereignPoints](https://x.com/SovereignPoints) link stays available for updates.

### Buttondown

1. Create a free publication at [buttondown.com](https://buttondown.com).
2. Copy the publication username.
3. Set:

```js
provider: "buttondown",
endpoint: "https://buttondown.com/api/emails/embed-subscribe/YOUR_USERNAME"
```

### Kit

1. Create a free Kit account and a form.
2. Copy the form ID from the form’s embed/share URL.
3. Set:

```js
provider: "kit",
endpoint: "https://app.kit.com/forms/YOUR_FORM_ID/subscriptions"
```

Commit the change on a branch and merge through the usual GitHub Pages deploy from `main`. No other hosting is required.

## Link previews

Share image: `https://sovereignpoints.com/og.jpg` (1200×630). After a deploy, X should render a large card for the homepage.
