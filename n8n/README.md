# n8n Autoblogger Workflow

This directory contains the n8n workflow configuration for the Autoblogger pipeline, which automatically fetches RSS feeds, processes articles with AI, generates thumbnails, and publishes to Blogger.

## Workflow Overview

The **Autoblogger Pipeline** workflow implements a complete content automation system with the following features:

### Pipeline Flow
1. **RSS Feed Fetching** - Fetches articles from multiple RSS feeds concurrently
2. **HTML Cleaning** - Strips HTML tags and decodes entities for clean text
3. **Duplicate Detection** - Checks Data Store to prevent reprocessing articles
4. **AI Content Rewriting** - Uses OpenAI GPT to rewrite articles in an engaging way
5. **Thumbnail Generation** - Generates custom thumbnails using DALL·E
6. **Draft Storage** - Saves processed articles to Data Store
7. **Blogger Publishing** - Automatically publishes articles to Blogger (optional)
8. **Webhook Responses** - Returns processing status to the React frontend
9. **Error Handling** - Comprehensive error logging and graceful failures

### Node Count
The workflow contains **27 nodes** including:
- 3 RSS feed readers
- 1 HTML cleaner (Code node)
- 3 duplicate check nodes (DataStore operations)
- 2 AI processing nodes (OpenAI for rewriting and thumbnail generation)
- 1 Blogger publisher
- 5 webhook endpoints (trigger, list articles, list drafts, responses)
- Error handlers and conditional logic nodes

## Required Credentials

### 1. OpenAI API
- **Type**: OpenAI API Key
- **Required for**: AI content rewriting and DALL·E thumbnail generation
- **Setup**:
  1. Go to https://platform.openai.com/api-keys
  2. Create a new API key
  3. In n8n, go to Credentials → New → OpenAI
  4. Paste your API key
  5. Note the credential ID for environment variables

### 2. Blogger OAuth2
- **Type**: OAuth2 API
- **Required for**: Publishing articles to Blogger
- **Setup**:
  1. Go to https://console.cloud.google.com/
  2. Create a new project or select existing
  3. Enable the Blogger API v3
  4. Create OAuth 2.0 credentials (Web application)
  5. Add authorized redirect URIs: `https://your-n8n-instance.com/rest/oauth2-credential/callback`
  6. In n8n, go to Credentials → New → Blogger OAuth2
  7. Enter Client ID and Client Secret
  8. Complete the OAuth flow

### 3. n8n Data Store
- **Type**: Built-in Data Store
- **Required for**: Article storage and duplicate detection
- **Setup**:
  1. In n8n, go to Data Stores
  2. Create a new Data Store named "Autoblogger Articles"
  3. Note the Data Store ID for environment variables

## Environment Variables

Set these environment variables in your n8n instance:

```bash
# RSS Feed URLs (configure up to 3 feeds)
RSS_FEED_URL_1=https://example.com/feed1.xml
RSS_FEED_URL_2=https://example.com/feed2.xml
RSS_FEED_URL_3=https://example.com/feed3.xml

# OpenAI Configuration
OPENAI_CREDENTIAL_ID=your_openai_credential_id
OPENAI_MODEL=gpt-4  # or gpt-3.5-turbo for lower costs

# Blogger Configuration
BLOGGER_CREDENTIAL_ID=your_blogger_credential_id
BLOGGER_BLOG_ID=your_blogger_blog_id

# n8n Data Store
N8N_DATASTORE_ID=your_datastore_id

# Publishing Options
AUTO_PUBLISH=true  # Set to false to only save drafts

# Fallback Options
DEFAULT_THUMBNAIL_URL=https://example.com/default-thumbnail.jpg  # Used if DALL·E fails
```

### Getting Your Blogger Blog ID

1. Log in to Blogger
2. Go to your blog's settings
3. The Blog ID is in the URL: `https://www.blogger.com/blog/posts/[BLOG_ID]`
4. Or use the Blogger API: `https://www.googleapis.com/blogger/v3/users/self/blogs`

## Importing the Workflow

### Method 1: Import from File

1. Open your n8n instance
2. Click on **Workflows** in the left sidebar
3. Click **Import from File**
4. Select the `autoblogger.json` file from this directory
5. The workflow will be imported with all nodes configured

### Method 2: Import from URL

If you have this workflow hosted online:

1. Go to **Workflows** → **Import from URL**
2. Enter the URL to the `autoblogger.json` file
3. Click **Import**

### Post-Import Configuration

After importing:

1. **Set Environment Variables**: Add all required environment variables in Settings → Variables
2. **Configure Credentials**: Link your OpenAI and Blogger credentials to the respective nodes
3. **Test Webhooks**: Note the webhook URLs provided by n8n for each webhook node
4. **Activate Workflow**: Toggle the workflow to "Active" status
5. **Test the Pipeline**: Send a test request to the trigger webhook

## Webhook Endpoints for React App

Once the workflow is active, n8n will provide webhook URLs. These are the endpoints your React app should call:

### 1. Trigger Autoblogger Pipeline
- **Endpoint**: `POST https://your-n8n-instance.com/webhook/trigger-autoblogger`
- **Description**: Triggers the RSS fetching and article processing pipeline
- **Request Body**: None required (or optionally pass custom parameters)
- **Response**:
  ```json
  {
    "success": true,
    "message": "Article processed successfully",
    "articleKey": "article_12345",
    "status": "published",
    "publishedAt": "2024-01-01T12:00:00.000Z"
  }
  ```
- **Error Response** (409 if duplicate):
  ```json
  {
    "success": false,
    "message": "Article already exists",
    "guid": "article-guid"
  }
  ```

### 2. List All Articles
- **Endpoint**: `GET https://your-n8n-instance.com/webhook/articles/list`
- **Description**: Retrieves all processed articles (both drafts and published)
- **Response**:
  ```json
  {
    "articles": [
      {
        "originalTitle": "Article Title",
        "originalLink": "https://source.com/article",
        "guid": "unique-id",
        "rewrittenContent": "AI rewritten content...",
        "thumbnailUrl": "https://dalle-image.com/image.png",
        "status": "published",
        "createdAt": "2024-01-01T12:00:00.000Z",
        "publishedAt": "2024-01-01T12:05:00.000Z",
        "bloggerPostId": "12345"
      }
    ],
    "count": 10
  }
  ```

### 3. List Draft Articles
- **Endpoint**: `GET https://your-n8n-instance.com/webhook/articles/drafts`
- **Description**: Retrieves only draft articles (not yet published)
- **Response**:
  ```json
  {
    "drafts": [
      {
        "originalTitle": "Draft Article",
        "rewrittenContent": "Content...",
        "thumbnailUrl": "https://image.com/thumb.png",
        "status": "draft",
        "createdAt": "2024-01-01T12:00:00.000Z"
      }
    ],
    "count": 5
  }
  ```

## React Integration Example

```javascript
// Trigger autoblogger pipeline
const triggerAutoblogger = async () => {
  try {
    const response = await fetch('https://your-n8n-instance.com/webhook/trigger-autoblogger', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    const data = await response.json();
    console.log('Pipeline triggered:', data);
    return data;
  } catch (error) {
    console.error('Error triggering pipeline:', error);
  }
};

// Fetch all articles
const fetchArticles = async () => {
  try {
    const response = await fetch('https://your-n8n-instance.com/webhook/articles/list');
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
  }
};

// Fetch draft articles
const fetchDrafts = async () => {
  try {
    const response = await fetch('https://your-n8n-instance.com/webhook/articles/drafts');
    const data = await response.json();
    return data.drafts;
  } catch (error) {
    console.error('Error fetching drafts:', error);
  }
};
```

## Node Descriptions

### Core Processing Nodes

1. **Webhook Trigger**: Receives POST requests to start the pipeline
2. **RSS Feed 1-3**: Fetches articles from configured RSS feeds in parallel
3. **Merge RSS Feeds**: Combines all RSS feed outputs into a single stream
4. **Clean HTML**: JavaScript code node that strips HTML tags and decodes entities
5. **Check Duplicate**: Queries Data Store to see if article was already processed
6. **Is New Article**: Conditional node that routes based on duplicate check
7. **AI Rewrite Content**: OpenAI node that rewrites articles using GPT
8. **Generate Thumbnail**: OpenAI DALL·E node that creates custom thumbnails
9. **Combine Article Data**: Merges rewritten content with thumbnail URL
10. **Save Draft to DataStore**: Stores the processed article in Data Store
11. **Should Auto-Publish**: Checks AUTO_PUBLISH environment variable
12. **Publish to Blogger**: Posts the article to Blogger via API
13. **Update Published Status**: Updates article status in Data Store

### Response Nodes

14. **Webhook Response Success**: Returns success message for published articles
15. **Webhook Response Draft**: Returns success message for drafted articles
16. **Webhook Response Duplicate**: Returns 409 status for duplicate articles
17. **Webhook Response Error**: Returns 500 status for errors

### Query Endpoints

18. **Webhook List Articles**: GET endpoint for fetching all articles
19. **Get All Articles**: Retrieves all entries from Data Store
20. **Format Articles List**: Parses and sorts articles
21. **Webhook Response List**: Returns formatted article list
22. **Webhook List Drafts**: GET endpoint for fetching drafts only
23. **Get All Drafts**: Retrieves all entries from Data Store
24. **Format Drafts List**: Filters and sorts draft articles
25. **Webhook Response Drafts**: Returns formatted draft list

### Error Handling

26. **Error Handler**: Catches and logs errors from the pipeline
27. **Webhook Response Error**: Returns error response to client

## Workflow Execution Flow

```
Webhook Trigger (POST /trigger-autoblogger)
    ↓
[RSS Feed 1] → 
[RSS Feed 2] → Merge RSS Feeds
[RSS Feed 3] → 
    ↓
Clean HTML (remove tags, decode entities)
    ↓
Check Duplicate (query Data Store)
    ↓
Is New Article? (conditional)
    ├─ NO → Webhook Response Duplicate (409)
    └─ YES → 
        ├─ AI Rewrite Content (OpenAI GPT)
        └─ Generate Thumbnail (DALL·E)
            ↓
        Combine Article Data
            ↓
        Save Draft to DataStore
            ↓
        Should Auto-Publish? (check env var)
            ├─ NO → Webhook Response Draft (200)
            └─ YES → 
                Publish to Blogger
                    ↓
                Update Published Status
                    ↓
                Webhook Response Success (200)
```

## Monitoring and Debugging

### Execution Logs

- View execution logs in n8n: Workflows → Autoblogger Pipeline → Executions
- Each execution shows the data flow through all nodes
- Failed nodes are highlighted in red

### Common Issues

1. **OpenAI Rate Limits**: If you hit rate limits, reduce frequency or upgrade plan
2. **Blogger API Quota**: Google APIs have daily quotas; monitor usage in Google Cloud Console
3. **Data Store Size**: Monitor Data Store size; clean up old articles periodically
4. **Thumbnail Generation Failures**: Set DEFAULT_THUMBNAIL_URL as fallback
5. **RSS Feed Errors**: Check feed URLs are valid and accessible

### Testing Individual Nodes

1. Click on any node in the workflow
2. Click "Execute Node" to test it in isolation
3. Review input/output data
4. Check error messages if node fails

## Maintenance

### Regular Tasks

- **Clean up old articles**: Periodically remove old entries from Data Store
- **Update RSS feeds**: Modify environment variables to add/remove feeds
- **Monitor costs**: Check OpenAI API usage and costs
- **Review published articles**: Check Blogger for quality and formatting
- **Update AI prompts**: Modify the system prompt in AI Rewrite node for better output

### Scaling Considerations

- **Rate limiting**: Add delays between API calls if needed
- **Batch processing**: Modify to process articles in batches
- **Multiple Data Stores**: Use separate stores for drafts and published articles
- **Caching**: Implement caching for frequently accessed data

## Security Notes

- **Webhook URLs**: Keep webhook URLs private; they allow triggering your workflow
- **API Keys**: Never commit credentials to version control
- **Data Store**: Contains processed articles; ensure proper access controls
- **OAuth Tokens**: Blogger OAuth tokens auto-refresh; ensure credentials are saved securely

## Support

For n8n-specific issues:
- Documentation: https://docs.n8n.io/
- Community Forum: https://community.n8n.io/
- GitHub: https://github.com/n8n-io/n8n

For Blogger API issues:
- API Documentation: https://developers.google.com/blogger
- API Console: https://console.cloud.google.com/

For OpenAI API issues:
- Documentation: https://platform.openai.com/docs
- API Status: https://status.openai.com/
