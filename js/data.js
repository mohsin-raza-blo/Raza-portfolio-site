window.PROJECTS = [
    {
        key: "news",
        name: "AGHAHI - News & Weather Application",
        type: "web",
        img: "/images/agahi-project.png",
        github: "https://github.com/mohsin-raza",
        live: "",
        problem:"Users often need to visit multiple websites or applications to check weather updates,     read breaking news, explore different news categories, and stay informed about current events.     This creates a fragmented and time-consuming experience.",
        solution:"Developed AGHAHI, a responsive news and weather application that brings real-time     weather information, top headlines, categorized news, and an auto-playing news carousel together     in a single interface.",
        steps: ["Designed a responsive application layout using React and Tailwind CSS.",
        "Integrated a Weather API to fetch current weather conditions and a 5-day forecast.",
        "Implemented dynamic weather information including temperature, humidity, wind speed, sunrise,     and sunset.", "Integrated a News API to fetch top headlines and category-based news articles.",
        "Created dedicated news categories including General, Business, Sports, Science,     Entertainment, Health, and Technology.","Developed an auto-playing carousel to showcase     featured news with images, titles, dates, and descriptions.","Used React Context API to manage     and share application data across components.","Implemented responsive layouts for desktop,     tablet, and mobile devices.","Added dynamic news cards with images, headlines, descriptions,     and article links."],
        tools: "React.js JavaScript,Tailwind CSS,Axios,React Context API,WeatherAPI News API,React Icons",
        result: "Successfully developed a responsive news and weather platform that combines weather forecasting, top headlines, category-based news browsing, and featured news in one application. Improved content accessibility and provided users with a centralized information experience."
    
    },
    {
        key: 'shopverse',
        name: 'ShopVerse E-commerce',
        type: 'web',
        img: 'images/shopVers-e-commerce.png',
        github: 'https://github.com/mohsin-raza-blo/ecommerce-website',
        live: 'https://shopverse-online-store-lake.vercel.app/',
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
        img: 'images/aquafix.png',
        github: 'https://github.com/mohsin-raza-blo/AquiaFix-Site',
        live: 'https://aquafix-plumbing-and-heating.vercel.app/',
        problem: 'A local plumbing and heating company took bookings only by phone, so calls outside working hours were lost. Customers could not see services, reviews or FAQs in one place. Urgent jobs were hard to prioritise.',
        solution: 'A responsive service website with service listings, FAQs, reviews and an online booking form that captures customer, service, urgency, preferred time and optional media. Bookings go to a Google Apps Script web app, with a WhatsApp fallback.',
        steps: ['Visitor browses services, FAQs and reviews.', 'Fills the booking form with urgency and time.', 'Timestamped data is sent to Google Apps Script.', 'WhatsApp fallback keeps the lead if the script fails.'],
        tools: 'HTML, CSS, JavaScript, Google Apps Script', 
        result: 'Customers book online or contact the team by phone or WhatsApp at any hour.'
    },
  


   
    {
        key: 'resume-screening',
        name: 'AI Resume Screening & Job Apply',
        type: 'auto',
        img: 'images/ai-resume-screening-agent.png',
        problem: 'Traditional resume screening is a time-consuming and repetitive process for recruiters. Manually reviewing multiple resumes, extracting candidate information, comparing qualifications with job requirements, evaluating relevant skills, and sending interview or rejection emails can lead to delays, human errors, and inconsistent candidate evaluations. Managing large volumes of applications also makes it difficult to identify suitable candidates efficiently.',
        solution: 'Developed an AI-powered resume screening automation system using n8n to streamline the recruitment process from candidate application to final shortlisting. The system integrates Tally Forms, Webhooks, Mistral AI OCR, AI Agents, Google Sheets, and email automation to automatically collect resumes, extract candidate information, convert unstructured resume content into structured JSON, and evaluate candidates against predefined job roles, required skills, and matching keywords. An AI-powered screening process assesses each candidate\'s qualifications and generates a screening summary. Based on the evaluation results, candidates are automatically divided into shortlisted and non-shortlisted categories. The system updates Google Sheets with shortlisted candidate information and automatically sends personalized selection or polite rejection emails, significantly reducing manual recruitment tasks and improving screening efficiency.',
        steps: [" Candidate Application: Created a job application form using Tally. Integrated it with an n8n Webhook to receive candidate information and uploaded resumes automatically.",
        "Resume Upload: Used an HTTP Request node to upload submitted resume files to Mistral AI for document processing.",
        "Signed URL Generation: Retrieved the signed URL of the uploaded resume through another HTTP Request node.",
        "Resume OCR Extraction: Sent an HTTP request to Mistral AI to process the resume and extract its readable text using OCR.",
       "Structured Data Extraction: Used an AI Agent node with predefined JSON formatting instructions to analyze extracted resume content and convert it into a structured candidate profile.",
       "Job Requirements Retrieval: Connected Google Sheets to retrieve the relevant job role, required skills, qualifications, and matching keywords for candidate evaluation.",
       "AI Resume Screening: Configured an AI Agent with custom screening instructions and a Structured Output Parser to compare the candidate's resume JSON against job requirements and generate an evaluation result and candidate summary.",
       "Candidate Filtering: Implemented an IF node to separate candidates into shortlisted and non-shortlisted categories based on the defined matching criteria.", "Rejection Email: Automatically sent polite and professional rejection emails to candidates who did not meet the required job criteria.",
       "Google Sheets Update: Stored shortlisted candidate details, including name, address, email, resume download link, and AI-generated screening summary, in Google Sheets.",
       "Shortlist Notification: Automatically sent selection notification emails to candidates who successfully passed the resume screening process."],
        tools: 'n8n, Tally Jobs Feed, Mistral AI, Gemini, Gmail, Google Sheets',
        result: 'Screening and applying run automatically with a clear audit trail.'
    },
    {
        key: 'linkedin-autoposter',
        name: 'AI LinkedIn Autoposter',
        type: 'auto',

        img: 'images/ai-infographic-auto-linkedin%20poster.png',
        problem: 'Developed an end-to-end AI-powered LinkedIn content automation workflow using n8n to streamline the content creation, image generation, approval, and publishing process. The workflow uses Google Sheets as a content management and tracking system, Gemini as an LLM to generate image prompts, and Hugging Face Black Forest Labs FLUX for AI-powered image generation through HTTP API integration. Generated images are processed using a Code node to convert Base64 data into binary files and automatically uploaded to Google Drive. An AI Agent generates engaging, topic-specific LinkedIn post descriptions. Before publishing, the generated content and image links are sent for human approval through an approval-based workflow. Once approved, the content is automatically published on LinkedIn, and Google Sheets is updated with the publishing status to prevent duplicate posts and maintain content tracking.',
        solution: 'An n8n workflow pulls topics from a Notion database, uses AI to write the post and infographic, then schedules and publishes it through the LinkedIn API, hands-free.',

        steps: ["Workflow Trigger: Configured a Google Sheets Trigger node to monitor new content topics or titles. When a new topic is added, the n8n workflow starts automatically.", 
        "Duplicate Content Filtering: Implemented filtering logic to identify topics that have not previously been published on LinkedIn, ensuring duplicate or already-processed topics are excluded.","AI Image Prompt Generation: Integrated a Basic LLM Chain with Google Gemini to transform each selected topic into a detailed, context-aware image generation prompt.",
        "AI Image Generation: Integrated the Hugging Face Black Forest Labs FLUX model through an HTTP Request node to generate high-quality, topic-relevant visuals using the AI-generated prompt.",
        "Base64-to-Binary Conversion: Used a Code node to decode the generated image's Base64 response and convert it into binary file data for further processing.",
        "Google Drive Integration: Automatically uploaded the generated binary image files to Google Drive and retrieved their corresponding file links for content management and approval.",
        "AI-Powered Content Writing: Configured an AI Agent to generate engaging, professional, and topic-specific LinkedIn post descriptions with relevant context and an appropriate writing style.",
        "Human-in-the-Loop Approval: Implemented an approval stage to send the generated LinkedIn post description and image URL for human review before publishing. This ensures content quality and prevents unauthorized posts.",
        "Conditional Publishing: Used an IF node to evaluate the approval decision. Approved content proceeds to LinkedIn publishing, while unapproved content is prevented from being published.",
        "LinkedIn Publishing: Integrated LinkedIn with the workflow to automatically publish the approved post along with its generated image and description.",
        "Publishing Status Tracking: Updated the corresponding Google Sheets record after successful publishing to mark the topic as published, maintain workflow history, and prevent duplicate processing."],
        tools: 'n8n, Notion, AI content models, LinkedIn API',
        result: 'Successfully developed an AI-powered LinkedIn publishing pipeline that automates topic processing, image prompt generation, AI image creation, post writing, human approval, and LinkedIn publishing. The workflow reduces repetitive content management tasks, maintains a consistent publishing process, and provides centralized tracking of published topics through Google Sheets.'
    },
    {
        key: 'real-estate-leads',
        name: 'Real Estate Lead Automation',
        type: 'auto',
        img: 'images/Real-estate-lead-generation.png',
        problem: 'Real estate agencies often receive multiple property inquiries from potential buyers and tenants through online forms. Manually reviewing customer requirements, analyzing budget ranges, searching property databases, matching available properties with customer preferences, and preparing personalized follow-up emails can be time-consuming and inefficient. Without a centralized lead management system and automated property matching process, agencies may struggle to respond quickly, manage incoming leads, and identify suitable properties for each customer.',
        solution: 'Developed an AI-powered real estate lead management and property matching automation system using n8n to automate the complete lead processing and communication workflow. The system collects customer inquiries through Google Forms, including name, email, preferred city, location, budget, and property type (buy or rent). A JavaScript Code node processes the submitted budget and separates it into minimum and maximum values. Lead information is stored in Google Sheets as a centralized CRM. The workflow then integrates Supabase to retrieve relevant property listings based on the customers location, city, budget range, and property requirements. An IF node evaluates whether suitable properties are available. For matching leads, an AI Agent generates personalized property recommendation emails using the customers requirements and retrieved property details. These emails are sent to Slack for human review and approval before being delivered to the customer. If no suitable property match is found, the system automatically sends a polite response email to keep the customer informed.',
        steps: [
            "Lead Collection: Integrated Google Forms with n8n to capture real estate inquiries, including customer name, email, preferred city, area, budget, and property type (buy or rent).",
            "Budget Processing: Implemented a JavaScript Code node to parse the submitted budget and extract separate minimum and maximum budget values for accurate property filtering.",
            "CRM Management: Stored incoming lead information in Google Sheets to maintain a centralized CRM database for tracking and managing potential buyers and tenants.",
            "Property Database Retrieval: Integrated Supabase with n8n to query the property  database and retrieve available property listings based on the lead's preferred city, location, budget range, and property requirements.",
            "Conditional Property Matching: Implemented an IF node to determine whether the retrieved property listings satisfy the customer's requirements and whether suitable matches are available.",

            "AI-Powered Email Generation: For matching leads, used an AI Agent to generate personalized property recommendation emails containing relevant property details based on the customer's preferences and retrieved database records.",

            "Human-in-the-Loop Approval: Integrated Slack to send generated email content for human review and approval before sending it to the customer.",

            "Automated Email Delivery: Once approved, the workflow sends the personalized property recommendation email to the lead.",

             "No-Match Email Handling: If no suitable properties are found, automatically sends a polite and professional email informing the customer that no matching listings are currently available."

        ],
        tools: 'n8n, Google Forms, Sheets, Gemini, Groq, Slack, Gmail',
        result: "Successfully developed an automated real estate lead management system that streamlines property inquiries, buyer and tenant requirements, budget analysis, and property matching. The workflow automatically identifies suitable houses and rental properties based on customers' preferred locations, cities, and budget ranges. It also generates personalized property recommendation emails, manages agent approvals through Slack, and automates customer communication, helping real estate agencies handle property inquiries efficiently, connect potential buyers and tenants with relevant listings, and improve lead conversion opportunities."
    }
];
