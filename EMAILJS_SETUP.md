# EmailJS Setup Guide

This guide will help you set up EmailJS to send emails directly from your contact form without opening an email client.

## Why EmailJS?

- ✅ **Free**: Up to 200 emails/month on the free plan
- ✅ **No Backend Required**: Works entirely from the browser
- ✅ **Easy Setup**: 5-10 minutes to configure
- ✅ **Reliable**: Battle-tested service used by thousands of developers

## Setup Steps

### 1. Create an EmailJS Account

1. Go to [https://www.emailjs.com/](https://www.emailjs.com/)
2. Click **"Sign Up"** (top right)
3. Create a free account using your email or Google

### 2. Add Email Service

1. After logging in, click **"Email Services"** in the left sidebar
2. Click **"Add New Service"**
3. Choose **Gmail** (recommended) or any other email provider
4. Click **"Connect Account"**
5. For Gmail:
   - Sign in with your Gmail account (sgurram1107@gmail.com)
   - Allow EmailJS to access your account
6. Give your service a name (e.g., "Portfolio Contact")
7. Click **"Create Service"**
8. **Copy the Service ID** - you'll need this!

### 3. Create Email Template

1. Click **"Email Templates"** in the left sidebar
2. Click **"Create New Template"**
3. Replace the template with this:

```
Subject: New Contact Form Message - {{subject}}

From: {{from_name}} ({{from_email}})
Subject: {{subject}}

Message:
{{message}}

---
This message was sent from your portfolio contact form.
Reply to: {{from_email}}
```

4. In the settings:
   - **To Email**: sgurram1107@gmail.com
   - **From Name**: Portfolio Contact Form
   - **Reply To**: {{from_email}}
5. Click **"Save"**
6. **Copy the Template ID** - you'll need this!

### 4. Get Your Public Key

1. Click on your name/account icon (top right)
2. Go to **"Account"** → **"General"**
3. Find the **"Public Key"** section
4. **Copy the Public Key** - you'll need this!

### 5. Update Your Code

Open `src/views/Contact.vue` and replace these lines:

```typescript
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; // Paste your Service ID here
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Paste your Template ID here
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Paste your Public Key here
```

Then uncomment the EmailJS code in the `handleSubmit` function:

```typescript
// Remove the /* and */ comments around this block:
await emailjs.send(
  EMAILJS_SERVICE_ID,
  EMAILJS_TEMPLATE_ID,
  {
    from_name: formData.name,
    from_email: formData.email,
    subject: formData.subject,
    message: formData.message,
    to_email: "sgurram1107@gmail.com",
  },
  EMAILJS_PUBLIC_KEY
);
```

And comment out or remove the mailto fallback:

```typescript
// Comment out these lines:
/*
const mailtoLink = `mailto:sgurram1107@gmail.com?subject=${encodeURIComponent(
  formData.subject
)}&body=${encodeURIComponent(
  `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
)}`;

window.location.href = mailtoLink;
*/
```

### 6. Test It!

1. Run your portfolio: `npm run dev`
2. Go to the Contact page
3. Fill out the form and click "Send Message"
4. Check your email (sgurram1107@gmail.com) for the message!

## Example Configuration

After setup, your code should look like this:

```typescript
const EMAILJS_SERVICE_ID = "service_abc1234";
const EMAILJS_TEMPLATE_ID = "template_xyz5678";
const EMAILJS_PUBLIC_KEY = "user_qwerty123456";
```

## Alternative: Formspree (Even Easier!)

If you prefer an even simpler solution:

1. Go to [https://formspree.io/](https://formspree.io/)
2. Create a free account
3. Create a new form
4. Get your form endpoint
5. Update your form action:

```vue
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
```

## Troubleshooting

### Emails Not Sending?

- Check the browser console for errors
- Verify all IDs are correct (no typos)
- Make sure your EmailJS account is verified
- Check your spam folder

### Rate Limit Exceeded?

- Free plan: 200 emails/month
- Upgrade to paid plan if needed
- Use environment variables to protect your keys in production

### Gmail Issues?

- Make sure you've authorized the EmailJS app
- Check if 2FA is enabled (may need app-specific password)
- Try using a different email service in EmailJS

## Security Notes

⚠️ **Important**: The Public Key is safe to expose in frontend code. However, for production:

1. Consider using environment variables:

   ```typescript
   const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
   ```

2. Add to `.env` file:

   ```
   VITE_EMAILJS_PUBLIC_KEY=your_public_key_here
   ```

3. Add `.env` to `.gitignore`

## Free Plan Limits

- 200 emails/month
- 2 email services
- 3 email templates
- Basic support

Perfect for a portfolio site!

---

**Need Help?**

- EmailJS Docs: https://www.emailjs.com/docs/
- Support: https://www.emailjs.com/support/
