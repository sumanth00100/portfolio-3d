# EmailJS Quick Setup Guide (5 Minutes)

## What is EmailJS?

EmailJS allows your contact form to send emails **directly from the browser** without:

- Opening an email client
- Setting up a backend server
- Exposing your email credentials

## Setup Steps

### 1. Create EmailJS Account

1. Visit https://www.emailjs.com/
2. Click "Sign Up" and create a free account
3. Verify your email address

### 2. Add Email Service

1. Go to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose **Gmail** (or your preferred email provider)
4. Follow the OAuth flow to connect your `sgurram1107@gmail.com` account
5. **Copy the Service ID** (looks like `service_xxxxxxx`)

### 3. Create Email Template

1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Set up the template:

**Template Settings:**

- **Template Name:** Contact Form
- **From Name:** `{{from_name}}`
- **From Email:** `{{from_email}}`
- **Subject:** `Portfolio Contact: {{subject}}`

**Email Body:**

```
You have a new message from your portfolio contact form:

Name: {{from_name}}
Email: {{from_email}}
Subject: {{subject}}

Message:
{{message}}
```

4. Click **Save**
5. **Copy the Template ID** (looks like `template_xxxxxxx`)

### 4. Get Public Key

1. Go to **Account** → **General**
2. Find **Public Key** section
3. **Copy your Public Key** (looks like a long string)

### 5. Update Your Code

Open `/src/views/Contact.vue` and replace these lines:

```typescript
const EMAILJS_SERVICE_ID = "YOUR_SERVICE_ID"; // Replace with service_xxxxxxx
const EMAILJS_TEMPLATE_ID = "YOUR_TEMPLATE_ID"; // Replace with template_xxxxxxx
const EMAILJS_PUBLIC_KEY = "YOUR_PUBLIC_KEY"; // Replace with your public key
```

**Example:**

```typescript
const EMAILJS_SERVICE_ID = "service_abc123def";
const EMAILJS_TEMPLATE_ID = "template_xyz789ghi";
const EMAILJS_PUBLIC_KEY = "pJk1NmQrStUvWxYz";
```

### 6. Test It Out

1. Save the file
2. Fill out the contact form on your portfolio
3. Click "Send Message"
4. Check your `sgurram1107@gmail.com` inbox!

## Free Tier Limits

- ✅ 200 emails/month
- ✅ Unlimited forms
- ✅ No credit card required

## Troubleshooting

**Email not sending?**

- Check browser console for errors
- Verify all 3 credentials are correct
- Make sure you saved the EmailJS template
- Check your EmailJS dashboard for quota limits

**Still using mailto?**

- The code has been updated to use EmailJS
- Just replace the credentials and it will work!

## Security Note

The public key is **safe to expose** in client-side code. It only allows sending emails to the addresses you've verified in EmailJS, so nobody can abuse it.

---

**Need Help?** Check the full documentation at https://www.emailjs.com/docs/
