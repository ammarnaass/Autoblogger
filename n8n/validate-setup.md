# Setup Validation Checklist

Use this checklist to ensure your n8n Autoblogger workflow is properly configured.

## Pre-Import Checklist

- [ ] n8n instance is running and accessible
- [ ] You have admin/editor access to n8n
- [ ] OpenAI API key obtained (from https://platform.openai.com/api-keys)
- [ ] Google Cloud project created with Blogger API enabled
- [ ] Blogger OAuth2 credentials created (Client ID + Secret)
- [ ] Blogger blog exists and you have posting access
- [ ] At least 3 RSS feed URLs identified

## Import Checklist

- [ ] Workflow JSON file imported successfully
- [ ] All 28 nodes are visible in the workflow editor
- [ ] No import errors or warnings displayed
- [ ] Workflow name is "Autoblogger Pipeline"

## Credentials Checklist

### OpenAI
- [ ] OpenAI credential created in n8n
- [ ] API key tested and valid
- [ ] Credential ID noted for environment variables
- [ ] Sufficient API credits available

### Blogger OAuth2
- [ ] Blogger OAuth2 credential created in n8n
- [ ] Client ID and Client Secret entered
- [ ] OAuth authorization flow completed successfully
- [ ] Credential ID noted for environment variables
- [ ] Access to correct Blogger account verified

## Data Store Checklist

- [ ] Data Store created with name "Autoblogger Articles"
- [ ] Data Store ID copied
- [ ] Read/write permissions verified
- [ ] Data Store is empty (for fresh start)

## Environment Variables Checklist

Verify all required environment variables are set in n8n Settings → Environment Variables:

### RSS Feeds
- [ ] `RSS_FEED_URL_1` set and URL is valid
- [ ] `RSS_FEED_URL_2` set and URL is valid
- [ ] `RSS_FEED_URL_3` set and URL is valid
- [ ] All RSS URLs are accessible (test in browser)

### Credentials
- [ ] `OPENAI_CREDENTIAL_ID` matches your OpenAI credential
- [ ] `BLOGGER_CREDENTIAL_ID` matches your Blogger credential

### Configuration
- [ ] `OPENAI_MODEL` set (e.g., "gpt-3.5-turbo" or "gpt-4")
- [ ] `BLOGGER_BLOG_ID` set to your actual blog ID
- [ ] `N8N_DATASTORE_ID` matches your Data Store name/ID
- [ ] `AUTO_PUBLISH` set to "false" (for initial testing)
- [ ] `DEFAULT_THUMBNAIL_URL` set to a valid image URL

## Node Configuration Checklist

Open each critical node and verify:

### Webhook Trigger
- [ ] Path is set to "trigger-autoblogger"
- [ ] Response mode is "responseNode"
- [ ] Webhook URL is displayed

### RSS Feed Nodes (1, 2, 3)
- [ ] Each node uses correct environment variable
- [ ] Test execution returns articles
- [ ] No authentication errors

### Clean HTML (Code Node)
- [ ] JavaScript code is present
- [ ] No syntax errors shown

### Check Duplicate (DataStore)
- [ ] Operation is "get"
- [ ] DataStore references correct environment variable
- [ ] "Continue on fail" is enabled

### AI Rewrite Content (OpenAI)
- [ ] Resource is "text"
- [ ] Operation is "message"
- [ ] Model ID uses environment variable
- [ ] System prompt is configured
- [ ] Credential is linked

### Generate Thumbnail (OpenAI)
- [ ] Resource is "image"
- [ ] Operation is "create"
- [ ] Prompt template is configured
- [ ] Size is set to "1024x1024"
- [ ] "Continue on fail" is enabled
- [ ] Credential is linked

### Save Draft to DataStore
- [ ] Operation is "set"
- [ ] Key uses article key from data
- [ ] DataStore references correct environment variable

### Publish to Blogger
- [ ] Authentication is "oAuth2"
- [ ] Operation is "create"
- [ ] Blog ID uses environment variable
- [ ] Content template includes thumbnail and text
- [ ] Credential is linked

### Webhook Response Nodes
- [ ] All response nodes use "json" format
- [ ] Response bodies are configured
- [ ] Appropriate status codes set

## Workflow Activation Checklist

- [ ] Workflow toggle switched to "Active"
- [ ] No activation errors displayed
- [ ] Webhook URLs are now "Production URLs"
- [ ] All 3 webhook endpoints have valid URLs

## Testing Checklist

### Test 1: RSS Feed Fetching
```bash
# Open workflow, click on "RSS Feed 1", click "Execute Node"
```
- [ ] Node executes successfully
- [ ] Articles are returned in output
- [ ] Article structure includes title, content, link

### Test 2: HTML Cleaning
```bash
# Execute "Clean HTML" node with RSS output
```
- [ ] HTML tags are removed
- [ ] Clean text is produced
- [ ] Article metadata preserved

### Test 3: Duplicate Detection
```bash
# Execute "Check Duplicate" node
```
- [ ] DataStore query executes
- [ ] Returns error for new articles (expected)
- [ ] Returns data for existing articles

### Test 4: AI Rewriting
```bash
# Execute "AI Rewrite Content" with article data
```
- [ ] OpenAI API call succeeds
- [ ] Rewritten content is generated
- [ ] Content is different from original
- [ ] No rate limit errors

### Test 5: Thumbnail Generation
```bash
# Execute "Generate Thumbnail" node
```
- [ ] DALL·E API call succeeds
- [ ] Image URL is returned
- [ ] URL is accessible (check in browser)
- [ ] Or fallback URL is used if it fails

### Test 6: Data Store Saving
```bash
# Execute "Save Draft to DataStore"
```
- [ ] Article is saved successfully
- [ ] Check Data Store to verify entry exists
- [ ] Article data is complete

### Test 7: Full Pipeline
```bash
curl -X POST https://your-n8n-url.com/webhook/trigger-autoblogger
```
- [ ] Pipeline executes end-to-end
- [ ] No errors in execution log
- [ ] Draft article is saved (if AUTO_PUBLISH=false)
- [ ] Article is published (if AUTO_PUBLISH=true)
- [ ] Response is received with success message

### Test 8: List Articles Endpoint
```bash
curl https://your-n8n-url.com/webhook/articles/list
```
- [ ] Returns JSON response
- [ ] Articles array is present
- [ ] Count matches number of articles
- [ ] All article fields are present

### Test 9: List Drafts Endpoint
```bash
curl https://your-n8n-url.com/webhook/articles/drafts
```
- [ ] Returns JSON response
- [ ] Drafts array is present
- [ ] Only draft articles are included
- [ ] Count is correct

### Test 10: Duplicate Prevention
```bash
# Trigger pipeline again with same RSS feeds
```
- [ ] Duplicate articles are detected
- [ ] 409 status code returned
- [ ] Duplicate articles not reprocessed
- [ ] Original articles unchanged

### Test 11: Error Handling
```bash
# Temporarily break something (e.g., invalid OpenAI key)
```
- [ ] Error is caught
- [ ] Error handler executes
- [ ] Error response is returned
- [ ] Execution doesn't hang

### Test 12: Blogger Publishing (when ready)
```bash
# Set AUTO_PUBLISH=true and trigger
```
- [ ] Article posts to Blogger
- [ ] Thumbnail is included in post
- [ ] Formatting is correct
- [ ] Source link is included
- [ ] Status updated to "published"
- [ ] Blogger post ID is stored

## Performance Checklist

- [ ] Pipeline completes in reasonable time (< 2 minutes)
- [ ] No timeout errors
- [ ] Memory usage is acceptable
- [ ] No rate limit errors from APIs

## Security Checklist

- [ ] Webhook URLs are not publicly shared
- [ ] API keys are not exposed in logs
- [ ] OAuth tokens are securely stored
- [ ] Environment variables are not committed to git
- [ ] Data Store access is restricted

## Monitoring Checklist

- [ ] Execution history is accessible
- [ ] Failed executions are visible
- [ ] Error logs are readable
- [ ] Success rate is tracked

## Documentation Checklist

- [ ] README.md reviewed and understood
- [ ] QUICK_START.md steps completed
- [ ] Webhook URLs documented for React team
- [ ] Environment variables documented
- [ ] Credentials backup plan in place

## Production Readiness Checklist

- [ ] All tests passed successfully
- [ ] Sample articles reviewed for quality
- [ ] AI prompt tuned for desired output style
- [ ] Thumbnail generation working consistently
- [ ] RSS feeds delivering quality content
- [ ] Duplicate detection working correctly
- [ ] Error handling tested and verified
- [ ] Cost estimates calculated
- [ ] Budget alerts set up (OpenAI dashboard)
- [ ] Monitoring plan in place
- [ ] React integration endpoints documented
- [ ] Team trained on workflow usage

## Common Issues and Solutions

### Issue: OpenAI credential not found
**Solution**: Verify `OPENAI_CREDENTIAL_ID` matches the actual ID in Credentials list

### Issue: Blogger 401 Unauthorized
**Solution**: Re-authorize the OAuth2 credential, ensure correct blog ID

### Issue: DataStore not found
**Solution**: Verify `N8N_DATASTORE_ID` exactly matches the Data Store name

### Issue: RSS feed timeout
**Solution**: Check feed URL is accessible, consider using faster feeds

### Issue: Duplicate not detected
**Solution**: Check article GUIDs are consistent, verify DataStore contains entries

### Issue: Thumbnail generation fails
**Solution**: Ensure `DEFAULT_THUMBNAIL_URL` is set as fallback

### Issue: Execution hangs
**Solution**: Check for infinite loops, verify all nodes have proper connections

### Issue: High costs
**Solution**: Switch to gpt-3.5-turbo, reduce frequency, monitor OpenAI dashboard

## Validation Complete! ✅

If all items are checked, your n8n Autoblogger workflow is properly configured and ready for use.

**Next Steps:**
1. Test with AUTO_PUBLISH=false first
2. Review several AI-generated articles
3. Tune the AI prompt if needed
4. Enable AUTO_PUBLISH=true when satisfied
5. Integrate with React app using documented endpoints
6. Monitor performance and costs
7. Iterate and improve

## Support Resources

- **n8n Docs**: https://docs.n8n.io/
- **n8n Community**: https://community.n8n.io/
- **OpenAI Status**: https://status.openai.com/
- **Blogger API**: https://developers.google.com/blogger
- **Google Cloud Console**: https://console.cloud.google.com/

---

*Last Updated: 2024-01-01*
*Workflow Version: 1.0*
