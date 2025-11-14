# Screen Time Tracker App

A full-stack application that tracks your screen time and locks your Mac after a set period. Requires another person to unlock it via a web interface.

## Architecture

- **Next.js Backend** (Vercel): API endpoints, unlock page, email notifications
- **Python Desktop App** (macOS): Tracks screen time, locks screen, checks unlock status

## Setup Instructions

### Part 1: Next.js Backend

1. **Add the files to your Next.js project:**

   ```bash
   # Make sure you're in your Next.js project directory
   # Copy these files:
   # - app/api/screen-time/route.ts
   # - app/api/unlock/route.ts
   # - app/unlock/page.tsx
   ```

2. **Install dependencies** (if needed):

   ```bash
   npm install
   ```

3. **Test locally:**

   ```bash
   npm run dev
   # Visit http://localhost:3000/unlock to see the unlock page
   ```

4. **Deploy to Vercel:**
   ```bash
   vercel deploy
   # Note your production URL (e.g., https://your-app.vercel.app)
   ```

### Part 2: Python Desktop App

1. **Install Python dependencies:**

   ```bash
   pip3 install -r requirements.txt
   ```

2. **Configure the API URL:**
   Open `screen_tracker.py` and update:

   ```python
   API_BASE_URL = "https://your-app.vercel.app"  # Your Vercel URL
   TIME_LIMIT_MINUTES = 120  # Adjust time limit (default: 2 hours)
   ```

3. **Grant permissions (macOS):**

   - Go to System Settings > Privacy & Security > Accessibility
   - Add Terminal (or your Python IDE) to allowed apps

4. **Run the tracker:**
   ```bash
   python3 screen_tracker.py
   ```

## How It Works

1. **Python app runs in background** and tracks screen time
2. Every 60 seconds, it sends data to your Next.js API
3. When time limit is reached:
   - Python app locks your Mac screen
   - Next.js backend sends an email to the other person (TODO)
4. The other person visits `/unlock` page and clicks "Unlock"
5. Python app checks unlock status and resets the timer

## Next Steps

### Add Email Notifications

Install an email service (Resend is recommended):

```bash
npm install resend
```

Create `.env.local`:

```
RESEND_API_KEY=your_api_key_here
UNLOCK_EMAIL=friend@example.com
```

Update `app/api/screen-time/route.ts`:

```typescript
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

// In the POST function, when limit is reached:
await resend.emails.send({
  from: "Screen Time <onboarding@resend.dev>",
  to: process.env.UNLOCK_EMAIL!,
  subject: "Screen Time Limit Reached",
  html: `
    <h2>Screen time limit reached!</h2>
    <p>Click below to unlock the screen:</p>
    <a href="https://your-app.vercel.app/unlock">Unlock Screen</a>
  `,
});
```

### Add Database (Optional)

For production, replace the in-memory store with a database:

- Use Vercel Postgres, Supabase, or Redis
- Store: screen time history, unlock events, user preferences

### Make Python App Run on Startup

Create a LaunchAgent to run the tracker automatically:

1. Create `~/Library/LaunchAgents/com.screentime.tracker.plist`
2. Add your Python script path
3. Run: `launchctl load ~/Library/LaunchAgents/com.screentime.tracker.plist`

## Customization

- **Time limit**: Change `TIME_LIMIT_MINUTES` in `screen_tracker.py`
- **Check interval**: Change `CHECK_INTERVAL` (default: 60 seconds)
- **Lock behavior**: Modify `lock_screen()` function for different lock methods

## Troubleshooting

**Python app can't lock screen:**

- Grant Accessibility permissions in System Settings
- Try running with `sudo` (not recommended for production)

**API connection fails:**

- Check your API_BASE_URL is correct
- Verify Vercel app is deployed and running
- Check for CORS issues (Next.js should handle this by default)

**Screen unlocks but timer doesn't reset:**

- Check the `/api/unlock/status` endpoint is working
- Verify the Python app is checking the endpoint

## Security Notes

⚠️ This is a basic implementation. For production use:

- Add authentication to API endpoints
- Use environment variables for sensitive data
- Implement proper token-based unlock system
- Add rate limiting to prevent abuse
- Use HTTPS only

## Support

If you have questions, feel free to ask!
