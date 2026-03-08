# Contact form setup (one-time)

Your contact form is set up to send messages to **sh.taha.kashif001@gmail.com** using Formspree (free, no backend needed).

## Steps to activate it

1. **Sign up at Formspree**  
   Go to: **https://formspree.io** and create a free account.

2. **Create a new form**  
   - Click **“New form”**.  
   - Set **“Send submissions to”** to: **sh.taha.kashif001@gmail.com**.  
   - Save the form.

3. **Get your form ID**  
   Formspree will show you a URL like:
   ```text
   https://formspree.io/f/xyzabcde
   ```
   The part after `/f/` is your **form ID** (e.g. `xyzabcde`).

4. **Put the form ID in your site**  
   - Open **index.html**.  
   - Find the contact form (search for `formspree.io`).  
   - Replace **YOUR_FORM_ID** in the form `action` with your form ID, for example:
   ```html
   action="https://formspree.io/f/xyzabcde"
   ```
   (use your real form ID instead of `xyzabcde`).

5. **Save and upload**  
   Save **index.html** and upload your site (e.g. GitHub Pages, Netlify, or your own hosting).  
   From then on, when someone submits the contact form, you’ll receive the message at **sh.taha.kashif001@gmail.com**.

---

**Free tier:** Formspree allows 50 submissions per month on the free plan. No server or backend required.
