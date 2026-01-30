# Google Apps Script Project Template

A skeleton template for Google Apps Script web applications using clasp.

## Prerequisites

- Node.js (v14 or higher)
- npm
- Google account with Apps Script access

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Login to clasp

```bash
npx clasp login
```

### 3. Create or link a Google Apps Script project

**Option A: Create a new project**

```bash
npx clasp create --title "My App" --rootDir src
```

**Option B: Link to an existing project**

1. Open your Apps Script project at https://script.google.com
2. Go to Project Settings and copy the Script ID
3. Update `.clasp.json` with your Script ID:

```json
{
  "scriptId": "YOUR_SCRIPT_ID_HERE",
  "rootDir": "src"
}
```

### 4. Push your code

```bash
npm run push
```

## NPM Scripts

| Command | Description |
|---------|-------------|
| `npm run push` | Push local files to Google Apps Script |
| `npm run pull` | Pull remote files from Google Apps Script |
| `npm run watch` | Watch for changes and auto-push |
| `npm run open` | Open the project in the Apps Script editor |
| `npm run deploy` | Create a new deployment |
| `npm run logs` | View Stackdriver logs |
| `npm run status` | Show files that will be pushed |

## Project Structure

```
├── .clasp.json          # Clasp configuration
├── .gitignore           # Git ignore rules
├── package.json         # NPM configuration
├── README.md            # This file
└── src/
    ├── appsscript.json  # Apps Script manifest
    ├── Main.gs          # Entry point (doGet, include)
    ├── Utils.gs         # Utility functions
    ├── includes/
    │   ├── Common.html  # Shared JavaScript utilities
    │   └── Styles.html  # Global CSS styles
    └── views/
        └── Index.html   # Main view template
```

## Key Concepts

### Including partials

Use the `include()` function to embed HTML partials in your views:

```html
<?!= include('includes/Styles') ?>
<?!= include('includes/Common') ?>
```

### Calling server functions

Use the `callServer()` helper from Common.html:

```javascript
const result = await callServer('myServerFunction', arg1, arg2);
```

### Adding new views

1. Create a new HTML file in `src/views/`
2. Access it via URL parameter: `?page=YourPage`

## Configuration

### appsscript.json

- `timeZone`: Set your timezone (default: Europe/Amsterdam)
- `webapp.access`: Who can access (`ANYONE`, `ANYONE_ANONYMOUS`, `DOMAIN`)
- `webapp.executeAs`: Run as deployer or user (`USER_DEPLOYING`, `USER_ACCESSING`)

## Deployment

1. Push your latest code: `npm run push`
2. Open the script editor: `npm run open`
3. Deploy > New deployment > Web app
4. Configure access settings and deploy

## Resources

- [Apps Script Documentation](https://developers.google.com/apps-script)
- [Clasp Documentation](https://github.com/google/clasp)
- [HTML Service Guide](https://developers.google.com/apps-script/guides/html)
