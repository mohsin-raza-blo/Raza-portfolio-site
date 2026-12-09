/* Edit GitHub / live URLs here. Image files are referenced by name only (e.g. shopverse.png): adjust the path later. */
window.PROJECTS = [
    {
        key: 'shopverse',
        name: 'ShopVerse E-commerce',
        type: 'web',
        img: '',
        github: 'https://github.com/mohsin-raza-blo/shopverse', live: 'https://shopverse.example.com',
        problem: 'Online shoppers had to jump between pages to find a product, check its details and manage a cart. Cart data was lost on refresh, which pushed people to abandon their purchase. Small stores need a simple, fast storefront without a heavy backend.',
        solution: 'A React storefront that unifies search, product details and cart in one flow. React Router handles the pages, Context API keeps shared state consistent, and localStorage keeps the cart alive after refresh with live totals.',
        steps: ['Load products from the Fake Store API.', 'Search and browse with React Router pages.', 'Manage cart through Context API.', 'Persist cart and totals in localStorage.'],
        tools: 'React, React Router DOM, Tailwind CSS, Context API, Fake Store API',
        result: 'A smooth shopping experience where the cart survives a refresh.'
    },
    {
        key: 'aquafix',
        name: 'AquaFix Plumbing & Heating',
        type: 'web',
        img: '',
        github: 'https://github.com/mohsin-raza-blo/aquafix', live: 'https://aquafix.example.com',
        problem: 'A local plumbing and heating company took bookings only by phone, so calls outside working hours were lost. Customers could not see services, reviews or FAQs in one place. Urgent jobs were hard to prioritise.',
        solution: 'A responsive service website with service listings, FAQs, reviews and an online booking form that captures customer, service, urgency, preferred time and optional media. Bookings go to a Google Apps Script web app, with a WhatsApp fallback.',
        steps: ['Visitor browses services, FAQs and reviews.', 'Fills the booking form with urgency and time.', 'Timestamped data is sent to Google Apps Script.', 'WhatsApp fallback keeps the lead if the script fails.'],
        tools: 'HTML, CSS, JavaScript, Google Apps Script', result: 'Customers book online or contact the team by phone or WhatsApp at any hour.'
    },
    {
        key: 'support-hub',
        name: 'Customer Support Hub',
        type: 'auto',
        img: '',
        problem: 'Customer complaints arrived through scattered channels and were routed to the wrong team or answered late. Nobody had a single view of open tickets. Customers were rarely told when their issue was solved.',
        solution: 'Two n8n workflows: the first collects complaints from Google Forms, uses AI to detect the right department, creates a Notion ticket and emails the team. The second sends a follow-up email after resolution and logs everything in Notion and Google Sheets.',
        steps: ['Google Forms collects the complaint.', 'AI detects the department and notifies by email.', 'Ticket is tracked in Notion.', 'Follow-up email is sent after resolution; data is logged to Sheets.'],
        tools: 'n8n, Notion, Gmail, Google Forms, Google Sheets, AI',
        result: 'Faster routing and a closed-loop support process.'
    },
    {
        key: 'resume-screening',
        name: 'AI Resume Screening & Job Apply',
        type: 'auto',
         img: 'images/ai-resume-screening-agent.png',
        problem: 'Reading every CV and matching it to open jobs by hand is slow and inconsistent. Good candidates are missed, and sending applications is repetitive. There is rarely a clear record of why someone was or was not selected.',
        solution: 'An n8n workflow parses CVs with Mistral AI OCR, scrapes relevant jobs from LinkedIn and scores candidate fit with Gemini. Qualified candidates get application emails automatically, and every result is stored in Google Sheets.',
        steps: ['Parse the CV with Mistral AI OCR.', 'Scrape matching LinkedIn jobs.', 'Gemini evaluates candidate fit.', 'Email qualified candidates and log results in Sheets.'],
        tools: 'n8n, Mistral AI, Gemini, LinkedIn, Gmail, Google Sheets',
        result: 'Screening and applying run automatically with a clear audit trail.'
    },
    {
        key: 'linkedin-autoposter',
        name: 'AI LinkedIn Autoposter',
        type: 'auto',

        img: 'images/ai-infographic-auto-linkedin%20poster.png',
        problem: 'Staying visible on LinkedIn needs steady, good content, and creating a post every day takes time away from real work. Ideas get forgotten and posting becomes irregular, which hurts personal branding.',
        solution: 'An n8n workflow pulls topics from a Notion database, uses AI to write the post and infographic, then schedules and publishes it through the LinkedIn API, hands-free.',
        steps: ['Fetch the next topic from Notion.', 'AI writes the post and infographic.', 'Publish on schedule via LinkedIn API.'],
        tools: 'n8n, Notion, AI content models, LinkedIn API',
        result: 'Consistent, scheduled personal branding with no daily effort.'
    },
    {
        key: 'real-estate-leads',
        name: 'Real Estate Lead Automation',
        type: 'auto',
        img: '../images/Real-estate-lead-generation.png',
        problem: 'Agencies handled property inquiries by hand, so leads waited until someone had time. Replies were drafted manually and varied in quality. Inquiries arriving after hours often got no answer for a day, which cost interested buyers.',
        solution: 'A Google Form feeds an n8n webhook that logs the lead, drafts a tailored reply with AI from budget, purpose and location, and sends it to Slack for approval. If nobody acts in 10 minutes it auto-approves and emails the lead.',
        steps: ['Lead submits the Google Form; Apps Script calls the n8n webhook.', 'Lead is logged and AI drafts the reply.', 'Draft goes to Slack for human approval.', 'After 10 minutes with no action, it auto-sends via Gmail.'],
        tools: 'n8n, Google Forms, Sheets, Gemini, Groq, Slack, Gmail',
        result: 'Every lead is acknowledged within minutes, with or without a human in the loop.'
    }
];
