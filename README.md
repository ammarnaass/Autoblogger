# n8n Autoblogger Project

This repository contains a complete n8n workflow implementation for automated blog content creation and management.

## 📋 What's Included

```
/n8n
├── workflows/
│   └── autoblogger.json          # Main n8n workflow (28 nodes)
├── README.md                      # Complete documentation
├── QUICK_START.md                 # 10-minute setup guide
├── WORKFLOW_SUMMARY.md            # Detailed workflow breakdown
├── validate-setup.md              # Setup validation checklist
└── .env.example                   # Environment variables template
```

## 🚀 Quick Start

1. **Import the workflow**: Import `/n8n/workflows/autoblogger.json` into your n8n instance
2. **Configure credentials**: Set up OpenAI and Blogger OAuth2 credentials
3. **Set environment variables**: Configure RSS feeds and API settings
4. **Activate workflow**: Enable the workflow to start receiving requests
5. **Test endpoints**: Use the provided webhook URLs in your React app

**Detailed setup guide**: See [n8n/QUICK_START.md](/n8n/QUICK_START.md)

## ✨ Features

### Workflow Pipeline
- **Multi-source RSS fetching** (3 parallel feeds)
- **HTML cleaning and text extraction**
- **Duplicate detection** using Data Store
- **AI-powered content rewriting** with OpenAI GPT
- **Automatic thumbnail generation** using DALL·E
- **Draft management** with Data Store
- **Blogger publishing** with OAuth2
- **Webhook API** for React integration
- **Comprehensive error handling**

### API Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/webhook/trigger-autoblogger` | POST | Trigger RSS fetching and processing |
| `/webhook/articles/list` | GET | List all articles (drafts + published) |
| `/webhook/articles/drafts` | GET | List draft articles only |

## 📊 Workflow Stats

- **Total Nodes**: 28
- **Webhook Endpoints**: 4
- **External APIs**: 2 (OpenAI, Blogger)
- **Data Store Operations**: 5
- **Error Handlers**: 2
- **Conditional Logic**: 2

## 🔧 Requirements

### Services
- n8n instance (cloud or self-hosted)
- OpenAI API account with credits
- Google account with Blogger access
- RSS feed URLs

### Credentials
- OpenAI API key
- Google Cloud OAuth2 credentials (Client ID + Secret)
- Blogger blog ID

## 📚 Documentation

| Document | Description |
|----------|-------------|
| [README.md](n8n/README.md) | Complete documentation with setup, configuration, and API details |
| [QUICK_START.md](n8n/QUICK_START.md) | Step-by-step setup guide (10 minutes) |
| [WORKFLOW_SUMMARY.md](n8n/WORKFLOW_SUMMARY.md) | Detailed workflow architecture and node breakdown |
| [validate-setup.md](n8n/validate-setup.md) | Comprehensive setup validation checklist |
| [.env.example](n8n/.env.example) | Environment variables template |

## 🔌 React Integration

### Example Usage

```javascript
const N8N_BASE_URL = 'https://your-n8n-instance.com/webhook';

// Trigger autoblogger pipeline
const triggerPipeline = async () => {
  const response = await fetch(`${N8N_BASE_URL}/trigger-autoblogger`, {
    method: 'POST',
  });
  return await response.json();
};

// Fetch all articles
const fetchArticles = async () => {
  const response = await fetch(`${N8N_BASE_URL}/articles/list`);
  const data = await response.json();
  return data.articles;
};

// Fetch drafts
const fetchDrafts = async () => {
  const response = await fetch(`${N8N_BASE_URL}/articles/drafts`);
  const data = await response.json();
  return data.drafts;
};
```

### Response Format

```json
{
  "success": true,
  "message": "Article processed successfully",
  "articleKey": "article_12345",
  "status": "published",
  "publishedAt": "2024-01-01T12:00:00.000Z"
}
```

See [React Integration Examples](n8n/README.md#react-integration-example) for complete implementation.

## 🏗️ Workflow Architecture

```
Webhook Trigger
    ↓
RSS Feeds (3 parallel) → Merge
    ↓
Clean HTML
    ↓
Duplicate Check (DataStore)
    ↓
[New Article?]
    ├─ NO → Return 409 Duplicate
    └─ YES → AI Rewrite + Thumbnail Generation
                ↓
            Combine Data
                ↓
            Save Draft (DataStore)
                ↓
            [Auto-Publish?]
                ├─ NO → Return Draft Saved
                └─ YES → Publish to Blogger
                            ↓
                        Update Status
                            ↓
                        Return Success
```

## 🔐 Environment Variables

Required environment variables (configure in n8n Settings → Environment Variables):

```bash
# RSS Feeds
RSS_FEED_URL_1=https://example.com/feed1.xml
RSS_FEED_URL_2=https://example.com/feed2.xml
RSS_FEED_URL_3=https://example.com/feed3.xml

# Credentials
OPENAI_CREDENTIAL_ID=1
BLOGGER_CREDENTIAL_ID=2

# Configuration
OPENAI_MODEL=gpt-3.5-turbo
BLOGGER_BLOG_ID=your-blog-id
N8N_DATASTORE_ID=autoblogger-articles
AUTO_PUBLISH=false
DEFAULT_THUMBNAIL_URL=https://example.com/default.jpg
```

See [.env.example](n8n/.env.example) for detailed configuration.

## 💰 Cost Estimates

### OpenAI API (per article)
- **GPT-3.5-turbo**: ~$0.01 - $0.05
- **GPT-4**: ~$0.10 - $0.50
- **DALL·E 3**: ~$0.04 per image

### Monthly Costs (10 articles/day)
- With GPT-3.5: ~$15-20/month
- With GPT-4: ~$50-170/month

💡 **Tip**: Start with GPT-3.5-turbo to minimize costs during testing.

## 🐛 Troubleshooting

### Common Issues

| Issue | Solution |
|-------|----------|
| OpenAI credential not found | Verify `OPENAI_CREDENTIAL_ID` matches actual credential ID |
| Blogger 401 error | Re-authorize OAuth2 credential |
| DataStore not found | Verify `N8N_DATASTORE_ID` matches Data Store name |
| RSS feed timeout | Check feed URL accessibility |
| High costs | Switch to GPT-3.5-turbo, reduce frequency |

See [README.md](n8n/README.md#troubleshooting) for detailed troubleshooting guide.

## 🧪 Testing

### Quick Test

```bash
# Test trigger endpoint
curl -X POST https://your-n8n-instance.com/webhook/trigger-autoblogger

# Test list articles
curl https://your-n8n-instance.com/webhook/articles/list

# Test list drafts
curl https://your-n8n-instance.com/webhook/articles/drafts
```

See [validate-setup.md](n8n/validate-setup.md) for comprehensive testing checklist.

## 🔒 Security Notes

- ⚠️ Keep webhook URLs private
- ⚠️ Never commit credentials to version control
- ⚠️ Use environment variables for all sensitive data
- ⚠️ Monitor OpenAI usage to prevent unexpected costs
- ⚠️ Review published articles before public visibility

## 📖 Support Resources

- **n8n Documentation**: https://docs.n8n.io/
- **n8n Community**: https://community.n8n.io/
- **OpenAI API Docs**: https://platform.openai.com/docs
- **Blogger API Docs**: https://developers.google.com/blogger
- **Google Cloud Console**: https://console.cloud.google.com/

## 📝 License

This workflow configuration is provided as-is for use with n8n instances.

## 🤝 Contributing

This workflow can be customized and extended:

- Add more RSS feed sources
- Customize AI prompts for different writing styles
- Add additional publishing targets (WordPress, Medium, etc.)
- Implement content scheduling
- Add email notifications
- Integrate with additional APIs

## 📧 Getting Help

1. Check the [documentation](n8n/README.md)
2. Review the [troubleshooting guide](n8n/README.md#troubleshooting)
3. Use the [validation checklist](n8n/validate-setup.md)
4. Visit the [n8n community forum](https://community.n8n.io/)

---

**Version**: 1.0  
**Last Updated**: 2024-01-01  
**Workflow Nodes**: 28  
**API Endpoints**: 4
