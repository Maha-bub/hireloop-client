## Server Deployment steps
1. Mongodb whitelist
```
 Atlas → Network Access → Add IP Address → 0.0.0.0/0 (allow all) 

For development only:
0.0.0.0/0

For production:
Allow only your deployment provider IPs if possible.
```

2. install vercel 
```
npm install -g vercel
```

3. Create an account using email/ github in [vercel ](https://vercel.com/)
  
and then in the command line of your computer now: vercel login
```
vercel login
```

4. Default export
Follow the documentation [vercel express](https://vercel.com/docs/frameworks/backend/express)
```
// Export the Express app
export default app;
```


5. Deploy to Vercel

```bash

vercel
vercel --prod
- After completed the deployment . click on inspect link and copy the production domain
```

6. Terminal Questions
? Set up and deploy? → Yes
? Which scope? → Select Your account 
? Link to existing project? → No
? What's your project's name? → my-app-backend
? In which directory is your code located? → ./
? Want to override the settings? → No



7. Setup your environment variables in vercel
```
Vercel Dashboard
→ Project
→ Settings
→ Environment Variables
→ Add

Example:

MONGODB_URI=mongodb+srv://...
JWT_SECRET=...
NODE_ENV=production
```

9. API for data 

<img src="https://i.ibb.co.com/dgH40d3/Screenshot-3.jpg"/>


10. Test the API (public/open api)
  Vercel serverless functions may have a cold start.
The first request can take a few seconds longer.
### Server Deployment on Vercel  Done