# Fix: Gmail API Insufficient Authentication Scopes

## The Problem

Error: `412 Gmail API: Request had insufficient authentication scopes.`

This means when you connected Gmail to EmailJS, it didn't get full "send email" permissions.

## The Solution (Takes 2 minutes)

### Option 1: Reconnect Gmail with Full Permissions (Recommended)

1. **In EmailJS Dashboard:**

   - Go to **Email Services**
   - Find your Gmail service (`service_6t11s26`)
   - Click **Disconnect** button (you already see it in your screenshot)

2. **Reconnect with Full Permissions:**

   - Click **Add New Service** again
   - Choose **Gmail**
   - When Google asks for permissions, make sure you click **Allow** on:
     - ✅ "Send email on your behalf"
     - ✅ "View your email address"
   - **Important:** Don't skip or dismiss any permission prompts!

3. **Test Configuration:**

   - After reconnecting, check the box **"Send test email to verify configuration"**
   - You should get a test email at `sgurram1107@gmail.com`
   - If test email arrives, you're good to go! ✅

4. **Update Service ID (if it changed):**
   - Copy the new Service ID
   - If it's different from `service_6t11s26`, update it in your code

---

### Option 2: Use a Different Email Provider

If Gmail keeps having permission issues, try these alternatives:

**Outlook/Hotmail** (Often easier):

- Go to EmailJS → Add New Service → Choose Outlook
- Connect your Microsoft account
- Usually has fewer permission issues

**Yahoo Mail**:

- Similar process, often works smoothly

---

## After Fixing

Once you've reconnected and the test email works:

1. Make sure you have all 3 values:

   - ✅ Service ID (e.g., `service_6t11s26` or new one)
   - ✅ Template ID (create if you haven't yet)
   - ✅ Public Key (from Account → General)

2. Update `src/views/Contact.vue`:

```typescript
const EMAILJS_SERVICE_ID = "service_6t11s26"; // Your actual service ID
const EMAILJS_TEMPLATE_ID = "template_xxxxx"; // Create template first
const EMAILJS_PUBLIC_KEY = "your_public_key"; // From Account settings
```

3. Test your contact form!

---

## Common Mistakes to Avoid

❌ **Don't dismiss Google permission screens** - Click "Allow" on everything
❌ **Don't skip the test email checkbox** - Always verify it works
❌ **Don't forget to create a template** - Service alone won't work

✅ **Do disconnect and reconnect** - Fresh connection = fresh permissions
✅ **Do check the test email checkbox** - Instant verification
✅ **Do allow all permissions** - EmailJS needs them to send

---

## Still Not Working?

Try this troubleshooting checklist:

1. **Clear browser cache** and reconnect Gmail
2. **Use incognito/private mode** to reconnect
3. **Try a different browser** (Chrome works best)
4. **Use Outlook instead** - Often has fewer issues
5. **Check Gmail security settings** at https://myaccount.google.com/security
   - Make sure "Less secure app access" isn't blocking it

---

**Need more help?** Check EmailJS support: https://www.emailjs.com/docs/faq/
