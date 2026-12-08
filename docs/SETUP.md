# Setup checklist

Also saved as `docs/SETUP.md`.

### A. Link billing

1. Go to **console.cloud.google.com → Billing** and create a billing account with a card (skip if you already have one).
2. **Billing → My projects** → your project → **⋮ → Change billing** → select the account.
   - CLI: `gcloud billing projects link PROJECT_ID --billing-account=XXXXXX-XXXXXX-XXXXXX`
3. If you're on the free trial, click **Activate full account** before it ends. Otherwise billing closes and the site goes down. You still only pay for usage above the free tier.
4. In the **Firebase console → Add project**, pick the existing GCP project. Billing puts it on the **Blaze** plan, and Hosting's free quota still applies.

### B. Budget alerts

1. **Billing → Budgets & alerts → Create budget:**
   - **Scope:** your project, all services. Leave "include credits" unchecked.
   - **Amount:** $5/month.
   - **Thresholds:**
     - 10%, 50%, 90% and 100% of actual spend.
     - 100% of forecasted spend.
   - **Notifications:** email billing admins and users.
2. Budgets **only alert; they don't cap spending.** The real guardrails are in the config:
   - Cloud Run allows at most 2 instances.
   - Artifact Registry runs a cleanup policy.
   - Firestore reads are cached.
3. After the first week, check **Billing → Reports** grouped by service. It should show $0.00.

### C. Uptime monitors (free)

1. **Monitoring → Alerting → Edit notification channels** → add Email (and optionally the Google Cloud mobile app).
2. **Monitoring → Uptime checks → Create:**
   - `https://zackkouba.com`, every 5 min.
   - `https://api.zackkouba.com/healthz`, every 5 min, expecting 200 and `ok`.
   - Attach an email alert policy to each check.
3. Optionally, alert when the Cloud Run 5xx count exceeds 5 in 5 min.

### D. APIs and database

1. Enable the services:
   ```
   gcloud services enable run.googleapis.com firestore.googleapis.com secretmanager.googleapis.com \
     artifactregistry.googleapis.com cloudscheduler.googleapis.com iamcredentials.googleapis.com
   ```
2. **Firestore → Create database → Native mode**, location `us-central1`. The location is permanent.

### E. GoDaddy DNS

Go to **My Products → zackkouba.com → DNS**.

1. **Delete GoDaddy's defaults:**
   - Delete the "Parked" `@` A record.
   - Delete the `www` CNAME.
   - Turn off Forwarding.
2. **Firebase Hosting → Add custom domain:**
   - `zackkouba.com`: add the TXT record and the A records it shows.
   - `www.zackkouba.com`: choose **Redirect to zackkouba.com**, then add the records it shows.
3. **Cloud Run → Manage custom domains** → `api.zackkouba.com` → add CNAME `api` → `ghs.googlehosted.com`.
4. **Resend:** add its SPF and DKIM records. Optionally add a DMARC TXT at `_dmarc`.
5. **Timing:** SSL certificates appear automatically within about 1–24 hours.

### F. Accounts

- **Resend:** free plan. Verify the domain and create an API key.
- **Cloudflare Turnstile:** create a widget for `zackkouba.com` and `localhost`. It gives you a site key and a secret.
- **GitHub:**
  - Create the empty `zackkouba-api` repo; it can be private.
  - I'll script the Workload Identity Federation setup for both repos.
- **21st.dev:** done. Restart Claude Code so the MCP tools load.
- **Phase 2:**
  - A Strava API app. Set the callback domain to `api.zackkouba.com`.
  - Firebase Auth with Google sign-in enabled.

### G. Connect GitHub Actions to Google Cloud (deploys)

The deploy workflow (`.github/workflows/deploy.yml`) authenticates with Workload
Identity Federation, so no JSON key is stored in GitHub. Run this once, replacing
`PROJECT_ID`:

```
PROJECT_ID=your-project-id
PROJECT_NUMBER=$(gcloud projects describe $PROJECT_ID --format='value(projectNumber)')

gcloud iam service-accounts create github-deploy --project $PROJECT_ID \
  --display-name "GitHub deploy"
gcloud projects add-iam-policy-binding $PROJECT_ID \
  --member "serviceAccount:github-deploy@$PROJECT_ID.iam.gserviceaccount.com" \
  --role roles/firebasehosting.admin
# The Firebase CLI also reads the project and checks which APIs are enabled.
gcloud services enable firebase.googleapis.com sts.googleapis.com \
  iamcredentials.googleapis.com firebasehosting.googleapis.com --project $PROJECT_ID
for ROLE in roles/firebase.viewer roles/serviceusage.serviceUsageConsumer; do
  gcloud projects add-iam-policy-binding $PROJECT_ID \
    --member "serviceAccount:github-deploy@$PROJECT_ID.iam.gserviceaccount.com" \
    --role $ROLE
done

gcloud iam workload-identity-pools create github --project $PROJECT_ID \
  --location global --display-name "GitHub"
gcloud iam workload-identity-pools providers create-oidc github \
  --project $PROJECT_ID --location global --workload-identity-pool github \
  --issuer-uri https://token.actions.githubusercontent.com \
  --attribute-mapping "google.subject=assertion.sub,attribute.repository=assertion.repository" \
  --attribute-condition "assertion.repository=='zackkouba/personal-website'"
gcloud iam service-accounts add-iam-policy-binding \
  github-deploy@$PROJECT_ID.iam.gserviceaccount.com --project $PROJECT_ID \
  --role roles/iam.workloadIdentityUser \
  --member "principalSet://iam.googleapis.com/projects/$PROJECT_NUMBER/locations/global/workloadIdentityPools/github/attribute.repository/zackkouba/personal-website"
```

Then in **GitHub → Settings → Secrets and variables → Actions → Variables**, add:

| Variable           | Value                                                                                    |
| ------------------ | ---------------------------------------------------------------------------------------- |
| `GCP_PROJECT_ID`   | your project ID                                                                          |
| `GCP_WIF_PROVIDER` | `projects/PROJECT_NUMBER/locations/global/workloadIdentityPools/github/providers/github` |
| `GCP_DEPLOY_SA`    | `github-deploy@PROJECT_ID.iam.gserviceaccount.com`                                       |

Until those exist, the deploy job is skipped (CI still runs). Also replace
`TODO-gcp-project-id` in `.firebaserc`.
