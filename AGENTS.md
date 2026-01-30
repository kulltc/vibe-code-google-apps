# Agent Instructions

This is a Google Apps Script project template using clasp for local development.

## Getting Started

1. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

2. **Link to a Google Apps Script project**:
   - Update `.clasp.json` with the target Script ID
   - Or create a new project: `npx clasp create --title "App Name" --rootDir src`

3. **Push code to Google Apps Script**:
   ```bash
   npm run push
   ```

## Project Structure

- `src/Main.gs` - Entry point with `doGet()` for web apps and `include()` helper
- `src/Utils.gs` - Server-side utility functions
- `src/includes/` - HTML partials (styles, scripts) included via `<?!= include('...') ?>`
- `src/views/` - Page templates, accessed via `?page=PageName` URL parameter
- `src/appsscript.json` - Apps Script manifest (permissions, runtime, webapp config)

## Key Patterns

### Including partials in HTML
```html
<?!= include('includes/Styles') ?>
<?!= include('includes/Common') ?>
```

### Calling server functions from client
```javascript
const result = await callServer('functionName', arg1, arg2);
```

### Adding a new page
1. Create `src/views/NewPage.html`
2. Access via URL: `?page=NewPage`

## Useful Commands

| Command | Description |
|---------|-------------|
| `npm run push` | Push local code to Apps Script |
| `npm run pull` | Pull remote code locally |
| `npm run watch` | Auto-push on file changes |
| `npm run open` | Open in Apps Script editor |
| `npm run logs` | View execution logs |

## Notes

- The `appsscript.json` file controls permissions and webapp settings
- Use `console.log()` for server-side logging (visible via `npm run logs`)
- Client-side code runs in the browser; server-side code runs on Google's servers
