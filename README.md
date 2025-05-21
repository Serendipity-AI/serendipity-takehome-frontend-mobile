# 👋 Welcome

Congratulations on passing the first stage of our interview process and welcome to the frontend case study!

At Serendipity AI, a significant part of our work involves supporting the [Strategic Intelligence (SI) platform](https://intelligence.weforum.org/) developed for the World Economic Forum. This tool helps users explore and understand a vast array of global topics from "3D Printing" to "Nature & Biodiversity" to the "United Kingdom" and how these topics are interconnected.

The goal of this exercise is to reimagine a small piece of that experience by building a simplified version of the SI platform.

---
## 🎯 The Challenge

Build a mini frontend app (in **React Native** or **React**) that supports the following functionality:

1. List Topics
	- Display a paginated list of topics.
	- Support infinite scrolling or a "Load more" interaction to handle pagination.
2. Search Topics
	- Allow users to search for topics by name.
	- Display search results dynamically (no need to paginate search results unless you want to)
3. Show topic detail
	- When a user selects a topic, navigate to a topic detail page.
	- The detail page should show:
	    - Topic name
	    - Topic description
	    - Topic image
	    - A list of related key issues

---
## 🛜 The API

The baseUrl of our api is 
```
https://intelligence-api-prod.ent.sdy.ai/v1/
```

### Topic List
The paginated list of topics is under:
```
GET /topic/curated?offset=<number>&limit=<number>
```

### Search
You can find the search endpoint under
```
GET /topic/search/<query>?limit=<number>
```

### Topic Info
You can find the topic information under:
```
GET /map/<topicId>
```

NOTE: This request returns a large response. The fields that you need to access are the following:
```
{
  "name": "Topic Name",
  "description": "Topic Description",
  "images": {
    "medium": "url-to-image"
  },
  "dimensions": [ /* List of Key Issues */ ]
}
```

### Authentication

All API requests must include the following header:
```
'x-api-key': 4Jpae6P8WQaqsOehz6yWEaRPK3r8Rcjr6aiURjXG
```

A working example would be
```
curl 'https://intelligence-api-prod.ent.sdy.ai/v1/map/a1G0X0000062jZ3UAI' \
  -X 'GET' \
  -H 'x-api-key: 4Jpae6P8WQaqsOehz6yWEaRPK3r8Rcjr6aiURjXG'
```

___
## 🧪 What We'd Love to See

While not required, we'd appreciate any of the following:
- Test coverage as you see fit
- Basic documentation as you see fit (README with setup notes and decisions)
- Clean component architecture and separation of concerns

If there's anything you'd _like_ to do but don't have time to implement, feel free to mention it in your documentation or README.

---
### ❌ What You Don't Need to Worry About

- Pixel-perfect UI or recreating the Strategic Intelligence design exactly.
- Making it "production-ready" - focus on core functionality and clean structure.

---
### 📦 Submission Guidelines

When you're ready, please package your code into a `.zip` file and email it to:
jim@serendipity.ai

Please include:
- Your completed project
- A short `README.md` with any notes you want to share (setup instructions, architecture decisions, tradeoffs, or things you'd do with more time)

---

### 🖼️ Reference (for inspiration)

These screenshots show the current SI mobile implementation. You don't need to match the design - a simplified or original approach is perfectly fine!

<div style="display: flex; gap: 20px;">
  <img src="all_topics.png" alt="All Topics" width="200"/>
  <img src="search.png" alt="Search" width="200"/>
  <img src="topic_detail.png" alt="Topic Detail" width="200"/>
</div>

---

### 💬 Questions?

If anything is unclear, or you'd like to clarify something before starting, feel free to reach out to 
george@serendipity.ai

We're looking forward to seeing how you approach the problem!