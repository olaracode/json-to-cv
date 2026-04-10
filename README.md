# Harvard Format CV Builder

A lightweight, ATS-compatible JavaScript application that transforms a structured `.json` file into a professional Harvard-formatted CV.

## Features

- **Harvard Standard**: Implements classic academic styling (Times New Roman, 1-inch margins, specific font hierarchy).
- **ATS Valid**: Generates semantic HTML that, when printed to PDF, remains fully text-selectable and parsable by Applicant Tracking Systems.
- **Multi-language Support**: Easily switch between English and Spanish (or add your own) via the `cv.json` configuration.
- **Print-Ready**: Includes a "Print to PDF" button and CSS media queries optimized for A4/Letter paper.

## Getting Started

### 1. Requirements

Because this application uses the `fetch` API to load your `cv.json` file, it **must be run through a local web server**. Opening the `index.html` file directly in your browser will result in a CORS error.

### 2. Running the App

You can use any local server. Here are common methods:

**Using Python:**

```bash
# In the project directory
python3 -m http.server 8000
```

Then visit `http://localhost:8000` in your browser.

**Using VS Code:**
Install the **Live Server** extension and click "Go Live" at the bottom of the editor.

### 3. Customization

Duplicate the `demo-cv.json` file and update it to reflect your own profile, then update the `CV_FILE` variable in `script.js` to have the correct path for your file

> Files starting with `cv` will be ignored by git

- **`language`**: Set to `"en"` or `"es"`.
- **`header`**: Your contact details.
- **`education` / `experience`**: Array of objects following the provided schema.

### 4. Exporting to PDF

1. Click the **"Print to PDF"** button.
2. In the browser print dialog:
   - Destination: **Save as PDF**.
   - Margins: **Default** or **None** (CSS handles the 1-inch margin).
   - Background Graphics: **Off**.

## Project Structure

- `index.html`: Semantic structure and web interface.
- `style.css`: Harvard-specific styling and print rules.
- `script.js`: Rendering logic and translation dictionary.
- `demo-cv.json`: Example JSON File.
