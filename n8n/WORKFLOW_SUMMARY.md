# Autoblogger Workflow Summary

## Quick Stats
- **Total Nodes**: 28
- **Webhook Endpoints**: 4 (trigger, list articles, list drafts, + responses)
- **External APIs**: 2 (OpenAI, Blogger)
- **Data Store Operations**: 5

## Pipeline Architecture

### Main Processing Pipeline (13 nodes)
```
1. Webhook Trigger (POST /trigger-autoblogger)
   └─→ Triggers RSS fetching

2-4. RSS Feed Readers (3 parallel nodes)
   └─→ Fetch from multiple RSS sources

5. Merge RSS Feeds
   └─→ Combines all RSS outputs

6. Clean HTML (Code Node)
   └─→ Strips HTML tags, decodes entities

7. Check Duplicate (DataStore)
   └─→ Queries stored articles

8. Is New Article (IF node)
   ├─→ [NEW] Continue to processing
   └─→ [DUPLICATE] Return 409 response

9. AI Rewrite Content (OpenAI GPT)
   └─→ Rewrites article with AI

10. Generate Thumbnail (DALL·E)
   └─→ Creates custom image

11. Combine Article Data (Code Node)
   └─→ Merges all processed data

12. Save Draft to DataStore
   └─→ Stores processed article

13. Should Auto-Publish (IF node)
    ├─→ [YES] Publish to Blogger
    └─→ [NO] Save as draft only
```

### Publishing Branch (2 nodes)
```
14. Publish to Blogger
    └─→ Posts article via API

15. Update Published Status (DataStore)
    └─→ Updates article metadata
```

### Response Handlers (5 nodes)
```
16. Webhook Response Success (200)
    └─→ Returns published article info

17. Webhook Response Draft (200)
    └─→ Returns draft saved confirmation

18. Webhook Response Duplicate (409)
    └─→ Returns duplicate error

19. Webhook Response Error (500)
    └─→ Returns error details

20. Error Handler (Function Node)
    └─→ Logs errors for debugging
```

### List Articles Endpoint (4 nodes)
```
21. Webhook List Articles (GET /articles/list)
    └─→ Triggers article retrieval

22. Get All Articles (DataStore)
    └─→ Fetches all stored articles

23. Format Articles List (Code Node)
    └─→ Parses and sorts articles

24. Webhook Response List
    └─→ Returns JSON array
```

### List Drafts Endpoint (4 nodes)
```
25. Webhook List Drafts (GET /articles/drafts)
    └─→ Triggers draft retrieval

26. Get All Drafts (DataStore)
    └─→ Fetches all stored articles

27. Format Drafts List (Code Node)
    └─→ Filters drafts, sorts

28. Webhook Response Drafts
    └─→ Returns JSON array
```

## Node Types Used

| Node Type | Count | Purpose |
|-----------|-------|---------|
| Webhook | 3 | API endpoints for React app |
| Respond to Webhook | 5 | API responses |
| RSS Feed Read | 3 | Fetch RSS feeds |
| Code (JavaScript) | 4 | Data transformation |
| OpenAI | 2 | AI rewriting + thumbnail generation |
| Blogger | 1 | Publishing articles |
| n8n DataStore | 5 | Article storage & duplicate check |
| IF (Conditional) | 2 | Logic routing |
| Merge | 1 | Combine parallel outputs |
| Function | 1 | Error handling |

## Environment Variables Required

| Variable | Purpose | Example |
|----------|---------|---------|
| `RSS_FEED_URL_1` | First RSS feed | `https://blog.example.com/feed` |
| `RSS_FEED_URL_2` | Second RSS feed | `https://news.example.com/rss` |
| `RSS_FEED_URL_3` | Third RSS feed | `https://tech.example.com/feed.xml` |
| `OPENAI_CREDENTIAL_ID` | OpenAI credential ID | `1` |
| `OPENAI_MODEL` | GPT model to use | `gpt-4` or `gpt-3.5-turbo` |
| `BLOGGER_CREDENTIAL_ID` | Blogger OAuth2 credential | `2` |
| `BLOGGER_BLOG_ID` | Target Blogger blog | `1234567890` |
| `N8N_DATASTORE_ID` | DataStore ID | `autoblogger-articles` |
| `AUTO_PUBLISH` | Auto-publish flag | `true` or `false` |
| `DEFAULT_THUMBNAIL_URL` | Fallback image | `https://example.com/default.jpg` |

## API Endpoints for React

### 1. Trigger Pipeline
```http
POST /webhook/trigger-autoblogger
Content-Type: application/json

Response: 
{
  "success": true,
  "message": "Article processed successfully",
  "articleKey": "article_12345",
  "status": "published",
  "publishedAt": "2024-01-01T12:00:00.000Z"
}
```

### 2. List All Articles
```http
GET /webhook/articles/list

Response:
{
  "articles": [...],
  "count": 10
}
```

### 3. List Drafts Only
```http
GET /webhook/articles/drafts

Response:
{
  "drafts": [...],
  "count": 5
}
```

## Data Flow

```
User Trigger → RSS Fetch (3 feeds) → HTML Cleaning → Duplicate Check
                                                           ↓
                                                      [NEW ARTICLE]
                                                           ↓
                                          AI Rewrite ← + → DALL·E Thumbnail
                                                           ↓
                                                   Combine & Store Draft
                                                           ↓
                                                  [AUTO_PUBLISH = true?]
                                                      ↓           ↓
                                            [YES] Publish    [NO] Save Draft
                                                      ↓
                                              Update Status
                                                      ↓
                                              Return Success
```

## Error Handling Strategy

1. **Duplicate Detection**: Returns 409 status, prevents reprocessing
2. **Thumbnail Generation Failure**: Uses `continueOnFail: true`, falls back to default
3. **OpenAI Errors**: Caught by error handler, returns 500 status
4. **Blogger API Errors**: Logged and returned to client
5. **DataStore Errors**: Handled gracefully with error responses

## Performance Considerations

- **Parallel RSS Fetching**: All 3 feeds fetched simultaneously
- **Concurrent AI Processing**: Rewriting and thumbnail generation run in parallel
- **DataStore Caching**: Articles stored for quick duplicate detection
- **Conditional Publishing**: Only publishes when explicitly enabled

## Security Features

- **Webhook Authentication**: n8n handles webhook security
- **Credential Management**: OpenAI and Blogger credentials stored securely
- **Environment Variables**: All sensitive data parameterized
- **OAuth2**: Blogger uses OAuth2 for secure authentication

## Monitoring Points

1. **Execution Logs**: Check n8n execution history
2. **OpenAI Usage**: Monitor API calls and costs
3. **Blogger Quota**: Track API usage in Google Cloud Console
4. **DataStore Size**: Monitor article count and storage
5. **Error Rate**: Review error handler logs

## Testing Checklist

- [ ] Import workflow into n8n
- [ ] Configure all environment variables
- [ ] Set up OpenAI credentials
- [ ] Set up Blogger OAuth2 credentials
- [ ] Create n8n DataStore
- [ ] Test webhook trigger endpoint
- [ ] Verify RSS feed fetching
- [ ] Test duplicate detection
- [ ] Validate AI rewriting output
- [ ] Check thumbnail generation
- [ ] Test Blogger publishing
- [ ] Verify list articles endpoint
- [ ] Verify list drafts endpoint
- [ ] Test error handling scenarios

## Maintenance Tasks

**Daily**:
- Monitor execution logs
- Check for errors

**Weekly**:
- Review published articles quality
- Check OpenAI costs
- Verify Blogger posts

**Monthly**:
- Clean up old DataStore entries
- Update RSS feed URLs if needed
- Review and optimize AI prompts
- Check API quotas and limits

## Troubleshooting

**Issue**: Articles not being processed
- Check RSS feed URLs are valid
- Verify webhook is receiving requests
- Check execution logs for errors

**Issue**: Duplicate detection not working
- Verify DataStore ID is correct
- Check article GUIDs are consistent
- Review DataStore contents

**Issue**: Publishing fails
- Check Blogger credentials are valid
- Verify Blog ID is correct
- Check Blogger API quota

**Issue**: Thumbnails not generating
- Check OpenAI DALL·E quota
- Verify DEFAULT_THUMBNAIL_URL fallback
- Review OpenAI API status

**Issue**: Slow execution
- Check OpenAI response times
- Review RSS feed sizes
- Consider rate limiting
