# Quick Start Guide - n8n Autoblogger

This guide will help you get the Autoblogger workflow up and running in 10 minutes.

## Prerequisites

- [ ] n8n instance running (cloud or self-hosted)
- [ ] OpenAI API account with credits
- [ ] Google account with Blogger access
- [ ] RSS feed URLs ready

## Step-by-Step Setup

### 1. Import the Workflow (2 minutes)

1. Open your n8n instance in a browser
2. Click **Workflows** in the left sidebar
3. Click **Import from File** button
4. Select `/n8n/workflows/autoblogger.json` from this repository
5. Click **Import**

The workflow is now imported with all 28 nodes configured!

### 2. Set Up OpenAI Credentials (3 minutes)

#### Get OpenAI API Key
1. Go to https://platform.openai.com/api-keys
2. Log in or create an account
3. Click **+ Create new secret key**
4. Copy the key (starts with `sk-`)

#### Add to n8n
1. In n8n, click **Credentials** in the left sidebar
2. Click **Add Credential**
3. Search for "OpenAI" and select it
4. Paste your API key
5. Click **Save**
6. **Note the Credential ID** (you'll see it in the URL or list)

### 3. Set Up Blogger Credentials (3 minutes)

#### Enable Blogger API
1. Go to https://console.cloud.google.com/
2. Create a new project or select existing
3. Click **APIs & Services** → **Enable APIs and Services**
4. Search for "Blogger API v3" and enable it
5. Go to **Credentials** → **Create Credentials** → **OAuth client ID**
6. Choose **Web application**
7. Add authorized redirect URI: `https://your-n8n-domain.com/rest/oauth2-credential/callback`
8. Copy **Client ID** and **Client Secret**

#### Get Your Blog ID
1. Go to https://www.blogger.com/
2. Open your blog
3. In the URL, find the number: `blogger.com/blog/posts/[THIS-IS-YOUR-BLOG-ID]`
4. Or use API: https://www.googleapis.com/blogger/v3/users/self/blogs

#### Add to n8n
1. In n8n, go to **Credentials** → **Add Credential**
2. Search for "Blogger OAuth2 API"
3. Enter Client ID and Client Secret
4. Click **Connect my account**
5. Complete the Google OAuth flow
6. **Note the Credential ID**

### 4. Create n8n Data Store (1 minute)

1. In n8n, click **Data** → **Data Stores** in the sidebar
2. Click **Create Data Store**
3. Name it: `Autoblogger Articles`
4. Click **Create**
5. **Copy the Data Store ID** from the URL or details

### 5. Configure Environment Variables (1 minute)

In n8n, go to **Settings** → **Environment Variables** and add:

```bash
# RSS Feeds (use your actual feed URLs)
RSS_FEED_URL_1=https://feeds.feedburner.com/TechCrunch
RSS_FEED_URL_2=https://www.theverge.com/rss/index.xml
RSS_FEED_URL_3=https://hnrss.org/frontpage

# Credentials (use the IDs you noted earlier)
OPENAI_CREDENTIAL_ID=1
BLOGGER_CREDENTIAL_ID=2

# Configuration
OPENAI_MODEL=gpt-3.5-turbo
BLOGGER_BLOG_ID=your-blog-id-here
N8N_DATASTORE_ID=autoblogger-articles

# Options
AUTO_PUBLISH=false
DEFAULT_THUMBNAIL_URL=https://via.placeholder.com/1200x630.png?text=Blog+Post
```

**Important**: 
- Replace `BLOGGER_BLOG_ID` with your actual blog ID
- Replace credential IDs with your actual IDs
- Set `AUTO_PUBLISH=true` only after testing

### 6. Activate the Workflow (30 seconds)

1. Open the imported **Autoblogger Pipeline** workflow
2. Click the toggle switch in the top right to **Active**
3. The webhook URLs will now be displayed on each webhook node

### 7. Get Your Webhook URLs (30 seconds)

Click on each webhook node to see its URL:

1. **Webhook Trigger** node → Copy "Test URL" or "Production URL"
   - Example: `https://your-n8n.com/webhook/trigger-autoblogger`

2. **Webhook List Articles** node → Copy URL
   - Example: `https://your-n8n.com/webhook/articles/list`

3. **Webhook List Drafts** node → Copy URL
   - Example: `https://your-n8n.com/webhook/articles/drafts`

Save these URLs for your React app!

## Testing the Workflow

### Test 1: Trigger the Pipeline

```bash
curl -X POST https://your-n8n.com/webhook/trigger-autoblogger
```

**Expected Response** (draft mode):
```json
{
  "success": true,
  "message": "Article saved as draft",
  "articleKey": "article_123",
  "status": "draft"
}
```

### Test 2: List Articles

```bash
curl https://your-n8n.com/webhook/articles/list
```

**Expected Response**:
```json
{
  "articles": [
    {
      "originalTitle": "Example Article",
      "rewrittenContent": "AI-rewritten content...",
      "thumbnailUrl": "https://...",
      "status": "draft",
      "createdAt": "2024-01-01T12:00:00.000Z"
    }
  ],
  "count": 1
}
```

### Test 3: List Drafts

```bash
curl https://your-n8n.com/webhook/articles/drafts
```

**Expected Response**:
```json
{
  "drafts": [...],
  "count": 1
}
```

## Verify Each Component

### Check RSS Feeds
1. Open the workflow
2. Click on **RSS Feed 1** node
3. Click **Execute Node**
4. Verify it fetches articles

### Check AI Rewriting
1. Click on **AI Rewrite Content** node
2. Click **Execute Node**
3. Review the AI-generated content

### Check Data Store
1. Go to **Data** → **Data Stores**
2. Open **Autoblogger Articles**
3. Verify articles are being stored

### Check Blogger (when ready)
1. Set `AUTO_PUBLISH=true` in environment variables
2. Trigger the pipeline again
3. Check your Blogger blog for new posts

## Troubleshooting

### Issue: "OpenAI credential not found"
- Verify `OPENAI_CREDENTIAL_ID` matches your actual credential ID
- Go to Credentials → OpenAI → Check the ID in the URL

### Issue: "Blogger API error"
- Verify OAuth2 is connected (go to Credentials → Blogger)
- Check `BLOGGER_BLOG_ID` is correct
- Ensure Blogger API is enabled in Google Cloud Console

### Issue: "Data Store not found"
- Verify `N8N_DATASTORE_ID` matches your Data Store name
- Go to Data Stores and copy the exact ID

### Issue: "RSS feed not loading"
- Test the feed URL in a browser
- Some feeds may require authentication
- Try different feed URLs

### Issue: "Duplicate article" response
- This is expected! The workflow prevents reprocessing
- To reprocess, delete the article from Data Store

## React Integration Example

```javascript
// In your React app

const N8N_BASE_URL = 'https://your-n8n.com/webhook';

// Trigger autoblogger
async function triggerAutoblogger() {
  const response = await fetch(`${N8N_BASE_URL}/trigger-autoblogger`, {
    method: 'POST',
  });
  return await response.json();
}

// List all articles
async function listArticles() {
  const response = await fetch(`${N8N_BASE_URL}/articles/list`);
  const data = await response.json();
  return data.articles;
}

// List drafts
async function listDrafts() {
  const response = await fetch(`${N8N_BASE_URL}/articles/drafts`);
  const data = await response.json();
  return data.drafts;
}

// Example usage in a component
function AutobloggerDashboard() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleTrigger = async () => {
    setLoading(true);
    try {
      const result = await triggerAutoblogger();
      console.log('Pipeline triggered:', result);
      // Refresh articles list
      const newArticles = await listArticles();
      setArticles(newArticles);
    } catch (error) {
      console.error('Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    listArticles().then(setArticles);
  }, []);

  return (
    <div>
      <button onClick={handleTrigger} disabled={loading}>
        {loading ? 'Processing...' : 'Fetch & Process Articles'}
      </button>
      <div>
        {articles.map(article => (
          <div key={article.articleKey}>
            <h3>{article.originalTitle}</h3>
            <img src={article.thumbnailUrl} alt={article.originalTitle} />
            <p>Status: {article.status}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
```

## Next Steps

1. **Test thoroughly** before enabling auto-publish
2. **Monitor costs** - OpenAI API calls cost money
3. **Review AI output** - Check quality of rewritten articles
4. **Customize prompts** - Modify the AI system prompt for better output
5. **Add more feeds** - Update environment variables to add more RSS feeds
6. **Schedule execution** - Use n8n's Schedule Trigger for automatic runs

## Cost Estimates

### OpenAI API (per article)
- **GPT-3.5-turbo**: ~$0.01 - $0.05 per article
- **GPT-4**: ~$0.10 - $0.50 per article
- **DALL·E 3**: ~$0.04 per image

### Example Monthly Costs
- 10 articles/day with GPT-3.5: ~$3-15/month
- 10 articles/day with GPT-4: ~$30-150/month
- 10 thumbnails/day: ~$12/month

**Tip**: Start with GPT-3.5-turbo to minimize costs during testing.

## Support

- **n8n Documentation**: https://docs.n8n.io/
- **n8n Community**: https://community.n8n.io/
- **OpenAI API Docs**: https://platform.openai.com/docs
- **Blogger API Docs**: https://developers.google.com/blogger

## Security Reminders

- ⚠️ Keep webhook URLs private (they allow triggering your workflow)
- ⚠️ Never commit credentials to version control
- ⚠️ Use environment variables for all sensitive data
- ⚠️ Review published articles before public visibility
- ⚠️ Monitor OpenAI usage to prevent unexpected costs

## You're Ready! 🚀

Your Autoblogger workflow is now configured and ready to use. Start by testing with a single article, then scale up once you're confident with the output quality.

Happy blogging! 📝
